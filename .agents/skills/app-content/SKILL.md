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

(Exercise-Ids je Seite werden beim Bauen der Seite hier ergänzt.)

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
- Datendateien in `src/data/`: `lebensmittel.yaml` (Name, Gruppe, Hauptnährstoff, Energie je 100 g; Quelle Schweizer Nährwertdatenbank V 7.1), `nachweise.yaml`, `organe.yaml`, `energiebedarf.yaml` (DGE-Richtwerte als Spanne).

## Figures

- **Körperumriss** (vom Menschen freigegeben am 2026-12-08; Form, viewBox, Farben und ids nicht ohne Rücksprache ändern; geteilt mit #403 und #411 bis #414): neutrale Silhouette von vorn, geschlechtsneutral, ohne Geschlechtsorgane und Gesicht, Arme leicht abgespreizt, Strichzeichnung mit weicher Füllung; viewBox 0 0 400 900; Organsysteme als Ebenen mit eigener Farbe und zusätzlich eigenem Muster (nicht nur Farbe). Dateien in `src/images/` (`koerper-*.svg`); Pfade inline in der Komponente `Koerperumriss`. Details (Farben, Ebenen-ids) stehen nach der Zeichnung in `src/images/README` des Umrisses und hier.
- **Körper-Bilder in `labelled-figure` und Übungen** nehmen die breiteren Fassungen `koerper-<ebene>-quer.svg` (viewBox 0 0 600 900, der Körper unverändert in der Mitte, nur größerer Rand; erzeugt aus `koerper-<ebene>-mit-umriss.svg`), damit das Bild bei 1280 px nicht über 1000 px hoch wird und bei 360 px die Marker nicht überlappen. Marker-x aus dem Umriss (x in Prozent von 400): `x_neu = (100 + 4 · x) / 6`, y bleibt. In Erklärung und Übung dieselbe Datei und dieselben Marker-Nummern.
- Zeichnungen: eigene Werke, CC BY-SA 4.0, Urheber Oliver Jägle; gezeichnet von einem Fable-Agenten; kein Text im SVG, Beschriftung über `labelled-figure` mit Legende oder Props; unten rechts etwa 35 Einheiten frei für das Lizenz-Abzeichen.
- Fotos und Zeichnungen anderer: nur gemeinfrei, CC0, CC BY, CC BY-SA; jede Datei in `src/images/` mit Quelle, Urheber, Lizenz, Link und Bearbeitung (Seite „Medienübersicht“); Alternativtext sagt, was man sehen soll; Fotos mindestens 1200 px breit, unter etwa 300 kB als WebP oder JPEG; keine Fotos von Menschen.
- Nicht verwenden: DGE-Ernährungskreis und Ernährungspyramiden fremder Herkunft (Rechte nur unverändert mit Antrag); menschliche Knochenpräparate; Röntgenbilder; Bilder mit erkennbarer Marke.
- Figuren der Klasse 6b: Stil von `story-characters.svg` aus dem Skill `lernapps-exercise-patterns` (Kopf, runder Körper, kein Hals); Namen, Aussehen und Platz je Szene werden hier eingetragen, sobald sie gezeichnet sind.

## Sources

- Klexikon (klexikon.zum.de, CC BY-SA 4.0): Skelett, Gelenk, Muskel, Verdauung, Ernährung; eigene Sätze, Fakten übernommen.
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
- Mit `lernapps screenshots` und Playwright bei 360 und 1280 px prüfen; auf 360 px stehen alle Abschnitte untereinander, auf 1280 px sind sie mit „Weiter“ getrennt.
