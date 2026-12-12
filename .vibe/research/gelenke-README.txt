Schemabilder "Gelenke" (Biologie Klasse 5-6)
Eigene Werke, als SVG selbst gezeichnet. Lizenz CC BY-SA 4.0, Urheber Oliver Jägle.
Kein Text, keine Schrift, keine Ziffern, kein Skript, keine externen Verweise. Hintergrund transparent.
Jede Datei: role="img", <title> und <desc> auf Deutsch (aria-labelledby). Unten rechts mind. 35 Einheiten frei.

DATEIEN
1. gelenk-bau.svg         viewBox 0 0 600 500  Schnitt durch ein Kugelgelenk (Bau)
2. gelenk-kugel.svg       viewBox 0 0 400 400  Kugelgelenk als Bewegungsmodell, 4 Pfeile
3. gelenk-scharnier.svg   viewBox 0 0 400 400  Scharniergelenk als Modell, 1 Doppelpfeil
4. gelenk-arm-modell.svg  viewBox 0 0 600 400  Ellbogen von der Seite (Skizze, ohne Muskeln)
preview/    PNG-Vorschau je Datei bei 360 und 1280 px Breite (weißer Grund)
_werkzeug/  gen.js (erzeugt die SVG aus den Maßen), shot.js (Vorschau mit Playwright). Nicht Teil der App.

IDS
gelenk-bau.svg: gelenkschmiere, gelenkkapsel, gelenkpfanne, knorpel-pfanne, gelenkkopf, knorpel-kopf,
  baender (darin band-oben, band-unten). In <defs>: gb-muster-knorpel, gb-muster-schmiere,
  gb-maske-innen, gb-maske-doppel. Titel/Beschreibung: gb-titel, gb-beschr.
gelenk-kugel.svg: pfanne, kugel, pfeil-links, pfeil-rechts, pfeil-vorn, pfeil-hinten; gk-titel, gk-beschr.
gelenk-scharnier.svg: knochen-beweglich, knochen-fest, bolzen, pfeil-auf-zu; gs-titel, gs-beschr.
gelenk-arm-modell.svg: oberarmknochen, elle, speiche, gelenk-ellbogen (Achspunkt); ga-titel, ga-beschr.
Die id-Präfixe gb-/gk-/gs-/ga- verhindern Kollisionen, wenn mehrere SVG inline auf einer Seite stehen.
Die Gruppen-ids (z. B. "pfanne") sind nur je Datei eindeutig.

FARBEN
Knochen         Füllung #e8dcc8, Linie #5a4a3a Stärke 3            Kontrast Linie/Fläche 6,3:1
Gelenkknorpel   Füllung #8fc1e3, Linie #1f5d8a Stärke 3, Muster: feine schräge Striche (#1f5d8a, 1,4)
Gelenkschmiere  Füllung #ffe9a8, Muster: Punkte #6b4a00            Kontrast Punkte/Fläche 6,7:1
Gelenkkapsel    doppelte Linie #8a4b2a, je Stärke 5; dazwischen #d9b99b mit Opazität 0,45
                Kontrast Linie zu Weiß 6,7:1, zur Schmiere 5,6:1
Bänder          Füllung #b07a4a, Rand #5a4a3a, Mittellinie gestrichelt (Faser)
Pfeile          #2b2b3a Stärke 4 (zu Knochen 10,3:1)
Bolzen          Füllung #c9ccd3, Linie #2b2b3a
Glanzlicht auf der Kugel (gelenk-kugel) #fbf8f1, nur Zierde.
Unter 4,5:1: Knorpel-Linie/-Striche #1f5d8a auf Knorpel-Füllung #8fc1e3 = 3,65:1 (beide Farben waren
vorgegeben). Die Knorpel-Außenlinie grenzt aber an Schmiere (5,8:1) und Knochen; nur das Strichmuster
innen liegt bei 3,65:1. Abhilfe, falls nötig: Muster-Strich auf #174a70 abdunkeln (eine Stelle in <defs>).

MARKER gelenk-bau.svg (x%, y% der Bildfläche 600 x 500)
Gelenkkopf                     41.7, 43.0
Gelenkpfanne (Knochen)         78.3, 50.0
Gelenkknorpel (am Kopf)        54.5, 53.8
Gelenkknorpel (an der Pfanne)  52.2, 64.8   (zweiter Punkt, wahlweise)
Gelenkschmiere im Gelenkspalt  60.0, 43.0   (Spalt ist nur 2,3 % breit; Marker klein halten)
Gelenkschmiere (breite Stelle) 24.8, 48.4   (Tasche links zwischen Kopf und Kapsel, wahlweise)
Gelenkkapsel                   43.7, 14.4   (oben) oder 19.2, 48.0 (links)
Band oben                      42.4, 7.7
Band unten                     16.1, 59.5
Mittelpunkt des Gelenkkopfs: 250/215. Radien: Knochen 85, Knorpel bis 103, Spalt bis 117,
Pfannen-Knorpel bis 135.

MARKER andere Bilder (falls gebraucht)
gelenk-kugel.svg:      Kugel 50, 62 · Pfanne 50, 82 · Knochenstab 50, 30
gelenk-scharnier.svg:  Bolzen/Achse 30, 71.3 · fester Knochen 60, 71.3 · beweglicher Knochen 42, 42 · Pfeil 72, 49
gelenk-arm-modell.svg: Oberarmknochen 31, 30 · Gelenk 41.7, 67 · Elle 75, 66 · Speiche 75, 54

VEREINFACHUNGEN
- gelenk-bau: kein bestimmtes Gelenk, sondern ein Schema (Art Schulter/Hüfte). Kopf als genauer Kreis,
  Knorpel überall gleich dick und viel dicker als echt, Gelenkspalt stark verbreitert. Die Gelenkhöhle
  ist ganz mit Schmiere gefüllt gezeichnet. Kapsel als eine Hülle mit Doppellinie (innere Gelenkhaut und
  äußere Faserschicht nicht getrennt benannt). Bänder liegen mit Abstand außen; echt sind sie oft mit der
  Kapsel verwachsen. Keine Muskeln, Sehnen, Gefäße, kein Knochenmark, keine Gelenklippe.
- gelenk-kugel: technisches Modell. Die zwei Pfeile um den Stab stehen für vor/zurück und Drehen.
- gelenk-scharnier: Modell mit Bolzen als Achse; echte Scharniergelenke haben keinen Bolzen, sondern
  Rolle und Rinne.
- gelenk-arm-modell: nur Umrisse. Elle greift als Haken um die Rolle des Oberarmknochens, Speiche liegt
  darüber; Knochen sind zu gerade und zu dünn, Proportionen frei.
