## 29.12.2026: Design-Runde (v30)
- Start zeigt oben „x Sachen offen“ mit Namen, sonst „Alles festgehalten“ mit gezeichnetem Haken; beim Abhaken fliegt ein Punkt dorthin. Warum: Offenes sofort sehen, Geschafftes feiern.
- Bunte Kartenkanten weg, das Schild sagt es in Worten. Warum: ruhiger und auch ohne Farbe verständlich.
- Speichern zeigt Ring und Haken; leere Ideen führen zu den Vorlagen; Themen laufen am Rand weich aus. `feinschliff.js` und Link-Vorschau eingebaut. Gleich in Mein-Baby.
- Geprüft am Mac (390 px, hell und dunkel, erfundene Daten, ohne Netz). Nicht geprüft: iPhone, angemeldet mit echten Daten.

## 01.01.2027: Hintergrund flüssiger
- `szene.js`: keine Pause mehr beim Scrollen, Lichtverläufe vorgezeichnet. Warum: Julius fand, die Animation stockt. Nicht am iPhone geprüft.

## 25.12.2026: Optik-Prüfrunde (v28)
- Untere Leiste passt wieder in die Handybreite. Warum: sechs Knöpfe waren zusammen breiter als der Schirm, „Start“ und „Mehr“ standen am Rand über.
- Kalender-Legende bricht nur noch zwischen den Einträgen um. Warum: Farbpunkt und Wort standen in verschiedenen Zeilen.
- Geprüft am Mac in Handybreite mit nachgebauter Statusleiste, ohne Netz. Nicht geprüft: iPhone, angemeldet mit echten Daten.

## 24.12.2026 nachts: Fehlerbehebung (v26)
- Seite „Essen“ stürzt ab 4 Jahren nicht mehr ab, Honig-Warnung auch klein geschrieben, Hinweis bei fehlender Menge, Frist-Warnung trotz verpasstem Vormonat, Meldung bei vollem Speicher. Warum: Absturz und stille Verluste. Gleich in Mein-Baby.
- Geprüft am Mac mit erfundenen Daten. Nicht geprüft: iPhone, angemeldet mit echten Daten.

## 22.12.2026 abends: Lebender Hintergrund
- Neu: `szene.js` (gemeinsamer Baustein aus `_gemeinsam`), Motiv: Wolken, dunkel mit Mond und Sternen. Warum: Julius wollte alle Apps und Websites schöner, mit Animation im Hintergrund; jede soll ein eigenes, passendes Motiv haben.
- 30 Bilder pro Sekunde, Pause beim Scrollen und im Hintergrund, Standbild bei „Bewegung reduzieren“. Warum: Akku und Lesbarkeit.
- Geprüft am Mac (headless, hell und dunkel, erfundene Daten). Nicht geprüft: iPhone, Akkuverbrauch, angemeldete Ansicht mit echten Daten.

# Status: Anouk-App

## Stand 18.12.2026: Essen-Tagebuch (0 bis 3 Jahre)
- Neuer Tab „Essen“ (`essen.js`): Mahlzeit mit Datum, Uhrzeit, Art und Lebensmitteln mit Gramm eintragen. Unbekannte Namen zählen mit 0 und werden angezeigt.
- Schätzung: Kalorien, Eiweiß, Eisen, Calcium, Vitamin C, Zink je Mahlzeit, Schnitt der letzten drei Tage mit Einträgen gegen den Richtwert je Alter (laut Geburtstag).
- Hinweise: Lücken bei Eisen, Calcium, Vitamin C, Zink; Vitamin-C-Tipp zum Eisen; Vitamin D immer über die Kinderärztin; Warnung Honig und Kuhmilch-Getränk unter einem Jahr; Hinweis Muttermilch nicht gerechnet.
- Daten im Feld `essen` (liegt im Abgleich mit der Cloud), kein Fotoupload.
- Lebensmittel: rund 60 Grundlebensmittel und Kindergerichte, nicht 1000. Grund: 1000 Werte lassen sich ohne Quelle nicht seriös prüfen. Unbekanntes lässt sich frei eintragen.
- Richtwerte und Zielwerte sind aus dem Gedächtnis gerundet und noch nicht gegen die Originalquellen (DGE/D-A-CH, BLS) geprüft. Julius prüft die Quellen später.
- Service Worker v18.
- Geprüft: Syntax, Rechenlogik mit Testdaten, App lädt mit Tab „Essen“. Nicht geprüft: Eintragen im Browser hinter dem Login.
- Offen: Repo privat stellen? Die GitHub-Pages-Seite läuft nur bei öffentlichem Repo (Free-Plan), sonst ist die App weg. Julius entscheidet.

