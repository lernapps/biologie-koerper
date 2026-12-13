---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

Explainer „Mein Körper: Bewegung, Ernährung und Verdauung“ (Biologie, Klasse 5-6, nur Deutsch, du-Anrede). Strang `biologie/mensch` der Lernlandkarte. Gebaut in Welle 1 (Stufe 5-6); höhere Stufen kommen später als Inkrement.

## Curriculum

- Deutschland, Sekundarstufe I, Klasse 5-6. Fachlich: Lernlandkarte Biologie (`https://lernapps.net/apps/map/biologie.json`), KMK-Bildungsstandards Biologie 2024 (gelten für Klasse 10; Orientierung für Begriffe), NRW-Kernlehrplan Realschule Biologie 2011 (Heft 3309, S. 23-24: Kernbegriffe 5/6). Andere Länderpläne: nicht geprüft.
- Die Karte gibt die Reihenfolge; eine Wiederholungsseite ist nicht nötig, weil keine Kompetenz etwas von außerhalb dieses Explainers braucht.
- Abgrenzung: nicht hier Atmung, Blut, Herz, Kreislauf (#411), Zellatmung und Enzyme (#405), Sinne, Nerven, Hormone (#412).

## Competencies

Jede Seite übt genau eine Kompetenz (`competencies:` im Kopf der Seite). Ids und „Ich kann“-Sätze stammen aus der Karte und werden nicht umformuliert.

1. Kapitel `bewegung` (Knochen, Gelenke und Muskeln)
   - `skelett` · Seite `bewegung/skelett`: Ich kann wichtige Teile des Skeletts wie Schädel, Wirbelsäule und Gliedmaßen benennen und ihre Aufgaben für Stütze, Schutz und Bewegung erklären.
   - `gelenke` · `bewegung/gelenke`: Ich kann den Bau eines Gelenks beschreiben und Kugelgelenk und Scharniergelenk am eigenen Körper zeigen.
   - `gegenspielerprinzip` · `bewegung/gegenspielerprinzip`: Ich kann erklären, wie Muskeln als Gegenspieler zusammen mit Sehnen und Gelenken eine Bewegung ermöglichen.
2. Kapitel `essen-und-verdauung` (Was im Essen steckt und wohin es geht)
   - `naehrstoffe` · `essen-und-verdauung/naehrstoffe`: Ich kann Kohlenhydrate, Fette, Eiweiße, Vitamine, Mineralstoffe und Ballaststoffe unterscheiden und ihre Aufgaben im Körper nennen.
   - `naehrstoffnachweise` · `essen-und-verdauung/naehrstoffnachweise`: Ich kann Stärke mit Iodlösung und Fett mit der Fettfleckprobe in Lebensmitteln nachweisen und das Ergebnis festhalten.
   - `verdauungsorgane` · `essen-und-verdauung/verdauungsorgane`: Ich kann den Weg der Nahrung durch die Verdauungsorgane beschreiben und erklären, was in jedem Organ geschieht.
3. Kapitel `energie-und-ernaehrung` (Energiebedarf und ausgewogene Ernährung)
   - `energiebedarf` · `energie-und-ernaehrung/energiebedarf`: Ich kann an Beispielen erklären, wofür der Körper Energie braucht, etwa für Bewegung, Wachstum und Körperwärme, und warum der Bedarf bei Anstrengung steigt.
   - `ausgewogene-ernaehrung` · `energie-und-ernaehrung/ausgewogene-ernaehrung`: Ich kann eine ausgewogene Mahlzeit zusammenstellen und begründen, warum sie gesund ist.

Übungen je Seite (id, Art; `★` = verlangt mehr als Wiedergabe):
- `skelett`: teile-benennen (matching, Bild), bau-grund ★ (matching), kopf-sturz ★ (single-choice), was-schuetzt-was ★ (matching, Fälle), bruch-heilt ★ (single-choice), knochen-dick ★ (single-choice, neuer Fall), knochen-baby ★ (single-choice)
- `gelenke`: gelenkteile-benennen (matching, Bild), gelenkteile-aufgaben (matching), band-sehne (matching), schulter-ellbogen ★ (single-choice), scharniergelenke ★ (multiple-choice), gelenk-trocken ★ (single-choice), lampe-gelenk ★ (single-choice, neuer Fall)
- `gegenspielerprinzip`: armmodell ★ (Komponente ArmModell), klettern ★, beuger-drueckt ★ (single-choice), knie-gegenspieler ★ (single-choice, neuer Fall), teile-zuordnen (matching), beugen-schritte (ordering, ordering+)
- `naehrstoffe`: aufgaben-zuordnen (matching), packungen-deuten ★ (matching mit Tabelle), fett-kj ★ (generated), rucksack-bergtour ★ (single-choice, neuer Fall), vitamine-tablette ★, ballaststoffe-urteil ★ (single-choice)
- `naehrstoffnachweise`: nachweislabor ★ (Komponente NachweisLabor), schritte-ordnen (ordering), kontrolle-wasser ★, ergebnis-deuten ★, fehlschluss ★ (single-choice)
- `verdauungsorgane`: organe-benennen (matching, Bild), teilchenreise ★ (Komponente TeilchenReise), weg-ordnen (ordering, ordering+), magen-fall ★, duenndarm-kurz ★, katze-kuh ★ (single-choice, neuer Fall)
- `energiebedarf`: mia-muede ★, schlaf-energie ★, zwei-kinder ★, zittern-kalt ★ (single-choice, neuer Fall), riegel-vergleich ★ (number), kcal-in-kj ★ (generated)
- `ausgewogene-ernaehrung`: tagesteller ★ (Komponente Tagesteller), nur-nudeln ★ (single-choice), calcium-kiosk ★ (single-choice, neuer Fall), fakt-oder-wertung ★ (multiple-choice), warum-ausgewogen ★ (single-choice), kiosk-urteil ★ (open-task)
Struktur und Funktion (Nachtrag 7): Jede Seite erklärt zu jedem Teil Bau, Aufgabe und Grund („weil …, darum …“) im Text vor den Übungen; die Tabelle dazu steht in `.vibe/research/struktur-funktion.md`. Je Seite gibt es mindestens eine Übung an einem neuen Fall (Kennzeichnung „neuer Fall“). Einstiege verraten keinen Zusammenhang vorab. Neue Seiten brauchen dieselbe Tabelle.
Selbsteinschätzung: je Kapitel in `chapter.yaml`, drei Übungen je Seite (Komponenten über ihre `id`).

## Content structure

- Seitenabschnitte mit festen ids: `ziel` (Was kannst du danach? Anschluss an die vorige Seite), `einstieg` (etwas sehen, ertasten oder ausprobieren), `erklaerung`, optional `versuch` (Anleitung zum Mitmachen mit Sicherheitshinweis), `merke` (Box: häufige Fehlvorstellung), `uebung` (mindestens vier Übungen, vom Wiedererkennen zum Anwenden). Titel der Abschnitte sagen, was der Abschnitt auf dieser Seite tut.
- Eine Seite: höchstens 350 Wörter Lesetext, höchstens vier Textblöcke in Folge, in den ersten vier Blöcken etwas zum Ansehen oder Tun.
- Kapitelende: ein Rückblick (`rueckblick`) „Das kannst du jetzt“ auf der letzten Seite des Kapitels; Selbsteinschätzung je Kapitel in der Commit-Phase.
- Geschichte: Sporttag der Klasse 6b. Figuren: Jona, Selin, Mia und Frau Berg (Lehrerin), gezeichnet im Stil von `story-characters.svg` (Kopf, runder Körper, kein Hals), auf der ersten Seite vorgestellt; Aussehen einmal festgelegt (siehe Figures). Kapitel 1: Wie bewegen wir uns beim Sporttag? Kapitel 2: Jona isst sein Pausenbrot, ein Nährstoff-Teilchen reist durch den Körper. Kapitel 3: der Pausenkiosk beim Sporttag. Personen sind erfunden; keine Fotos von Menschen.
- Das Nährstoff-Teilchen (kleine Figur aus dem Pausenbrot) tritt ab Kapitel 2 auf und kehrt in Kapitel 3 als Maß für den Bedarf zurück.
- Kapitel 3 (Auflage): keine Übung rechnet oder bewertet den eigenen Bedarf, das eigene Essen oder Gewicht; kein Körpergewicht, kein BMI, keine Wörter „Diät“, „dick“, „dünn“; kein Essen ist „verboten“ oder „schlecht“; Tagesteller und Pausenkiosk laufen über die Figuren und erfundene Tage; Richtwerte als Spanne für „Kinder in deinem Alter“, mit dem Hinweis, dass der Bedarf von Mensch zu Mensch verschieden ist.
- Körper und Sexualität: Der Körperumriss ist neutral und schematisch; keine Fotos von Menschen oder Körperteilen; keine Übung fragt nach dem eigenen Körper (Ertasten ist eine Anleitung für Klasse oder zu Hause, nie eine Übung mit Eingabe über den eigenen Körper).
- `scope` steht in `src/app.yaml` und auf jeder Seite (die App hat eine `open-task`).

## Terminology

- Wie KMK 2024 und Lernlandkarte: Zelle, Gewebe, Organ, Organsystem, Organismus; Angepasstheit; Zellatmung (mit f). In Klasse 5-6 hier: Skelett, Gelenk (Gelenkkopf, Gelenkpfanne, Gelenkknorpel, Gelenkschmiere, Gelenkkapsel), Kugelgelenk, Scharniergelenk, Beuger, Strecker, Gegenspieler, Sehne, Nährstoffe (Kohlenhydrate, Fette, Eiweiße, Vitamine, Mineralstoffe, Ballaststoffe, Wasser), Nachweis, Verdauungsorgane (Mund, Speiseröhre, Magen, Dünndarm, Dickdarm), Darmzotte, Energie. Nicht benutzt: „Kippgelenk“ (nicht belegt); Enzymnamen (gehören zu #405); „Anpassung“ für ein Merkmal.
- Experiment-Wörter in allen Biologie-Explainern gleich: **Vermutung, Variable, Kontrolle, Ergebnis**.
- Fachwörter werden beim ersten Vorkommen auf jeder Seite kurz erklärt und als `definition` ins Glossar aufgenommen.
- Einheiten mit Leerzeichen und SI-Zeichen (0,1 mm, 37 °C), Dezimalkomma. Energie in kJ und kcal beide (1 kcal = 4,184 kJ); Wortgleichungen ohne Formeln mit Pfeil.
- Zahlen: etwa 206 Knochen (Erwachsene, die Zahl schwankt); Dünndarm 3 bis 5 m, länger als der Dickdarm (etwa 1,5 m), aber dünner; Verweildauer nur als Spanne („ein bis zwei Tage“ für den ganzen Weg); Oberfläche des Dünndarms ohne harte Zahl.
- Anrede „du“; einfache Sprache (ISO 24495), kurze Sätze.

## Exercise patterns

- **Anspruch (Regel des Menschen, Nachtrag 4):** Keine Übung, die ein Kind ohne die Seite lösen kann (Alltagswissen, Titel, Ausschluss absurder Optionen). Mindestens die Hälfte je Seite verlangt Anwenden, Erklären oder Deuten (neuer Fall, Beobachtung deuten, Vorhersage begründen, Fehler finden, vergleichen). Falsche Antworten sind Fehlvorstellungen, die Kinder wirklich haben. Die richtige Antwort steht nicht immer an erster Stelle (Reihenfolge in der YAML durchmischen). Im Fall steht nicht schon die Lösung im Aufgabentext. Fälle verwenden erfundene Figuren; kein Kind wird mit seinem eigenen Essen oder Körper bewertet.

Jede Übung steht auch in der Selbsteinschätzung und auf der Tutor-Seite: verständlich ohne „oben“, ohne „drück Prüfen“, ohne Antwort vor der ersten Eingabe. Ein Bild, das zur Übung gehört, kommt als `material`. Jede falsche Antwort hat ein eigenes `info` mit dem Grund; typische Fehlvorstellungen gehören hinein.

- **Teile benennen**: `labelled-figure` (Legende bei der Erklärung) und `matching` mit `pairsFrom: material` (`legend: false`) in der Übung.
- **Teil ↔ Aufgabe**: `matching` mit `distractors`; die Verwechslung steht im `info`.
- **Fehlvorstellung prüfen**: `true-false`, Grund in `explanation`; die Aussagen sind die typischen Irrtümer („Knochen sind tot und starr“, „Muskeln können drücken“, „Vitamine liefern Energie“, „Iod färbt alles blau“, „Nahrung verschwindet im Magen“, „Nährstoffe gehen im Magen ins Blut“, „Wer nichts tut, braucht keine Energie“).
- **Reihenfolge**: `ordering` (Weg der Nahrung, Schritte der Beugung). „ordering+“: bei `verdauungsorgane` und `gegenspielerprinzip` nach dem Ausbau von `ordering` im Template (Bilder, Ziehen und Tastatur, gleichwertige Schritte); bis dahin das heutige `ordering`.
- **Sortieren**: `multiple-choice` und `matching` (Lebensmittel ↔ Hauptnährstoff) aus `src/data/lebensmittel.yaml`.
- **Rechnen**: `number` und `generated` (kJ ↔ kcal, Energie je Gramm × Menge); Fehler: Faktor vertauscht, kcal für kJ.
- **Experiment planen**: Vermutung → Variable → Kontrolle → Ergebnis (`ordering`, `single-choice`, Komponente `NachweisLabor`).
- **Urteilen am Fall**: `open-task` Pausenkiosk mit Punkten „Fakt oder Wertung“ und „dafür oder dagegen“. Die Fakten kommen aus dem Modell der Seite; geprüft werden die Gründe, nicht eine „richtige“ Antwort.
- **Komponenten** (je ≤ 20 kB gzip, importieren nur `vue` und die Runtime, Herkunft im Dateikopf, statische Form, Test): `Koerperumriss` (Ebenen ein-/ausblenden), `ArmModell` (Beuger und Strecker), `NachweisLabor`, `TeilchenReise`, `Tagesteller`.
- **Versuche zum Mitmachen** als Anleitung mit Sicherheitshinweis (Box `note`): Ertasten (Klasse oder zu Hause), Arm-Modell aus Pappe und Gummibändern, Fettfleckprobe und Glucose-Teststreifen (auch zu Hause), Iod-Kaliumiodid-Stärkenachweis nur mit Lehrkraft und Schutzbrille (RiSU, GESTIS, Entsorgung nach Anweisung). Kein Versuch mit Tieren oder Tierteilen zu Hause. Die Prüfung macht trotzdem eine Übung.
- Datendateien in `src/data/`: `lebensmittel.yaml` (für die Nachweise: id, Name, enthält Stärke, Fett oder Zucker), `organe.yaml` (Verdauungsorgane in der Reihenfolge des Weges mit Teilchengröße und dem, was dort geschieht), `teller.yaml` (Lebensmittel für den Tagesteller mit Gruppe und vegetarisch; erfundene Portionen, ohne Energieangabe). `nachweise.yaml` und `energiebedarf.yaml` wurden nicht gebraucht: die Richtwerte (1700 bis 2400 kcal für Kinder von 10 bis 12 Jahren, DGE 2015) stehen als Spanne im Text.

## Figures

- **Körperumriss** (vom Menschen freigegeben am 2026-12-08; Form, viewBox, Farben und ids nicht ohne Rücksprache ändern; geteilt mit #403 und #411 bis #414): eigene Zeichnung, neutrale Silhouette von vorn, geschlechtsneutral, ohne Geschlechtsorgane und Gesicht, Arme leicht abgespreizt, Strichzeichnung mit weicher Füllung; viewBox 0 0 400 900; Ebenen Skelett, Muskeln, Verdauung (Linie/Füllung `#5a4a3a`/`#e8dcc8`, `#9b2d2d`/`#e8a5a0`, `#a04f00`/`#f5c26b`; zusätzlich Muster, nicht nur Farbe) und leere Platzhalter für Atmung, Kreislauf, Nerven. Dateien `src/images/koerper-*.svg`; im Bundle als Daten der Komponente `Koerperumriss` (`KoerperumrissZeichnung.ts`, erzeugt aus `koerper-gesamt.svg`). Er dient als Übersicht „wo liegt was“. Die Teile, die man benennen soll, kommen aus vorhandenen freien Zeichnungen (Nachtrag 3).
- **Skelett zum Benennen**: `Human skeleton front en.svg` von LadyofHats (Mariana Ruiz Villarreal), gemeinfrei; Beschriftung und Hintergrund entfernt, Zahlen gerundet, auf eine Fläche von 640 × 842 gesetzt (`src/images/skelett-vorne.svg`). **Verdauung zum Benennen**: `Digestive system without labels.svg` von Mariana Ruiz Villarreal und Jmarchn, gemeinfrei, ebenso auf breitere Fläche gesetzt (`verdauung-vorne.svg`). Marker-Koordinaten stehen in den Seiten (`labelled-figure`); Erklärung und Übung nehmen dieselben Marker-Nummern.
- **Eigene Zeichnungen (Fable-Agent, CC BY-SA 4.0, Urheber Oliver Jägle)**, weil es keine freie Vorlage gibt: Gelenk im Schnitt (`gelenk-bau.svg`; die freie Vorlage `Joint ca.svg` ließ sich wegen Wikimedia-Drosselung nicht holen), Kugel- und Scharnier-Modell mit Bewegungspfeilen, die Figuren und Szenen der Klasse 6b, das Arm-Modell als Komponente. Kein Text im SVG, unten rechts frei für das Lizenz-Abzeichen.
- **Figuren der Klasse 6b** (Stil von `story-characters.svg`: Kopf, runder Körper, kein Hals): Jona (kurze dunkelblonde Haare, grünes Shirt), Selin (schwarzer Zopf, oranges Shirt), Mia (rote Locken, Stirnband, gelbes Shirt), alle elf Jahre; Frau Berg (Lehrerin, graue Haare, Brille, dunkelblaue Jacke, Trillerpfeife, 1,15-mal so groß); das Nährstoff-Teilchen (goldbraunes Brotstück mit Gesicht). Szenen: `klasse-6b-sporttag.svg` (Seite Skelett), `klasse-6b-pausenbrot.svg` (Nährstoffe), `klasse-6b-kiosk.svg` (Ausgewogen essen); `klasse-6b-figuren.svg` ist das Blatt mit den Figuren zum Wiederverwenden.
- Körper-Bilder in `labelled-figure` brauchen breite Flächen, damit sie bei 1280 px nicht über 1000 px hoch sind und bei 360 px die Marker nicht überlappen: Körper mittig, Rand links und rechts frei (Marker-x neu berechnen: `x_neu = (Versatz + Breite_alt · x) / Breite_neu`).
- Fremde Fotos und Zeichnungen: nur gemeinfrei, CC0, CC BY, CC BY-SA; jede Datei mit Quelle, Urheber, Lizenz, Link und Bearbeitung im Feld `source` (Seite „Medienübersicht“); Alternativtext sagt, was man sehen soll. Keine Fotos von Menschen. Nicht verwenden: DGE-Ernährungskreis und Ernährungspyramiden fremder Herkunft (Rechte nur unverändert mit Antrag), menschliche Knochenpräparate, Röntgenbilder, Bilder mit erkennbarer Marke, historische Skelettbilder mit unheimlicher Stimmung (der Vesalius-Holzschnitt wurde nach der Lernenden-Prüfung entfernt).
- **3D-Modelle** (Entscheidung des Menschen, Nachtrag 5; Quelle BodyParts3D, DBCLS, Lizenz CC BY 4.0 laut Download-Seite, geprüft 2026-12-08): `src/models/skelett.glb` (nur Knochen, 15 Teile, Hand- und Fußknochen je zu einem Teil, ohne Weichteile; Seite `skelett`), `schulter.glb` (rechtes Schlüsselbein, Schulterblatt, Oberarmknochen) und `ellbogen.glb` (Oberarmknochen, Elle, Speiche rechts, an Schnittflächen gekürzt und geschlossen) auf der Seite `gelenke`; je eine `<name>.yaml` mit Titel, Quelle, Urheber „DBCLS, BodyParts3D“ und Lizenz `CC-BY-4.0`. Knoten heißen `Schaedel`, `Schluesselbein`, `Brustkorb`, `Oberarmknochen`, `Wirbelsaeule`, `Becken`, `Oberschenkelknochen`, `Schienbein`, `Schulterblatt`, `Elle`, `Speiche`; jeder Marker nennt genau einen `node`. Poster: `skelett-vorne.svg` (gemeinfrei) und `modell-schulter.png`, `modell-ellbogen.png` (aus den Modellen gerechnet). Die Marker stehen im Poster; der Betrachter setzt sie auf den Punkt des Teils, der der Marker-Position im ersten Blick am nächsten liegt. Nachbauen: BodyParts3D `partof_BP3D_4.0_obj_99.zip`, FMA-Konzepte über `partof_element_parts.txt` den FJ-Dateien zuordnen, je Knoten zusammenfügen und vereinfachen, Achsen drehen (x, z, −y, mal 0,001), einfarbig, GLB; Grenzen: 3 MB, 150 000 Dreiecke. Die Übung `teile-benennen` bleibt beim Bild ohne Modell. Auch Gelenkknorpel gibt es im Datensatz nicht sauber, deshalb nur die Knochen.
- Urheber stehen im Feld `author` jeder Abbildung (eigene Zeichnungen: Oliver Jägle; LadyofHats: Mariana Ruiz Villarreal; 3D-Poster und Modelle: DBCLS, BodyParts3D); `licence` ist nur die SPDX-Kennung (`CC-BY-SA-4.0`, `gemeinfrei`). Tooling 0.26.1, app-templates 0.41.1: 3D-Betrachter setzt Marker selbst auf das Teil, Höhe höchstens 70 % des Bildschirms.
- Marker-Bilder: `labelled-figure` mit Legende bei der Erklärung, `legend: false` in der Übung (`matching`, `pairsFrom: material`).

## Sources

- Klexikon (klexikon.zum.de, CC BY-SA 4.0): Skelett, Gelenk, Muskel, Verdauung, Ernährung; eigene Sätze, Fakten übernommen. Längen von Dünn- und Dickdarm und die Dauer: Wikipedia (nur Fakten), Fachprüfung ungeprüft.
- Barmer, gesundheit.gv.at, apotheken.de (Skelett, Gelenke, Blutbildung); Wikipedia nur für Fakten.
- DGE (FAQ Energie 2015, Richtwerte Energie 10-12 Jahre, 10 Regeln), FKE optimiX (Ernährungs Umschau 3/2008, 9/2025), WHO 2015 (freie Zucker unter 10 % der Energie), Schweizer Nährwertdatenbank V 7.1.
- Ungeprüft: Länderlehrpläne außer NRW, Zahlen zu Rippen und Schädel, Energie einzelner Aktivitäten, Fettfleck- und Glucose-Anleitungen aus Schulquellen, Iod-Sicherheit nur aus Suchtreffern (RiSU, GESTIS beim Bau öffnen).
- Recherchenotizen: `.vibe/research/fakten.md`, Bilderliste: `.vibe/research/bilderliste.md`. Persönliches Material der Lehrkraft gibt es nicht.

## Adding a chapter or round

1. Kompetenzen des neuen Kapitels aus der Karte nehmen (id und „Ich kann“-Satz unverändert); prüfen, ob die Voraussetzungen im Explainer stehen, sonst `recap`.
2. Ordner `src/<kapitel-id>/` mit `chapter.yaml` (`title`, `summary`, `pages`), eine Datei je Seite mit `competencies`; Kapitel in `chapters` von `src/app.yaml` eintragen; `scope` auf jede Seite.
3. Seiten nach der Struktur oben (`ziel`, `einstieg`, `erklaerung`, `merke`, `uebung`), Übungen nach den Mustern, Daten nach `src/data/`.
4. Bilder prüfen (Lizenz auf der Dateiseite), nach `src/images/` mit Nachweis, Alternativtext; Zeichnungen an einen Fable-Agenten mit vollständigem Auftrag.
5. Körperumriss weiterverwenden (neue Ebene in derselben viewBox), Figuren der 6b beibehalten.
6. 1 bis 3 ihrer Übungen in `selfAssessment` des Kapitels aufnehmen, wie Skill `lernapps-explainer-self-assessment` sagt (Komponenten mit `id`, damit sie ansprechbar sind).
7. `npx vp check --fix`, `npx --no -- lernapps check`, eigene Eigenschaftsprüfung der Übungen, Seiten bei 360 und 1280 px ansehen, committen.

## Rules learned from mistakes

- Eine Seite beginnt mit dem Bild und dem Ertasten **nach** dem Ansehen: Wer Namen ertasten soll, hat sie vorher im Bild gesehen. (Lernenden-Prüfung der Seite `skelett`.)
- Ein Schalter oder eine Komponente bekommt vor dem Bild einen Satz, was das Bild zeigt (hier: Umriss eines Menschen von vorn), und danach einen Satz, was man sehen soll.
- Marker-Nummern sind in Erklärung und Übung **dieselben** für dasselbe Bild; Übungen nehmen eine Auswahl der Nummern, nie neue.
- Eine Übung wiederholt keinen Satz aus Tabelle oder Merke-Kasten wörtlich: sie wendet an (umgekehrte Frage, Fall, andere Zahl). Der Merke-Kasten nennt nicht die Antwort einer Übung.
- Kein Trick in falschen Optionen („auch ohne …“); falsche Optionen sind echte, glaubhafte Irrtümer.
- Jede Seite beantwortet am Ende die Frage, mit der sie begann, und nennt den nächsten Schritt.
- Rückmeldung zu Zahlen: typische falsche Zahlen (Zahl der Muskeln, der Wirbel, der Neugeborenen) mit eigener Nachricht; keine Rückmeldung, die eine nicht gelesene Tatsache einführt.
- Wörter wie „Kapitel“ und „Organsystem“ sprechen Lernende nicht an: „diese App“, „später“, „Teile des Körpers“.
- Die Seiten schließen aneinander an: Das Ende einer Seite nennt den nächsten Schritt, der Anfang der nächsten nimmt ihn auf. Wiederkehrende Figuren (das Nährstoff-Teilchen) werden einmal erklärt und danach wiederverwendet.
- Fachwörter werden vor der Übung erklärt, die sie braucht (Stärke, Calcium, Variable, Kontrolle, Organ, Energie), und kommen in der Rückmeldung nicht neu vor.
- Kein Kind der Geschichte erlebt mehrere Unfälle oder wird mit Essen oder Körper bloßgestellt; Fälle über Ernährung gehen über Teller und erfundene Tage, nicht über das Essverhalten einer Figur.
- Zahlenaufgaben nennen die Toleranz und die Rechenregel (1 kcal = 4,2 kJ) im Text; die Rückmeldung nennt den typischen Fehler (falsche Richtung, nicht umgerechnet).
- Mit `lernapps screenshots` und Playwright bei 360 und 1280 px prüfen; auf 360 px stehen alle Abschnitte untereinander, auf 1280 px sind sie mit „Weiter“ getrennt.
