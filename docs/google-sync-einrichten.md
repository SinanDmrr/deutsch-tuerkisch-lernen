# Google-Synchronisierung einrichten (einmalig, ca. 10 Minuten)

Die App kann den Lernstand freiwillig über das **eigene Google-Konto** der Lernenden abgleichen (Handy ⇄ PC).
Gespeichert wird in einem versteckten App-Ordner im Google Drive der jeweiligen Person – es gibt keinen eigenen Server.
Dafür braucht die App eine **OAuth-Client-ID** von Google. Die legst du einmal an; sie ist kein Geheimnis und darf öffentlich im Code stehen.

Solange keine Client-ID eingetragen ist, ist der Bereich „Mit Google-Konto synchronisieren“ ausgeblendet und die Seite nimmt keinerlei Kontakt zu Google auf.

## 1. Projekt anlegen
1. <https://console.cloud.google.com/> öffnen und mit deinem Google-Konto anmelden.
2. Oben links auf die Projektauswahl → **Neues Projekt** → Name z. B. `deutsch-tuerkisch-lernen` → **Erstellen**. Danach sicherstellen, dass dieses Projekt oben ausgewählt ist.

## 2. Google Drive API einschalten
1. Menü ☰ → **APIs & Dienste** → **Bibliothek**.
2. Nach **Google Drive API** suchen → öffnen → **Aktivieren**.

## 3. Zustimmungsbildschirm („Google Auth Platform“)
1. Menü ☰ → **Google Auth Platform** (früher „OAuth-Zustimmungsbildschirm“) → **Jetzt starten**.
2. **App-Informationen:** App-Name `Deutsch ⇄ Türkçe`, Support-E-Mail = deine Adresse.
3. **Zielgruppe:** **Extern**.
4. **Kontaktdaten:** deine E-Mail → den Richtlinien zustimmen → **Erstellen**.
5. Links **Branding** (optional, aber empfohlen):
   - Startseite: `https://sinandmrr.github.io/deutsch-tuerkisch-lernen/`
   - Datenschutzerklärung: `https://sinandmrr.github.io/deutsch-tuerkisch-lernen/#/legal`
   - Autorisierte Domain: `sinandmrr.github.io`
6. Links **Datenzugriff** → **Bereiche hinzufügen oder entfernen** → nach `drive.appdata` filtern → Haken bei
   `.../auth/drive.appdata` („Eigene Konfigurationsdaten in Google Drive ansehen und verwalten“) → **Aktualisieren** → **Speichern**.
   Das ist ein *nicht sensibler* Bereich – Google verlangt dafür keine Prüfung der App.

## 4. Client-ID erstellen
1. Links **Clients** → **Client erstellen**.
2. Anwendungstyp: **Webanwendung**, Name z. B. `GitHub Pages`.
3. **Autorisierte JavaScript-Quellen** → **URI hinzufügen**:
   - `https://sinandmrr.github.io`
   - optional zum lokalen Testen: `http://localhost:8000`
   (Weiterleitungs-URIs werden **nicht** gebraucht.)
4. **Erstellen** → die angezeigte **Client-ID** kopieren (sieht aus wie `123456789012-abc….apps.googleusercontent.com`).
   Das „Clientschlüssel“/Secret brauchst du nicht – nicht weitergeben.

## 5. Veröffentlichen
1. Links **Zielgruppe** → Veröffentlichungsstatus **Testen** → **App veröffentlichen** → bestätigen.
   - Im Status „Testen“ könnten sich nur eingetragene Testnutzer (max. 100) anmelden.
   - Wegen des nicht sensiblen Bereichs ist keine Google-Prüfung nötig; die Änderungen sind meist nach wenigen Minuten aktiv.

## 6. Client-ID in die App eintragen
- Entweder die Client-ID an Claude schicken („trag die Client-ID ein“) – oder selbst in `js/gdrive.js` ganz oben eintragen:
  ```js
  var CLIENT_ID = '123456789012-abc….apps.googleusercontent.com';
  ```
- Danach wie immer veröffentlichen (`python3 tools/bump-version.py`, Commit, Push).

## Ausprobieren
1. Auf dem PC: Einstellungen → **☁️ Mit Google-Konto synchronisieren** → **Mit Google anmelden** → Konto wählen → Zugriff erlauben.
2. Auf dem Handy dasselbe mit **demselben** Google-Konto. Liegt schon ein Stand in der Cloud und hat das Handy eigenen Fortschritt,
   fragt die App einmal, ob zusammengeführt werden soll.
3. Ab dann gleicht die App automatisch ab (etwa 20 Sekunden nach einer Antwort, beim Wechsel in den Hintergrund und beim Zurückkommen).
   Nach einem Neustart des Browsers zeigt die ☁️ in der Kopfzeile einen Punkt: einmal antippen genügt (Google erlaubt Websites
   ohne eigenen Server nur Zugangsschlüssel für 1 Stunde und nur nach einem Tipp).

## Gut zu wissen
- **Konflikte:** Pro Aufgabe/Wort gilt der neuere Stand; Abzeichen, Serie und Tagesziel-Protokoll werden vereinigt; eigene Texte gehen nie verloren.
  Vor jedem Zusammenführen legt die App lokal eine Sicherung (`dt-backup`) an.
- **„Kurs zurücksetzen“** wird mit synchronisiert (Feld `resets` im Profil), d. h. das andere Gerät holt den alten Stand nicht zurück.
- **Löschen:** „Abmelden und Daten bei Google löschen“ entfernt die Cloud-Datei und widerruft den Zugriff. Lernende können den Zugriff
  außerdem unter <https://myaccount.google.com/connections> entfernen.
- **Kinder:** Konten unter 13 (Family Link) können je nach Google-Einstellung der Eltern gesperrt sein – dann bleibt der Übertragungslink.
- Pro Browser lässt sich **ein** Profil mit Google verbinden (das, in dem man auf „Mit Google anmelden“ getippt hat). Andere Profile im selben Browser bleiben rein lokal.