## Stand 17.12.2026
- Ideen: neues Feld „Gewünscht bis (Foto machen oder haben)“ (optionales Datum). Wird auf der Idee-Karte als „Gewünscht bis … “ angezeigt.
- Ideen mit Datum wirken wie Termine: Startseite (Abschnitt „Ideen mit Datum“, abhakbar), Kalender (Markierung „Idee“, Tag antippen zum Abhaken), Vorwarnung-Pop-up in 3/5/7 Tagen.
- Service Worker v14.
- Offen: Test auf dem Handy.

## Stand 09.12.2026
- Planer-Funktionen (nur Text, keine Fotos oder Videos, wegen Speicherplatz): Rückblick der letzten 12 Monate im Kalender, Hinweis oben bei Fristen morgen/heute, Ideen-Vorlagen je Jahreszeit.
- Service Worker v9.
- Offen: Test auf dem Handy.

## Stand 28.11.2026
- Version 2 (Service Worker v3): Kalender-Konzept statt Fotoapp. Tabs Start, Kalender, Ideen, Mehr.
- Start: Monatsvideo (bis 19.) und Foto der Woche (bis Sonntag) abhakbar, Erinnerungen.
- Kalender: Monatsraster, Monatsvideo am 19., Foto am Sonntag, Erinnerungs-Punkt; Tag antippen zum Abhaken und Eintragen.
- Vorwarnung: Pop-up, wenn etwas offen ist und die Frist in 3, 5 oder 7 Tagen liegt (Einstellung in Mehr). Einmal pro Tag und Typ, pro Gerät.
- Getestet in lokaler Testkopie mit Login-Stub: Pop-up, Abhaken, Erinnerung, Kalender mit Markierungen.
- Nicht getestet: echter Login und Abgleich zwischen Pan und Tinkerbell; Service Worker lokal nicht startbar (wie bei Haus-Cockpit).

## Stand 28.11.2026, Datenschutz im Code
- Geburtsdatum steht nicht mehr im Code. Es wird unter Mehr eingetragen und in `state.geburt` gespeichert (geht mit Backup und Abgleich mit). Ohne Eintrag: Hinweis auf der Startseite, keine Monatsvideos.
- Login-Namen (Tinkerbell/Pan) stehen noch in `cloud.js`/`app.js` als Anzeige- und Login-Namen. Passwörter stehen nicht im Code.
- Service Worker v4.
- Noch nicht getestet: Eintragen im Browser, Backup mit Geburtstag.
- Verlauf bereinigt (Julius, 28.11.2026): Das Geburtsdatum wurde aus allen Commits entfernt, Hauptzweig auf GitHub neu geschrieben. Die alten Commit-Hashes können bei GitHub noch eine Weile abrufbar sein, bis GitHub sie aufräumt.

## Entscheidungen
- Keine Fotos in der App. Julius macht Fotos und Morph-Animation separat.
- Monatsvideo: gilt als gemacht, sobald es abgehakt ist. Der aktuelle Monat ist der früheste offene, höchstens einen Monat überfällig.
- Pop-up nur beim Öffnen der App (kein Push). Overdue-Fälle bekommen kein Pop-up, nur einen Hinweis auf der Startseite.

## Offen
- Julius: Soll ich eine Erinnerung als echte Benachrichtigung (Push) einbauen? Dafür braucht es die Push-Einrichtung wie bei den anderen Apps.
- Neuigkeiten-Fenster für die Anouk-App.
- Noch kein GitHub-Repo und keine Veröffentlichung. Erst nach Julius' OK.
- Julius und Pan/Tinkerbell zum Testen auf dem iPhone.

