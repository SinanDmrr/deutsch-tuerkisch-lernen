/* Deutsch ⇄ Türkçe – optionale Synchronisierung über das eigene Google-Konto (Google Drive, versteckter App-Ordner).
 *
 * Grundsätze
 *  - Freiwillig: Ohne Anmeldung funktioniert alles wie bisher. Google wird erst kontaktiert, wenn jemand auf
 *    „Mit Google anmelden“ tippt (vorher wird kein Google-Skript geladen).
 *  - Kein eigener Server: Der Lernstand liegt als Datei im versteckten App-Ordner (appDataFolder) im Google Drive der
 *    lernenden Person. Nur diese App kann ihn lesen; im normalen Drive ist er unsichtbar.
 *  - Berechtigung nur „drive.appdata“ (eigener App-Ordner) – kein Zugriff auf andere Dateien, Mails, Kontakte.
 *  - Zugangsschlüssel (Access-Token, 1 h gültig) nur im Arbeitsspeicher und in sessionStorage dieses Tabs.
 *
 * Einrichtung: CLIENT_ID unten eintragen (Anleitung: docs/google-sync-einrichten.md). Leer = Funktion ausgeblendet.
 */
(function (DT) {
  'use strict';
  var CLIENT_ID = '';   // z. B. '123456789012-abc…xyz.apps.googleusercontent.com'
  var SCOPE = 'https://www.googleapis.com/auth/drive.appdata';
  var FILE = 'dt-sync.json', TOKEN_KEY = 'dt-sync-token';
  var API = 'https://www.googleapis.com/drive/v3', UP = 'https://www.googleapis.com/upload/drive/v3';
  var gisPromise = null, client = null, pending = null, token = null;

  try { var st = JSON.parse(sessionStorage.getItem(TOKEN_KEY) || 'null'); if (st && st.exp > Date.now() + 60000) token = st; } catch (e) { /* kein Token */ }

  function configured() { return !!CLIENT_ID && typeof fetch === 'function' && typeof Promise === 'function'; }
  function hasToken() { return !!(token && token.exp > Date.now() + 60000); }

  function loadGis() {
    if (window.google && google.accounts && google.accounts.oauth2) return Promise.resolve();
    if (gisPromise) return gisPromise;
    gisPromise = new Promise(function (res, rej) {
      var s = document.createElement('script');
      s.src = 'https://accounts.google.com/gsi/client'; s.async = true;
      s.onload = function () { res(); };
      s.onerror = function () { gisPromise = null; rej(new Error('gis-load')); };
      document.head.appendChild(s);
    });
    return gisPromise;
  }

  /** Anmelden bzw. Token erneuern. Muss aus einem Klick heraus aufgerufen werden (Google öffnet ein Fenster).
   *  hint: E-Mail-Adresse der letzten Anmeldung (Kontoauswahl wird übersprungen). → Promise */
  function signIn(hint, forceChooser) {
    if (!configured()) return Promise.reject(new Error('not-configured'));
    return loadGis().then(function () {
      return new Promise(function (res, rej) {
        if (!client) client = google.accounts.oauth2.initTokenClient({
          client_id: CLIENT_ID, scope: SCOPE,
          callback: function (r) {
            var p = pending; pending = null; if (!p) return;
            if (!r || r.error || !r.access_token) { p.rej(new Error((r && r.error) || 'denied')); return; }
            token = { t: r.access_token, exp: Date.now() + (+r.expires_in || 3600) * 1000 };
            try { sessionStorage.setItem(TOKEN_KEY, JSON.stringify(token)); } catch (e) { /* nur im Speicher */ }
            p.res();
          },
          error_callback: function (err) { var p = pending; pending = null; if (p) p.rej(new Error((err && err.type) || 'popup')); }
        });
        pending = { res: res, rej: rej };
        var o = { prompt: forceChooser ? 'select_account' : '' };
        if (hint && !forceChooser) o.login_hint = hint;
        client.requestAccessToken(o);
      });
    });
  }

  function forget() { token = null; try { sessionStorage.removeItem(TOKEN_KEY); } catch (e) { /* egal */ } }

  /** Abmelden: Zugriff bei Google widerrufen (App erscheint nicht mehr unter „Drittanbieter-Zugriff“). */
  function signOut() {
    var t = token && token.t; forget();
    if (t && window.google && google.accounts && google.accounts.oauth2) { try { google.accounts.oauth2.revoke(t, function () {}); } catch (e) { /* egal */ } }
    else if (t) { fetch('https://oauth2.googleapis.com/revoke?token=' + encodeURIComponent(t), { method: 'POST' }).catch(function () {}); }
  }

  function api(url, opt) {
    if (!hasToken()) return Promise.reject(new Error('auth'));
    opt = opt || {}; opt.headers = opt.headers || {};
    opt.headers.Authorization = 'Bearer ' + token.t;
    return fetch(url, opt).then(function (r) {
      if (r.status === 401) { forget(); throw new Error('auth'); }
      if (!r.ok) throw new Error('http-' + r.status);
      return r;
    });
  }

  /** Name und E-Mail des Kontos (nur zur Anzeige „Verbunden mit …“). */
  function whoAmI() {
    return api(API + '/about?fields=user(displayName,emailAddress)').then(function (r) { return r.json(); })
      .then(function (j) { return (j && j.user) || {}; });
  }

  function findFile() {
    var q = encodeURIComponent("name='" + FILE + "' and trashed=false");
    return api(API + '/files?spaces=appDataFolder&q=' + q + '&fields=files(id,modifiedTime)&orderBy=modifiedTime desc&pageSize=10')
      .then(function (r) { return r.json(); }).then(function (j) { return (j.files || [])[0] || null; });
  }

  /** Gespeicherten Stand holen → Promise<{ id, data } | null> (null = noch nichts in der Cloud). */
  function download() {
    return findFile().then(function (f) {
      if (!f) return null;
      return api(API + '/files/' + encodeURIComponent(f.id) + '?alt=media').then(function (r) { return r.text(); }).then(function (txt) {
        var d = null;
        try { d = JSON.parse(txt, function (k, v) { return k === '__proto__' ? undefined : v; }); } catch (e) { d = null; }
        return { id: f.id, data: d };
      });
    });
  }

  /** Stand speichern (id = vorhandene Datei, sonst neu anlegen) → Promise<id>. */
  function upload(id, data) {
    var body = JSON.stringify(data);
    if (id) {
      return api(UP + '/files/' + encodeURIComponent(id) + '?uploadType=media&fields=id', {
        method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: body
      }).then(function () { return id; });
    }
    var b = 'dt' + Math.random().toString(36).slice(2);
    var multi = '--' + b + '\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n' +
      JSON.stringify({ name: FILE, parents: ['appDataFolder'], mimeType: 'application/json' }) +
      '\r\n--' + b + '\r\nContent-Type: application/json\r\n\r\n' + body + '\r\n--' + b + '--';
    return api(UP + '/files?uploadType=multipart&fields=id', {
      method: 'POST', headers: { 'Content-Type': 'multipart/related; boundary=' + b }, body: multi
    }).then(function (r) { return r.json(); }).then(function (j) { return j.id; });
  }

  /** Alle Kopien in der Cloud löschen (Recht auf Löschung). */
  function removeAll() {
    var q = encodeURIComponent("name='" + FILE + "'");
    return api(API + '/files?spaces=appDataFolder&q=' + q + '&fields=files(id)&pageSize=100')
      .then(function (r) { return r.json(); })
      .then(function (j) { return Promise.all((j.files || []).map(function (f) { return api(API + '/files/' + encodeURIComponent(f.id), { method: 'DELETE' }); })); });
  }

  DT.gdrive = {
    configured: configured, hasToken: hasToken, preload: function () { if (configured()) loadGis().catch(function () {}); }, signIn: signIn, signOut: signOut, forget: forget,
    whoAmI: whoAmI, download: download, upload: upload, removeAll: removeAll
  };
})(window.DT = window.DT || {});
