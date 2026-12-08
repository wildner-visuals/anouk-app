# Projektregeln: Anouk-App

## Arbeitsweise
- Nur in diesem Ordner (`Apps/Anouk-App`) arbeiten.
- Nach jedem Schritt `STATUS.md` aktualisieren (Stand, Entscheidungen, offene Punkte).
- Repo `wildner-visuals/anouk-app` ist live: Änderungen sofort pushen laut `Gedächtnis/Claude-Regeln Details.md` (korrigiert 06.12.2026, alte Regel „kein Push“ war veraltet).
- Keine persönlichen Daten im Code (keine Fotos, keine echten Namen außer Login-Anzeige).

## Produkt
- Familien-App für Pan und Tinkerbell über Tochter Anouk. Geburtstag wird in der App unter Mehr eingetragen, nie im Code.
- Monatsvideos: jeden 19. ein Video (Monat 1 = erster Monat nach der Geburt).
- Kalender rund um Anouk: Monatsvideo (bis zum 19., grob, nicht taggenau), Gesicht der Woche (bis Sonntag), Erinnerungen am Tag, abhakbar.
- Keine Fotos in der App. Julius macht die Fotos und die Morph-Animation separat.
- Vorwarnung: Pop-up, wenn etwas offen ist und die Frist in 3/5/7 Tagen liegt (einmal pro Tag und Typ, pro Gerät).
- Ideen: Titel, Instagram-/Web-Link (nur http/https), Thema, Notiz, erledigt; Themen erweiterbar.
- Backup als JSON.

## Cloud & Login
- Wie Haus-Cockpit: `cloud.js` (identische Kopie, Supabase Projekt "Privat", Tabelle `app_state`, Zeile `anouk`), Login Tinkerbell/Pan.
- Storage-Schlüssel `anouk-v1`. Beim Ändern von `cloud.js` alle Kopien angleichen.
- Nie Service-Key, Tokens oder Passwörter in Dateien.

## Technik
- Reines HTML/CSS/JS, kein Build, keine CDNs. Nur relative Pfade.
- `VERSION` in `sw.js` bei jeder Änderung an gecachten Dateien erhöhen.
