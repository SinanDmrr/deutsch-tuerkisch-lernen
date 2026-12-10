/* Deutsch ⇄ Türkçe – kleiner QR-Code-Erzeuger (eigene Umsetzung nach ISO/IEC 18004, nur Byte-Modus, Versionen 1–40,
 * bis Version 15 Stufe M, darüber Stufe L). Reicht für Links bis ca. 2900 Zeichen. Ausgabe: SVG-Text (skaliert verlustfrei, hell/dunkel egal,
 * weil der Code immer schwarz auf weiß mit Ruhezone gezeichnet wird).
 *   DT.qr.svg('https://…', { label: 'QR-Code' })  →  '<svg …>…</svg>'
 *   DT.qr.matrix('…')                              →  { size, get(x, y) }   (für Tests)
 */
(function (DT) {
  'use strict';
  // Korrektur-Codewörter je Block und Zahl der Blöcke (Index = Version 1–40) für Stufe L und M
  var ECC = {
    L: [0, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
    M: [0, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28]
  };
  var BLOCKS = {
    L: [0, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25],
    M: [0, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49]
  };
  var FORMAT = { L: 1, M: 0 };   // Bits für die Stufe im Formatfeld
  var MAX_VER = 40, M_UP_TO = 15;   // bis Version 15 Stufe M (robuster), darüber Stufe L (passt mehr hinein)
  var lvl = 'M';

  function rawModules(ver) {   // Zahl der Daten-Module (inkl. Rest-Bits)
    var r = (16 * ver + 128) * ver + 64;
    if (ver >= 2) { var na = Math.floor(ver / 7) + 2; r -= (25 * na - 10) * na - 55; if (ver >= 7) r -= 36; }
    return r;
  }
  function dataCodewords(ver, L) { L = L || lvl; return Math.floor(rawModules(ver) / 8) - ECC[L][ver] * BLOCKS[L][ver]; }

  /* ---- Reed-Solomon über GF(256), Polynom 0x11D ---- */
  function gmul(x, y) {
    var z = 0;
    for (var i = 7; i >= 0; i--) { z = (z << 1) ^ ((z >>> 7) * 0x11D); z ^= ((y >>> i) & 1) * x; }
    return z & 0xFF;
  }
  function rsDivisor(deg) {
    var r = []; for (var i = 0; i < deg - 1; i++) r.push(0); r.push(1);
    var root = 1;
    for (i = 0; i < deg; i++) {
      for (var j = 0; j < r.length; j++) { r[j] = gmul(r[j], root); if (j + 1 < r.length) r[j] ^= r[j + 1]; }
      root = gmul(root, 2);
    }
    return r;
  }
  function rsRemainder(data, div) {
    var r = div.map(function () { return 0; });
    data.forEach(function (b) {
      var f = b ^ r.shift(); r.push(0);
      div.forEach(function (c, i) { r[i] ^= gmul(c, f); });
    });
    return r;
  }

  function utf8(s) { return Array.prototype.slice.call(new TextEncoder().encode(s)); }

  /** Text → Codewörter (Daten + Korrektur, verschachtelt) und Version. */
  function encode(text) {
    var bytes = utf8(text), ver, fits = function (v, L) { return 4 + (v <= 9 ? 8 : 16) + bytes.length * 8 <= dataCodewords(v, L) * 8; };
    for (ver = 1; ver <= MAX_VER; ver++) {
      if (ver <= M_UP_TO && fits(ver, 'M')) { lvl = 'M'; break; }
      if (ver > M_UP_TO && fits(ver, 'L')) { lvl = 'L'; break; }
    }
    if (ver > MAX_VER) throw new Error('qr-too-long');
    var bits = [], cap = dataCodewords(ver) * 8;
    var put = function (v, n) { for (var i = n - 1; i >= 0; i--) bits.push((v >>> i) & 1); };
    put(4, 4); put(bytes.length, ver <= 9 ? 8 : 16); bytes.forEach(function (b) { put(b, 8); });
    put(0, Math.min(4, cap - bits.length));
    put(0, (8 - bits.length % 8) % 8);
    for (var pad = 0xEC; bits.length < cap; pad ^= 0xEC ^ 0x11) put(pad, 8);
    var data = []; for (var i = 0; i < bits.length; i += 8) { var b = 0; for (var k = 0; k < 8; k++) b = (b << 1) | bits[i + k]; data.push(b); }
    // in Blöcke teilen, Korrektur anhängen, verschachteln
    var nb = BLOCKS[lvl][ver], ecl = ECC[lvl][ver], raw = Math.floor(rawModules(ver) / 8);
    var shortN = nb - raw % nb, shortLen = Math.floor(raw / nb), div = rsDivisor(ecl), blocks = [], o = 0;
    for (i = 0; i < nb; i++) {
      var len = shortLen - ecl + (i < shortN ? 0 : 1), d = data.slice(o, o + len); o += len;
      var e = rsRemainder(d, div); if (i < shortN) d.push(0);   // Platzhalter, damit alle Blöcke gleich lang sind
      blocks.push(d.concat(e));
    }
    var out = [];
    for (i = 0; i < blocks[0].length; i++) blocks.forEach(function (bl, j) { if (i !== shortLen - ecl || j >= shortN) out.push(bl[i]); });
    return { ver: ver, cw: out };
  }

  function build(text) {
    var enc = encode(text), ver = enc.ver, n = ver * 4 + 17;
    var mod = [], fn = [];
    for (var y = 0; y < n; y++) { mod.push(new Array(n).fill(false)); fn.push(new Array(n).fill(false)); }
    function set(x, yy, dark) { mod[yy][x] = dark; fn[yy][x] = true; }
    // Timing
    for (var i = 0; i < n; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
    // Finder + Trennlinien
    function finder(cx, cy) {
      for (var dy = -4; dy <= 4; dy++) for (var dx = -4; dx <= 4; dx++) {
        var d = Math.max(Math.abs(dx), Math.abs(dy)), xx = cx + dx, yy = cy + dy;
        if (xx >= 0 && xx < n && yy >= 0 && yy < n) set(xx, yy, d !== 2 && d !== 4);
      }
    }
    finder(3, 3); finder(n - 4, 3); finder(3, n - 4);
    // Ausrichtungsmuster
    var pos = [];
    if (ver > 1) {
      var na = Math.floor(ver / 7) + 2, step = Math.floor((ver * 8 + na * 3 + 5) / (na * 4 - 4)) * 2;
      pos = [6]; for (var p = n - 7; pos.length < na; p -= step) pos.splice(1, 0, p);
    }
    pos.forEach(function (ax, a) {
      pos.forEach(function (ay, b) {
        if ((a === 0 && b === 0) || (a === 0 && b === pos.length - 1) || (a === pos.length - 1 && b === 0)) return;
        for (var dy = -2; dy <= 2; dy++) for (var dx = -2; dx <= 2; dx++) set(ax + dx, ay + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
      });
    });
    // Format- (Platzhalter) und Versionsfelder
    function drawFormat(mask) {
      var data = FORMAT[lvl] << 3 | mask, rem = data;
      for (var k = 0; k < 10; k++) rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
      var bits = (data << 10 | rem) ^ 0x5412, bit = function (k) { return ((bits >>> k) & 1) !== 0; };
      for (k = 0; k <= 5; k++) set(8, k, bit(k));
      set(8, 7, bit(6)); set(8, 8, bit(7)); set(7, 8, bit(8));
      for (k = 9; k < 15; k++) set(14 - k, 8, bit(k));
      for (k = 0; k < 8; k++) set(n - 1 - k, 8, bit(k));
      for (k = 8; k < 15; k++) set(8, n - 15 + k, bit(k));
      set(8, n - 8, true);   // dunkles Modul
    }
    drawFormat(0);
    if (ver >= 7) {
      var rem = ver; for (i = 0; i < 12; i++) rem = (rem << 1) ^ ((rem >>> 11) * 0x1F25);
      var vb = ver << 12 | rem;
      for (i = 0; i < 18; i++) { var bt = ((vb >>> i) & 1) !== 0, a1 = n - 11 + i % 3, b1 = Math.floor(i / 3); set(a1, b1, bt); set(b1, a1, bt); }
    }
    // Daten im Zickzack
    var bi = 0, total = enc.cw.length * 8;
    for (var right = n - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (var vert = 0; vert < n; vert++) for (var j = 0; j < 2; j++) {
        var x = right - j, up = ((right + 1) & 2) === 0, yy = up ? n - 1 - vert : vert;
        if (!fn[yy][x] && bi < total) { mod[yy][x] = ((enc.cw[bi >>> 3] >>> (7 - (bi & 7))) & 1) !== 0; bi++; }
      }
    }
    // Maske wählen (geringste Strafpunkte)
    function applyMask(m) {
      for (var yy = 0; yy < n; yy++) for (var xx = 0; xx < n; xx++) {
        if (fn[yy][xx]) continue;
        var inv;
        switch (m) {
          case 0: inv = (xx + yy) % 2 === 0; break;
          case 1: inv = yy % 2 === 0; break;
          case 2: inv = xx % 3 === 0; break;
          case 3: inv = (xx + yy) % 3 === 0; break;
          case 4: inv = (Math.floor(xx / 3) + Math.floor(yy / 2)) % 2 === 0; break;
          case 5: inv = xx * yy % 2 + xx * yy % 3 === 0; break;
          case 6: inv = (xx * yy % 2 + xx * yy % 3) % 2 === 0; break;
          default: inv = ((xx + yy) % 2 + xx * yy % 3) % 2 === 0;
        }
        if (inv) mod[yy][xx] = !mod[yy][xx];
      }
    }
    function penalty() {
      var s = 0, dark = 0, xx, yy;
      function runs(get) {
        for (var a = 0; a < n; a++) {
          var run = 1;
          for (var b = 1; b <= n; b++) {
            if (b < n && get(a, b) === get(a, b - 1)) run++;
            else { if (run >= 5) s += run - 2; run = 1; }
          }
          for (b = 0; b + 7 <= n; b++) {   // Finder-ähnliche Folge 1011101 mit 4 hellen davor/danach
            if (get(a, b) && !get(a, b + 1) && get(a, b + 2) && get(a, b + 3) && get(a, b + 4) && !get(a, b + 5) && get(a, b + 6)) {
              var before = true, after = true;
              for (var q = 1; q <= 4; q++) { if (b - q >= 0 && get(a, b - q)) before = false; if (b + 6 + q < n && get(a, b + 6 + q)) after = false; }
              if (before || after) s += 40;
            }
          }
        }
      }
      runs(function (a, b) { return mod[a][b]; });
      runs(function (a, b) { return mod[b][a]; });
      for (yy = 0; yy < n - 1; yy++) for (xx = 0; xx < n - 1; xx++) {
        var c = mod[yy][xx];
        if (c === mod[yy][xx + 1] && c === mod[yy + 1][xx] && c === mod[yy + 1][xx + 1]) s += 3;
      }
      for (yy = 0; yy < n; yy++) for (xx = 0; xx < n; xx++) if (mod[yy][xx]) dark++;
      s += Math.floor(Math.abs(dark * 20 - n * n * 10) / (n * n)) * 10;
      return s;
    }
    var best = 0, bestP = Infinity;
    for (var m = 0; m < 8; m++) {
      applyMask(m); drawFormat(m);
      var pen = penalty(); if (pen < bestP) { bestP = pen; best = m; }
      applyMask(m);   // rückgängig (XOR)
    }
    applyMask(best); drawFormat(best);
    return { size: n, get: function (x, yy) { return x >= 0 && yy >= 0 && x < n && yy < n && mod[yy][x]; } };
  }

  function svg(text, opt) {
    var q = build(text), n = q.size, b = 4, d = '';
    for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) if (q.get(x, y)) d += 'M' + (x + b) + ' ' + (y + b) + 'h1v1h-1z';
    var lab = (opt && opt.label) || 'QR';
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + (n + 2 * b) + ' ' + (n + 2 * b) + '" role="img" aria-label="' +
      String(lab).replace(/[&<>"]/g, '') + '" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#fff"/><path d="' + d + '" fill="#000"/></svg>';
  }

  DT.qr = { svg: svg, matrix: build };
})(typeof window !== 'undefined' ? (window.DT = window.DT || {}) : (globalThis.DT = globalThis.DT || {}));
