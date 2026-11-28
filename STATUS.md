# Status: Anouk-App

## Stand 28.11.2026
- Version 1 gebaut: Start, Monate (Monatsvideo am 19.), Fotos (Gesicht der Woche), Ideen (Links, Themen), Mehr (Themen, Backup, Konto).
- Getestet in lokaler Testkopie mit Login-Stub: Startseite, Monatsvideo speichern, Idee mit Instagram-Link (Link klickbar, javascript:-Links abgelehnt), Thema hinzufügen, Foto hochladen und verkleinern.
- Nicht getestet: echter Login gegen Supabase, Sync zwischen beiden Konten, Service Worker (lokal nicht startbar, gleiches Verhalten bei Haus-Cockpit).

## Entscheidungen
- Fotos bleiben auf dem Gerät (IndexedDB, max. 1080 px, JPEG 85 %). Sie werden NICHT zwischen Pan und Tinkerbell synchronisiert und sind nicht im Backup. Grund: 18 Jahre Wochenfotos sprengen die Datenzeile.
- Monate werden für 18 Jahre als Liste erzeugt (216 Monate).
- Ideen-Themen Standard: Allgemein, Geburtstag, Weihnachten, Fotoideen, Videoideen.

## Offen
- Julius entscheidet: Fotos über Supabase Storage synchronisieren (braucht einen Bucket im Projekt "Familie" mit Regeln für die zwei Konten). Vorschlag: ja, später.
- Neuigkeiten-Fenster, Hilfe und Push-Erinnerung (19. des Monats, Wochenfoto) sind noch nicht eingebaut.
- Noch kein GitHub-Repo und keine Veröffentlichung. Erst nach Julius' OK.
- Julius und Pan/Tinkerbell zum Testen auf dem iPhone (Home-Bildschirm).
