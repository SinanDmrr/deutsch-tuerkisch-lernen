/* Deutsch ⇄ Türkçe – Speicherformat, Migration, Zusammenführen, Export/Import (ADR-1). Rein, ohne DOM.
 * localStorage wird nie direkt angefasst, sondern (wo nötig) als Objekt übergeben → in Node testbar.
 * Grundsatz: Gespeicherter Fortschritt wird NIE gelöscht oder überschrieben, nur ergänzt bzw. umbenannt.
 * Braucht DT.time (wird erst beim Aufruf gelesen, nicht beim Laden).
 *
 * Schema-Verlauf:
 *   1 → 2  Fortschritt hing an der Position („thema#3“), jetzt an der festen Aufgaben-ID („thema.4“)
 *   2 → 3  pro Profil: srs, skip, place, badges, daily (Startwert aus Zeitstempeln), offene Fehler → SRS
 *   3 → 4  pro Profil: leeres Feld writes = { de:{}, tr:{} } für eigene Texte der Schreibaufgaben (ADR-13), rein additiv
 *   (ohne Schema-Wechsel) optionales Feld resets = { de: ms, tr: ms }: Zeitpunkt „Kurs zurücksetzen“. Fehlt es, gab es
 *          keinen Reset – darum braucht es keinen Migrationsschritt. Beim Zusammenführen (Datei, Link) gilt
 *          der spätere Reset beider Seiten, und Einträge des Kurses von VOR dem Reset werden verworfen – sonst holte ein
 *          anderes Gerät den zurückgesetzten Fortschritt sofort wieder zurück (applyResets).
 */
