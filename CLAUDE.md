# Projektregeln: Anouk-App

## Arbeitsweise
- Nur in diesem Ordner (`Apps/Anouk-App`) arbeiten.
- Nach jedem Schritt `STATUS.md` aktualisieren (Stand, Entscheidungen, offene Punkte).
- Kein `git init` / Push / GitHub Pages, bis Julius es ausdrücklich sagt.
- Keine persönlichen Daten im Code (keine Fotos, keine echten Namen außer Login-Anzeige).

## Produkt
- Familien-App für Pan und Tinkerbell über Tochter Anouk.
- Monatsvideos: jeden 19. ein Video..
- Gesicht der Woche: wöchentliches Foto (später Morph), Fotos auf dem Gerät (IndexedDB).
- Ideen: Titel, Instagram-/Web-Link (nur http/https), Thema, Notiz, erledigt; Themen erweiterbar.
- Backup als JSON (ohne Fotos).

## Cloud & Login
- Wie Haus-Cockpit: `cloud.js` (identische Kopie, Supabase Projekt "Familie", Tabelle `app_state`, Zeile `anouk`), Login Tinkerbell/Pan.
- Storage-Schlüssel `anouk-v1`. Beim Ändern von `cloud.js` alle Kopien angleichen.
- Nie Service-Key, Tokens oder Passwörter in Dateien.

## Technik
- Reines HTML/CSS/JS, kein Build, keine CDNs. Nur relative Pfade.
- `VERSION` in `sw.js` bei jeder Änderung an gecachten Dateien erhöhen.
