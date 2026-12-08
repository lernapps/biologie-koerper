KÖRPERUMRISS MIT ORGAN-EBENEN (Biologie Klasse 5-6)
====================================================

Lizenz: CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.de)
Urheber: Oliver Jägle
Eigene Zeichnung, von Hand als SVG-Pfade konstruiert; keine Fremdvorlage kopiert.
Der Lizenzhinweis steht absichtlich NICHT im Bild; unten rechts (x 355-400,
y 865-900) ist Platz für ein Lizenz-Abzeichen frei.

DATEIEN
-------
koerper-umriss.svg                 nur Umriss (Gruppe ebene-umriss)
koerper-skelett.svg                nur Skelett, transparent
koerper-muskeln.svg                nur Muskeln, transparent
koerper-verdauung.svg              nur Verdauungsorgane, transparent
koerper-skelett-mit-umriss.svg     Skelett auf Umriss
koerper-muskeln-mit-umriss.svg     Muskeln auf Umriss
koerper-verdauung-mit-umriss.svg   Verdauung auf Umriss
koerper-gesamt.svg                 alle Ebenen übereinander + leere Platzhalter
README.txt                         diese Datei
werkzeug/gen.js                    Erzeuger-Skript (node gen.js schreibt alle SVGs neu)
werkzeug/preview.js                Vorschau-Skript (Playwright), schreibt nach preview/
preview/                           PNG-Kontrollbilder (360/1280 px, weiß/dunkel,
                                   Übersichten "uebersicht-*", Ausschnitte "zoom-*")

Alle SVGs: viewBox="0 0 400 900", Hintergrund transparent, kein Text, kein Skript,
keine externen Verweise, keine Schriften. Größe: 4-58 kB (gesamt: 58 kB).
Jede Datei hat <title> und <desc> (deutsch) und role="img".

GRUPPEN-IDs
-----------
ebene-umriss, ebene-skelett, ebene-muskeln, ebene-verdauung
Platzhalter (leer, nur in koerper-gesamt.svg): ebene-atmung, ebene-kreislauf, ebene-nerven
Reihenfolge in koerper-gesamt.svg von unten nach oben:
umriss, skelett, muskeln, verdauung, atmung, kreislauf, nerven.
Schalten z. B. per CSS  #ebene-muskeln{display:none}  oder Attribut display="none".
In koerper-gesamt.svg sind alle Ebenen sichtbar; die Muskeln verdecken dann große
Teile des Skeletts. Für die Seiten also Ebenen gezielt ein-/ausblenden.
Achtung: Werden mehrere dieser SVGs INLINE in dieselbe HTML-Seite gesetzt, kommen
die Gruppen-IDs doppelt vor (die Muster-IDs nicht, siehe unten). Dann per Klasse
oder über das umgebende Element auswählen.

FARBEN UND MUSTER JE EBENE
--------------------------
Umriss     Linie #3b3b4f (Stärke 3), Füllung #eef1f7
Skelett    Linie #5a4a3a, Füllung #e8dcc8; "dahinter liegende" Teile (Schulterblatt,
           Rippenknorpel/Rippenbogen, 11./12. Rippe, Gelenkpfannen) heller: #f4eee2 / #fbf8f1
           Muster: durchgezogene Kontur, glatte Füllung, kein Muster
Muskeln    Linie #9b2d2d, Füllung #e8a5a0
           Muster: feine Faserlinien (Schraffur) in Faserrichtung
Verdauung  Linie #a04f00, Füllung #f5c26b; Gallenblase dunkel gefüllt (#a04f00)
           Muster: Punktmuster (Leber, Mundhöhle), gepunktete Mittellinie (Speiseröhre,
           Dünndarm), Querstriche (Dickdarm), gestrichelte Falten (Magen),
           gestrichelte Kontur (Bauchspeicheldrüse)