(function (DT) {
  'use strict';
  var SCHEMA = 4;
  var COURSES = ['de', 'tr'];
  // schemaMax: höchstes Schema, das eine App in diesem Browser je geschrieben hat. Ist dt-data.v kleiner, hat ein sehr
  // alter Tab (ohne newerData-Schutz) die Daten zurückgestuft → dt-backup nicht überschreiben, writes daraus retten.
  var KEYS = { data: 'dt-data', backup: 'dt-backup', backupS2: 'dt-backup-s2', schemaMax: 'dt-schema-max' };
  var EXPORT_APP = 'deutsch-tuerkce';
  var LOG_GOAL = 10;                                      // Ziel für aus Zeitstempeln rekonstruierte Tage

  function clone(x) { return x === undefined ? undefined : JSON.parse(JSON.stringify(x), function (k, v) { return k === '__proto__' ? undefined : v; }); }
  function obj(x) { return x && typeof x === 'object' && !Array.isArray(x); }
  function each(o, fn) { if (obj(o)) Object.keys(o).forEach(function (k) { fn(k, o[k]); }); }
  function todayNum(today, todayKey) {
    if (typeof today === 'number') return today;
    if (todayKey) return DT.time.parseKey(todayKey);
    return DT.time.dayNum();
  }

  /* v1 → v2: Schlüssel „thema#i“ (Position, ab 0) → „thema.(i+1)“. Die IDs wurden beim Umstieg genau so
   * vergeben – die Zuordnung ist also fest und hängt NICHT von der aktuellen Reihenfolge ab.
   * (1:1 aus migrate() in js/app.js übernommen.) */
  function mapV1Keys(pr) {
    Object.keys(pr || {}).forEach(function (cid) {
      var src = pr[cid] || {}, dst = {};
      Object.keys(src).forEach(function (key) {
        var m = /^([a-z]{2}-[a-z0-9]{2}-\d{2})#(\d+)$/.exec(key);
        dst[m ? m[1] + '.' + (+m[2] + 1) : key] = src[key];
      });
      pr[cid] = dst;
    });
  }

  /** Ein Profil von Schema fromV auf SCHEMA heben. VERÄNDERT p und gibt es zurück.
   *  Idempotent: legt nur an, was fehlt – überschreibt nie (wichtig, falls eine ältere App v wieder senkt). */
  function migrateProfile(p, fromV, today) {
    if (!obj(p)) return p;
    fromV = fromV || 1;
    today = todayNum(today);
    if (fromV < 2) mapV1Keys(p.prog);
    if (fromV < 3) {
      p.prog = obj(p.prog) ? p.prog : {};
      p.srs = obj(p.srs) ? p.srs : {};
      p.skip = obj(p.skip) ? p.skip : {};
      COURSES.forEach(function (c) {
        if (!obj(p.srs[c])) p.srs[c] = {};
        if (!obj(p.skip[c])) p.skip[c] = {};
      });
      if (!obj(p.place)) p.place = {};
      if (!obj(p.badges)) p.badges = {};
      if (!obj(p.daily)) {
        // Startwert aus vorhandenen Zeitstempeln (Untergrenze: je Aufgabe ist nur die letzte Antwort bekannt)
        p.daily = { goal: LOG_GOAL, log: {} };
        COURSES.forEach(function (c) {
          each(p.prog[c], function (id, r) {
            if (r && r.t) {
              var k = DT.time.dayKey(r.t), e = p.daily.log[k] || [0, LOG_GOAL, 0];
              e[0]++; p.daily.log[k] = e;
            }
          });
        });
      }
      // Offene Fehler → SRS (Fach 1, fällig heute), nur wenn es noch keinen Eintrag gibt
      Object.keys(p.prog).forEach(function (c) {
        if (!obj(p.srs[c])) p.srs[c] = {};
        each(p.prog[c], function (id, r) {
          if (r && r.s === 'w' && !p.srs[c][id]) p.srs[c][id] = [1, today, today, 0, 1];
        });
      });
    }
    if (fromV < 4) {                       // idempotent, rein additiv (ADR-13): vorhandene Texte bleiben unverändert
      p.writes = obj(p.writes) ? p.writes : {};
      COURSES.forEach(function (c) { if (!obj(p.writes[c])) p.writes[c] = {}; });
    }
    return p;
  }

  /** Gesamten Speicherstand migrieren. Rein: die Eingabe wird nicht verändert (Kopie), damit bei einem
   *  Fehler die Rohdaten unangetastet bleiben.
   *  Rückgabe: { data, from, to, changed, newer }
   *   newer = true: Daten stammen von einer NEUEREN App (v > SCHEMA) → unverändert zurück, nicht speichern
   *   ohne Rückfrage, Hinweis „Bitte neu laden“ zeigen. */
  function migrate(d, today, todayKey) {
    var from = (d && d.v) || 1;
    if (!obj(d)) return { data: d, from: from, to: from, changed: false, newer: false };
    if (from > SCHEMA) return { data: d, from: from, to: from, changed: false, newer: true };
    var out = clone(d);
    if (from < SCHEMA) {
      var t = todayNum(today, todayKey);
      each(out.profiles, function (pid, p) { migrateProfile(p, from, t); });
    }
    out.v = SCHEMA;
    return { data: out, from: from, to: SCHEMA, changed: from !== SCHEMA, newer: false };
  }

  /* ---------- Zusammenführen (Import, später ggf. Mehr-Tab) ---------- */
  function mergeMap(cur, inc, pick) {
    var out = clone(cur) || {};
    each(inc, function (k, v) { out[k] = (k in out) ? pick(out[k], v) : clone(v); });
    return out;
  }
  function byCourse(cur, inc, mergeOne) {
    var out = clone(cur) || {};
    each(inc, function (c, m) { out[c] = obj(out[c]) ? mergeOne(out[c], m) : clone(m); });
    return out;
  }
  var pickProg = function (a, b) { return ((b && b.t) || 0) > ((a && a.t) || 0) ? clone(b) : a; };
  var pickSrs = function (a, b) {
    if (!a) return clone(b); if (!b) return a;
    if (b[2] !== a[2]) return b[2] > a[2] ? clone(b) : a;  // größeres last gewinnt
    return (b[3] || 0) > (a[3] || 0) ? clone(b) : a;        // Gleichstand: mehr reps
  };
  var pickLog = function (a, b) {
    if (!a) return clone(b); if (!b) return a;
    return [Math.max(a[0] || 0, b[0] || 0), a[1] || b[1], Math.max(a[2] || 0, b[2] || 0)];
  };
  var pickEarlier = function (a, b) {
    var ta = obj(a) ? a.t : a, tb = obj(b) ? b.t : b;
    return (tb || Infinity) < (ta || Infinity) ? clone(b) : a;
  };
  var pickLater = function (a, b) {
    var ta = obj(a) ? a.t : a, tb = obj(b) ? b.t : b;
    return (tb || 0) > (ta || 0) ? clone(b) : a;
  };

  /** Nach dem Zusammenführen: „geübt“ (prog) einer Schreibaufgabe, deren Abgabe archiviert ist (anderes Gerät hat den
   *  Kurs mit Texten zurückgesetzt), ist veraltet → entfernen. Sonst stünde „geübt“ ohne aktuellen Text da. VERÄNDERT p. */
  function dropStalePractice(p) {
    if (!obj(p.writes) || !obj(p.prog)) return;
    each(p.writes, function (c, m) {
      if (!obj(p.prog[c])) return;
      each(m, function (id, e) { if (DT.writes.isArchived(e) && (id in p.prog[c])) delete p.prog[c][id]; });
    });
  }

  /** Eigene Texte aus src (z. B. dt-backup) in die Profile von d übernehmen (je Profil-ID, DT.writes.pick).
   *  Für den Fall, dass ein sehr alter Tab dt-data ohne writes zurückgeschrieben hat. VERÄNDERT d. → Zahl der Profile. */
  function mergeWrites(d, src) {
    var n = 0;
    if (!obj(d) || !obj(d.profiles) || !obj(src) || !obj(src.profiles)) return 0;
    each(src.profiles, function (pid, sp) {
      var p = d.profiles[pid];
      if (!obj(p) || !obj(sp) || !obj(sp.writes)) return;
      p.writes = byCourse(obj(p.writes) ? p.writes : {}, sp.writes, function (a, b) { return mergeMap(a, b, DT.writes.pick); });
      COURSES.forEach(function (c) { if (!obj(p.writes[c])) p.writes[c] = {}; });
      n++;
    });
    return n;
  }

  /** Reset-Zeitpunkte anwenden (siehe Kopf): prog/skip/place mit Zeitstempel vor dem Reset, srs mit last vor dem
   *  Reset-Tag und Einträge ohne Zeitstempel (älter als jede Zeitangabe) fallen weg. Eigene Texte regelt DT.writes
   *  (archiveCourse). Idempotent. VERÄNDERT p. */
  function applyResets(p) {
    if (!obj(p) || !obj(p.resets)) return p;
    var num = function (x) { return typeof x === 'number' && isFinite(x); };
    var ts = function (v) { return num(v) ? v : (obj(v) && num(v.t) ? v.t : 0); };
    each(p.resets, function (c, R) {
      if (COURSES.indexOf(c) < 0 || !num(R) || R <= 0) return;
      var day = DT.time.dayNum(R);
      if (obj(p.prog) && obj(p.prog[c])) each(p.prog[c], function (id, r) { if (ts(r) < R) delete p.prog[c][id]; });
      if (obj(p.skip) && obj(p.skip[c])) each(p.skip[c], function (id, r) { if (ts(r) < R) delete p.skip[c][id]; });
      if (obj(p.srs) && obj(p.srs[c])) each(p.srs[c], function (id, r) { if (!Array.isArray(r) || !num(r[2]) || r[2] < day) delete p.srs[c][id]; });
      if (obj(p.place) && obj(p.place[c]) && ts(p.place[c]) < R) delete p.place[c];
    });
    return p;
  }

  /** Zwei Profile zusammenführen (ADR-1). Rein, gibt ein neues Profil zurück. Beide sollten Schema 4 haben.
   *  prog: neueres t gewinnt · srs: größeres last, bei Gleichstand mehr reps · daily.log: je Tag Maximum
   *  (Ziel des Tages aus cur) · daily.goal bleibt · skip/badges: Vereinigung, früherer Zeitstempel ·
   *  place: neueres t · last: Maximum je Kurs · writes: DT.writes.pick je Kurs und ID (kein Text geht verloren, ADR-13) ·
   *  id/name/course/created bleiben · unbekannte Felder aus inc
   *  werden übernommen, wenn cur sie nicht hat (nichts geht verloren). */
  function mergeProfile(cur, inc) {
    var out = clone(cur) || {};
    if (!obj(inc)) return out;
    out.prog = byCourse(out.prog, inc.prog, function (a, b) { return mergeMap(a, b, pickProg); });
    out.srs = byCourse(out.srs, inc.srs, function (a, b) { return mergeMap(a, b, pickSrs); });
    out.skip = byCourse(out.skip, inc.skip, function (a, b) { return mergeMap(a, b, pickEarlier); });
    out.badges = mergeMap(out.badges, inc.badges, pickEarlier);
    out.place = mergeMap(out.place, inc.place, pickLater);
    out.last = mergeMap(out.last, inc.last, function (a, b) { return Math.max(a || 0, b || 0); });
    if (obj(inc.resets) || obj(out.resets)) out.resets = mergeMap(out.resets, inc.resets, function (a, b) { return Math.max(a || 0, b || 0); });
    // Eigene Texte: eigene Regel, sonst würde die Zeile „unbekannte Felder“ unten sie verwerfen, sobald beide Seiten writes haben
    if (obj(inc.writes)) {
      out.writes = byCourse(out.writes, inc.writes, function (a, b) { return mergeMap(a, b, DT.writes.pick); });
      dropStalePractice(out);
    }
    if (obj(inc.daily) || obj(out.daily)) {
      var d = obj(out.daily) ? out.daily : {}, di = obj(inc.daily) ? inc.daily : {};
      out.daily = { goal: d.goal || di.goal || LOG_GOAL, log: mergeMap(d.log, di.log, pickLog) };
      each(d, function (k, v) { if (k !== 'goal' && k !== 'log') out.daily[k] = v; });
    }
    each(inc, function (k, v) { if (!(k in out)) out[k] = clone(v); });
    return applyResets(out);
  }

  /* ---------- Export / Import ---------- */
  /** Exportdatei (Format v2) als Objekt; der Aufrufer macht JSON.stringify + Download. */
  function exportData(profile, appVersion, now) {
    return {
      app: EXPORT_APP, v: 2, schema: SCHEMA, appVersion: appVersion,
      exported: new Date(now || Date.now()).toISOString(),
      profile: clone(profile)
    };
  }

  /** Fremde Daten (Datei/Link) auf das erwartete Format zurechtstutzen, bevor sie zusammengeführt werden:
   *  nur Kurse de/tr, Einträge mit richtigem Typ, Zeitstempel höchstens ~1 Tag in der Zukunft (sonst würde ein
   *  falscher Zeitstempel bei jedem späteren Abgleich „gewinnen“). Was nicht passt, wird verworfen. VERÄNDERT inc. */
  function sanitizeIncoming(inc, today) {
    if (!obj(inc)) return inc;
    var maxMs = (today + 2) * 86400000, num = function (x) { return typeof x === 'number' && isFinite(x); };
    var cap = function (x) { return x > maxMs ? maxMs : x; };
    function courses(m, fn) {
      if (!obj(m)) return {};
      var out = {};
      COURSES.forEach(function (c) { if (c in m) { var v = fn(m[c]); if (v !== undefined) out[c] = v; } });
      return out;
    }
    function entries(m, fn) {
      if (!obj(m)) return undefined;
      var out = {};
      each(m, function (id, v) { var r = fn(v); if (r !== undefined) out[id] = r; });
      return out;
    }
    inc.prog = courses(inc.prog, function (m) {
      return entries(m, function (r) { if (!obj(r)) return undefined; if ('t' in r) { if (num(r.t)) r.t = cap(r.t); else delete r.t; } return r; });
    });
    if ('srs' in inc) inc.srs = courses(inc.srs, function (m) {
      return entries(m, function (r) {
        if (!Array.isArray(r) || r.length < 3 || !num(r[0]) || !num(r[1]) || !num(r[2])) return undefined;
        r[2] = Math.min(r[2], today + 1); r[1] = Math.min(r[1], today + 3650);
        return r;
      });
    });
    if ('skip' in inc) inc.skip = courses(inc.skip, function (m) {
      return entries(m, function (r) { return num(r) ? cap(r) : (obj(r) ? (num(r.t) ? (r.t = cap(r.t), r) : r) : undefined); });
    });
    if ('place' in inc) inc.place = courses(inc.place, function (r) { if (!obj(r)) return undefined; if ('t' in r) { if (num(r.t)) r.t = cap(r.t); else delete r.t; } return r; });
    if ('badges' in inc) inc.badges = entries(inc.badges, function (r) {
      if (num(r)) return cap(r);
      if (obj(r)) { if ('t' in r) { if (num(r.t)) r.t = cap(r.t); else delete r.t; } return r; }
      return r === true ? r : undefined;
    }) || {};
    if ('writes' in inc) inc.writes = DT.writes.sanitize(inc.writes, cap);
    if ('resets' in inc) inc.resets = courses(inc.resets, function (x) { return num(x) && x > 0 ? Math.min(x, (today + 1) * 86400000) : undefined; });
    if ('last' in inc) inc.last = courses(inc.last, function (x) { return num(x) ? cap(x) : undefined; });
    if ('daily' in inc) {
      if (!obj(inc.daily)) delete inc.daily;
      else {
        var d = inc.daily, log = {};
        each(d.log, function (k, v) {
          if (!/^\d{4}-\d{2}-\d{2}$/.test(k) || DT.time.parseKey(k) > today + 1 || !Array.isArray(v)) return;
          log[k] = v.slice(0, 3).map(function (x) { return num(x) ? Math.max(0, Math.min(x, 10000)) : 0; });
        });
        d.log = log;
        if ('goal' in d && !(num(d.goal) && d.goal >= 1 && d.goal <= 1000)) delete d.goal;
      }
    }
    return inc;
  }

  /** Exportdatei (v1 oder v2, als Text oder Objekt) in das Profil cur übernehmen. Rein.
   *  Rückgabe: { ok: true, profile: <neues Profil>, from: 1|2 } oder { ok: false, error: 'format'|'newer' }.
   *  v1 (nur prog, evtl. noch mit „thema#i“) und v2 (ganzes Profil) werden erst migriert, dann zusammengeführt. */
  function importData(cur, json, today, todayKey) {
    var d = json;
    if (typeof d === 'string') { try { d = JSON.parse(d); } catch (e) { return { ok: false, error: 'format' }; } }
    if (!obj(d) || !obj(d.profile) || !obj(d.profile.prog)) return { ok: false, error: 'format' };
    var fileV = d.v || 1;
    if (fileV > 2 || (d.schema || 0) > SCHEMA) return { ok: false, error: 'newer' };
    var t = todayNum(today, todayKey), inc;
    if (fileV < 2) {
      inc = migrateProfile({ prog: clone(d.profile.prog) }, 1, t);
    } else {
      inc = migrateProfile(clone(d.profile), d.schema || SCHEMA, t);
    }
    // cur auf das aktuelle Schema sicherstellen (ADR-13): SCHEMA - 1 statt einer festen Zahl, damit bei jedem Schema-Wechsel
    // der jeweils letzte Schritt (idempotent, ergänzt nur Fehlendes) mitläuft. Profile in der App sind schon migriert.
    var base = migrateProfile(clone(cur) || {}, SCHEMA - 1, t);
    return { ok: true, profile: mergeProfile(base, sanitizeIncoming(inc, t)), from: fileV };
  }

  /** Nur die Änderungen seit sinceMs (für die QR-Übertragung: kleiner Code). Rein, gibt ein neues Profil zurück.
   *  Enthält: prog/skip mit t >= since, srs mit last >= Tag(since) − 1, Tagesprotokoll ab Tag(since) − 1, eigene Texte mit
   *  irgendeinem Zeitstempel >= since; kleine Felder (place, badges, last, resets, daily.goal, course) immer ganz.
   *  Wird beim Empfänger wie jede Übertragung mit importData zusammengeführt (pro Eintrag) – Fehlendes bleibt dort unverändert.
   *  Ein Rand von 10 Minuten fängt Uhrabweichungen auf. */
  function deltaProfile(p, sinceMs) {
    var out = clone(p) || {};
    if (!(typeof sinceMs === 'number' && sinceMs > 0)) return out;
    var since = sinceMs - 600000, day = DT.time.dayNum(since) - 1;
    var ts = function (v) { return typeof v === 'number' ? v : (obj(v) && typeof v.t === 'number' ? v.t : 0); };
    function keep(field, test) { each(out[field], function (c, m) { if (obj(m)) each(m, function (id, v) { if (!test(v)) delete m[id]; }); }); }
    keep('prog', function (v) { return ts(v) >= since; });
    keep('skip', function (v) { return ts(v) >= since; });
    keep('srs', function (v) { return Array.isArray(v) && v[2] >= day; });
    keep('writes', function (e) { return obj(e) && ['dt', 't', 't0', 'tk', 'r'].some(function (k) { return typeof e[k] === 'number' && e[k] >= since; }); });
    if (obj(out.daily) && obj(out.daily.log)) each(out.daily.log, function (k) { if (DT.time.parseKey(k) < day) delete out.daily.log[k]; });
    return out;
  }

  /* ---------- Übertragungscode (Link/Text statt Datei) ----------
   *  Gleicher Inhalt wie die Exportdatei (Format v2), aber ohne Namen, deflate-komprimiert und als URL-sicherer Text:
   *  „dt1.<base64url>“ (komprimiert) bzw. „dt0.<base64url>“ (unkomprimiert, falls der Browser kein CompressionStream hat).
   *  Der Code steht im Link hinter dem # (wird vom Browser nie an einen Server gesendet). Eingelesen wird er über
   *  importData – also gilt dieselbe Zusammenführung (pro Eintrag der neuere Stand) wie bei der Datei. */
  var TR_ZIP = 'dt1.', TR_PLAIN = 'dt0.', TR_MAX_CODE = 400000, TR_MAX_RAW = 2 * 1024 * 1024;   // localStorage hat nur ~5 MB: Sicherung + neuer Stand müssen hineinpassen
  function b64urlEncode(bytes) {
    var s = '';
    for (var i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function b64urlDecode(str) {
    var b = str.replace(/-/g, '+').replace(/_/g, '/');
    while (b.length % 4) b += '=';
    var s = atob(b), out = new Uint8Array(s.length);
    for (var i = 0; i < s.length; i++) out[i] = s.charCodeAt(i);
    return out;
  }
  /** Bytes durch einen (De-)Compression-Stream schicken; bricht ab, wenn mehr als limit Bytes herauskommen. */
  function streamBytes(bytes, stream, limit) {
    var reader = new Blob([bytes]).stream().pipeThrough(stream).getReader(), chunks = [], n = 0;
    return (function pump() {
      return reader.read().then(function (r) {
        if (r.done) {
          var out = new Uint8Array(n), o = 0;
          chunks.forEach(function (c) { out.set(c, o); o += c.length; });
          return out;
        }
        n += r.value.length;
        if (limit && n > limit) { reader.cancel(); throw new Error('size'); }
        chunks.push(r.value);
        return pump();
      });
    })();
  }
  /** Profil → Übertragungscode (Promise<string>). Der Name wird bewusst nicht mitgegeben. */
  function packTransfer(profile, appVersion, now, sinceMs) {
    var p = sinceMs ? deltaProfile(profile, sinceMs) : (clone(profile) || {});
    delete p.name;
    var bytes = new TextEncoder().encode(JSON.stringify(exportData(p, appVersion, now)));
    if (typeof CompressionStream === 'undefined') return Promise.resolve(TR_PLAIN + b64urlEncode(bytes));
    return streamBytes(bytes, new CompressionStream('deflate'), TR_MAX_RAW).then(function (z) { return TR_ZIP + b64urlEncode(z); });
  }
  /** Link oder Code (mit Leerzeichen/Zeilenumbrüchen, Satzzeichen hinter dem Link) → reiner Code. */
  function transferCode(input) {
    var s = String(input == null ? '' : input).trim(), m = s.match(/#\/transfer\/(\S+)/), core;
    if (m) { s = m[1]; try { s = decodeURIComponent(s); } catch (e) { /* bleibt */ } core = s.match(/dt[01]\.[A-Za-z0-9_-]+/); }
    else { s = s.replace(/\s+/g, ''); try { s = decodeURIComponent(s); } catch (e) { /* bleibt */ } core = s.match(/^dt[01]\.[A-Za-z0-9_-]+/); }
    return core ? core[0] : s;
  }
  /** Link/Code → { ok: true, data: <Exportobjekt> } oder { ok: false, error: 'format'|'unsupported' }.
   *  Danach wie eine Datei mit importData(cur, data, …) übernehmen. */
  function unpackTransfer(input) {
    var code = transferCode(input), plain = code.indexOf(TR_PLAIN) === 0, bad = { ok: false, error: 'format' };
    if ((!plain && code.indexOf(TR_ZIP) !== 0) || code.length > TR_MAX_CODE) return Promise.resolve(bad);
    var bytes;
    try { bytes = b64urlDecode(code.slice(4)); } catch (e) { return Promise.resolve(bad); }
    var parse = function (u8) {
      try {
        // „__proto__“-Schlüssel verwerfen: ein fremder Link darf keine Prototypen verbiegen
        var d = JSON.parse(new TextDecoder().decode(u8), function (k, v) { return k === '__proto__' ? undefined : v; });
        return obj(d) ? { ok: true, data: d } : bad;
      } catch (e) { return bad; }
    };
    if (plain) return Promise.resolve(parse(bytes));
    if (typeof DecompressionStream === 'undefined') return Promise.resolve({ ok: false, error: 'unsupported' });
    return streamBytes(bytes, new DecompressionStream('deflate'), TR_MAX_RAW).then(parse, function () { return bad; });
  }

  /* ---------- Schreiben mit Fehlererkennung ---------- */
  /** Wert schreiben; true/false statt Ausnahme (z. B. QuotaExceededError). */
  function trySet(ls, key, value) {
    try { ls.setItem(key, value); return true; } catch (e) { return false; }
  }
  /** Speicherstand schreiben (ADR-1): v nie senken, rev + 1. Schlägt das fehl, wird dt-backup (nicht
   *  dt-backup-s2) entfernt und erneut versucht. Gibt true/false zurück – der Aufrufer zeigt bei false
   *  das Banner „Fortschritt wird nicht gespeichert“.
   *  keepBackup = true (eigene Texte, ADR-13): dt-backup nie entfernen – nur Fortschritt darf die Sicherung verdrängen. */
  function save(ls, db, appVersion, keepBackup) {
    db.v = Math.max(db.v || 0, SCHEMA);
    if (appVersion) db.app = appVersion;
    db.rev = (db.rev || 0) + 1;
    var s = JSON.stringify(db);
    if (trySet(ls, KEYS.data, s)) return true;
    if (keepBackup) return false;
    try { ls.removeItem(KEYS.backup); } catch (e) { /* ignorieren */ }
    return trySet(ls, KEYS.data, s);
  }

  DT.storage = {
    SCHEMA: SCHEMA,
    KEYS: KEYS,
    migrate: migrate,
    migrateProfile: migrateProfile,
    mergeProfile: mergeProfile,
    applyResets: applyResets,
    exportData: exportData,
    importData: importData,
    packTransfer: packTransfer,
    deltaProfile: deltaProfile,
    unpackTransfer: unpackTransfer,
    transferCode: transferCode,
    TR_MAX_RAW: TR_MAX_RAW,
    mergeWrites: mergeWrites,
    trySet: trySet,
    save: save
  };
})(window.DT = window.DT || {});