## Änderungen 09.12.2026
- Ideen: Schalter „Erledigte ausblenden“ (nur für die aktuelle Sitzung).
- Neuigkeiten-Fenster eingebaut (`news.js`, Schlüssel `anouk.news`). Erledigt: offener Punkt „Neuigkeiten-Fenster“.
- Service Worker auf v8, `news.js` in der Cache-Liste.
- Offen bleibt: Push-Erinnerung (wartet auf Julius), Repo und Veröffentlichung, Test auf dem iPhone.

## Änderungen 17.12.2026
- Neuer Bereich „Wachsen“ (`wachsen.js`): U1 bis U9 mit Zeitraum und Toleranzgrenze, Impftermine bis 6 Jahre, Termin und Notiz je Eintrag, Handy-Kalender (`kalender.js`), Meilensteine mit Alter.
- Quellen: Kinder-Richtlinie des G-BA § 2 (in Kraft seit 20.08.2026), STIKO-Impfkalender 2026 (Epid. Bulletin 4/2026, Tabelle 1). Warum amtlich: ältere Übersichten im Netz haben teils andere Werte. Bei neuem STIKO-Kalender (jeden Januar) `wachsen.js` prüfen.
- Verstrichene Zeiträume stehen neutral unter „Schon gewesen?“, nicht rot. Warum: Beim ersten Öffnen wären sonst viele längst erledigte Termine als Fehler markiert.
- Bewusst ohne Altersangaben bei den Meilensteinen. Warum: Vergleichswerte verunsichern und ersetzen keinen Arzt.
- Erledigt: Repo und Veröffentlichung (live), Neuigkeiten-Fenster. Service Worker v11.
- Offen: Push-Erinnerung (ersetzt durch Handy-Kalender, solange Julius nichts anderes sagt), Test auf dem iPhone.

## Optik-Runde 2, 17. Dezember 2026
- Blau statt Gold, auch Symbol und Kopfbild. Warum: Gelb-Orange gefällt nicht, Blau passt zum Nachtblau der App.
- Dunkelmodus: Rahmen „jetzt“ wieder sichtbar, Datumsfelder hell. Warum: `--shadow:none` machte die ganze Schattenliste ungültig, `color-scheme` fehlte.

## 21.12.2026 Feinschliff-Durchgang
- Knöpfe reagieren beim Antippen, sauberere Überschriften, sichtbarer Tastaturfokus; wo vorhanden: Support/Account scrollen mit statt zu verdecken, Anmelde-Tor in App-Farbe mit Symbol. Warum: Julius wollte alle Apps schöner und feiner. Geprüft: Mac (headless, erfundene Daten), nicht am iPhone.

## 22.12.2026 Tiefe Prüfung (v21)
Behoben (Warum: echte Fehler beim Durchlesen und Testen):
- Haken „Erledigte ausblenden“ und „umgesetzt“ waren unsichtbar (Feld-Regel im CSS).
- Nach dem Öffnen einer Mahlzeit warf jede Eingabe in anderen Fenstern einen Fehler.
- Lebenstag zählte einen Tag zu wenig; Alter/Monatstag bei Geburt am 29. bis 31. falsch.
- Lebensmittel klein geschrieben zählten mit 0; Namen wie „toString“ brachen die Seite.
- Werte aus Abgleich/Backup (Gramm, IDs, Datum) liefen ungeschützt ins HTML; kaputte Einträge stoppten die App; eine fremde JSON-Datei ersetzte alle Daten.
- Doppeltippen auf Speichern legte doppelt an; die Vorwarnung konnte offene Eingaben überschreiben; Kalender lief bei 320 px über.
Ergänzt: „Heute nochmal so gegessen“, Mahlzeit nach Uhrzeit, alle Erinnerungen aufklappbar, Rückblick antippbar, „Zurück zu heute“, Links ohne https://.
Offen: Test am iPhone; Richtwerte beim Essen noch nicht gegen die Quellen geprüft.