Muster-IDs (<pattern> in <defs>, Präfix je Datei, keine Konflikte):
koerper-muskeln.svg              mu-faser-laengs, mu-faser-arm, mu-faser-delta, mu-faser-brust, mu-faser-schraeg
koerper-muskeln-mit-umriss.svg   muu-faser-…
koerper-verdauung.svg            vd-punkte
koerper-verdauung-mit-umriss.svg vdu-punkte
koerper-gesamt.svg               ge-mu-faser-…, ge-vd-punkte
title/desc-IDs: um-, sk-, mu-, vd-, sku-, muu-, vdu-, ge- (jeweils …titel / …beschr)

Kontrast (WCAG-Verhältnis, gerechnet):
                 Linie auf Körperfläche #eef1f7   Linie auf eigener Füllung   Linie auf Weiß
Umriss           9,6                              9,6                         10,9
Skelett          7,5                              6,3                          8,5
Muskeln          6,6                              3,7                          7,5
Verdauung        5,1                              3,6                          5,8
Gegen die helle Körperfläche liegen alle Linien über 4,5:1. Auf der EIGENEN Füllung
erreichen Muskel- und Verdauungslinien nur ca. 3,6-3,7:1 (über 3:1 für Grafik, unter
4,5:1) - das folgt aus den vorgegebenen Farbpaaren. Auf dunklem Seitenhintergrund
(#1c1c24) heben sich die einzelnen Ebenen über ihre helle Füllung ab (8-12:1).

KOORDINATEN FÜR BESCHRIFTUNGEN
------------------------------
Prozent der viewBox (x% von 400, y% von 900), in Klammern die viewBox-Einheiten.
"rechts im Bild" = linke Körperseite der Figur. Spiegelpunkt: x% -> 100 - x%.

Schädel                          50,0 %   8,3 %   (200,  75)
Mund / Mundhöhle                 50,0 %  14,3 %   (200, 129)
Wirbelsäule Mitte (Lende)        50,0 %  42,2 %   (200, 380)
Brustkorb (Rippen)               58,8 %  27,8 %   (235, 250)
Brustbein                        50,0 %  27,2 %   (200, 245)
Schlüsselbein                    59,0 %  22,2 %   (236, 200)
Becken (Darmbeinschaufel)        60,0 %  46,1 %   (240, 415)
Schultergelenk rechts im Bild    68,2 %  23,9 %   (273, 215)
Ellbogengelenk                   78,9 %  39,4 %   (316, 355)
Hüftgelenk                       60,3 %  50,6 %   (241, 455)
Kniegelenk (Spalt)               60,0 %  71,6 %   (240, 644)
Kniescheibe                      60,0 %  70,8 %   (240, 637)
Oberarm / Bizeps                 74,8 %  34,2 %   (299, 308)
Oberarmknochen                   75,3 %  34,2 %   (301, 308)
Unterarm (Elle/Speiche, Muskeln) 83,5 %  45,9 %   (334, 413)
Oberschenkel (Knochen/Muskel)    59,5 %  61,1 %   (238, 550)
Schienbein / Wade                59,3 %  82,2 %   (237, 740)
Deltamuskel                      71,0 %  26,1 %   (284, 235)
Brustmuskel                      58,5 %  25,8 %   (234, 232)
Gerader Bauchmuskel              53,0 %  38,9 %   (212, 350)
Speiseröhre                      50,3 %  25,6 %   (201, 230)
Magen                            59,5 %  35,6 %   (238, 320)
Leber                            43,0 %  34,2 %   (172, 308)
Gallenblase                      45,8 %  36,7 %   (183, 330)
Bauchspeicheldrüse               59,5 %  39,4 %   (238, 355)
Dünndarm                         50,0 %  45,4 %   (200, 409)
Dickdarm aufsteigend             39,0 %  44,4 %   (156, 400)
Dickdarm quer                    50,0 %  41,6 %   (200, 374)
Dickdarm absteigend              61,3 %  44,4 %   (245, 400)
Enddarm                          50,0 %  51,6 %   (200, 464)

Hilfsmaße der Figur: Scheitel y 30, Kinn ca. y 153, Schulterhöhe y 195-208,
Achsel (262 | 246), Taille y 345, Schritt (200 | 486), Knie y 645, Sohle y 872.
Armachse: vom Schultergelenk (272 | 212) um 17° abgespreizt.
Freier Raum für spätere Ebenen: Brustraum x 150-250, y 200-285 (Lunge/Herz),
Kopf oberhalb y 120 (Gehirn).

VEREINFACHUNGEN
---------------
Umriss
- Kopf nur als Oval, kein Gesicht, keine Ohren, keine Haare; Fäustling-Hand mit
  abgesetztem Daumen; Füße als einfache Form ohne Zehen; keine Geschlechtsmerkmale.
- Handflächen zeigen nach vorn (Daumen außen), damit Elle und Speiche nebeneinander
  und nicht gekreuzt liegen.
Skelett
- Wirbelsäule: von VORN gerade gezeichnet. Die Doppel-S-Form sieht man nur von der
  Seite; eine seitliche Krümmung in der Frontansicht wäre fachlich falsch (Skoliose).
  Die Wirbel sind einfache Kästchen: 7 Hals-, 12 Brust-, 5 Lendenwirbel, nach unten
  breiter; Kreuzbein und Steißbein als ein Keil.
- Rippen: 12 Paare, aber nur die vorderen Bögen (Brustbein bis Seite); die hinteren
  Abschnitte zur Wirbelsäule fehlen. Rippen 1-7 am Brustbein, 8-10 am Rippenbogen,
  11 und 12 kurz und frei endend. Rippenknorpel nicht eigens abgesetzt.
- Schulterblatt nur als helle Fläche hinter den Rippen angedeutet.
- Schädel als eine Form mit Augenhöhlen, Nasenöffnung, Zahnreihe; Unterkiefer nur
  als Linie angedeutet.
- Hand: Handwurzel als ein Block, je Finger 2 statt 4 Knochen (Daumen 2 statt 3).
  Fuß: Fußwurzel als ein Block, je Zeh 1 Knochen.
- Gelenke: Schulter und Hüfte als Kugel in einem hellen Pfannen-Kreis; Ellbogen und
  Knie als Lücke zwischen den Knochenenden. Die Kniescheibe verdeckt die Kniespalte
  in der Mitte, links und rechts davon bleibt sie sichtbar.
- Becken als zwei glatte Schaufeln mit je einem Hüftloch, ohne Schambeinfuge-Detail.
Muskeln
- Nur große Muskeln, jeder als eine Fläche: Kopfwender und Kapuzenmuskel (Ansatz),
  Deltamuskel, Brustmuskel, Bizeps, Trizeps, Unterarm-Beuger und -Strecker,
  gerader und schräger Bauchmuskel, Oberschenkel-Streckmuskel (mit zwei Teilungslinien),
  Wadenmuskel. Keine Sehnen, keine Hand-, Fuß-, Gesichts- und Hüftmuskeln.
- Trizeps liegt hinten; von vorn ist nur ein schmaler Streifen außen am Oberarm zu sehen.
- Wadenmuskel liegt hinten; hier als Fläche über die ganze Unterschenkelbreite
  gezeichnet (eigentlich sieht man von vorn vor allem den Schienbeinmuskel).
- Schräger Bauchmuskel ist zusätzlich eingezeichnet (nicht in der Kapitel-Liste),
  damit der Rumpf nicht leer wirkt.
Verdauung
- Mundhöhle nur als Oval; Rachen, Zähne, Zunge, Speicheldrüsen fehlen.
- Speiseröhre als gerader Schlauch; Zwerchfell nicht gezeichnet.
- Dünndarm: wenige, ordentliche Schlingen statt mehrerer Meter Knäuel; der
  Zwölffingerdarm verschwindet hinter dem queren Dickdarm.
- Dickdarm als gleichmäßiger Rahmen mit Querstrichen; Blinddarm mit Wurmfortsatz
  unten links im Bild.
- Leber etwas kleiner als in Wirklichkeit, damit Magen und Leber nicht überlappen.
- Bauchspeicheldrüse und Gallenblase klein und schematisch.
Allgemein
- Die Figur ist streng spiegelsymmetrisch (rechte Bildhälfte gespiegelt), außer der
  Verdauungsebene.
