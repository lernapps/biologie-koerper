---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks. Never change a key or a value by hand.
# Archetype, null until chosen in Explore. Allowed values: explainer, interactive, quiz.
archetype: explainer
# Current phase. Allowed values: explore, plan, code, commit.
phase: commit
# prePushFailures: failed pre-push runs, written by the hook.
prePushFailures: 5
# failedChecks: failed rules and runs, written by lernapps check and the hooks.
failedChecks: { accessible: 2, app-content-guide: 2, checks-pass: 3 }
---

# Plan: biologie-koerper, first version

<!--
For you, the assistant. The process is in AGENTS.md; this plan holds the method.
- `npx --no -- lernapps plan next` prints the task to do now, `plan done` ticks it and prints the next one.
- You write only below Goal, Key decisions, Notes, Answers, Entry draft, Content method and Retrospective, in the
  creator's language. Delete the comment of a section once the section is filled.
- Work on the branch `work`, locally: push nothing before Commit.
-->

*Started 2026-12-08. Explore, Plan, Code, Commit.*

## Goal

<!-- 1–2 sentences: what learners do, what they learn. -->

## Key decisions

- Archetyp `explainer`: Seiten erklären mit Bildern, dazwischen Übungen; `quiz` hätte keine Erklärung, `interactive` ist für ein eigenes Spielmodell. Interaktive Teile (Arm-Modell, Nachweise, Reise des Nährstoff-Teilchens) sind Vue-Komponenten im Explainer. (Vorgabe des Issues #410.)
- Strang `biologie/mensch`, nur Welle 1 (Stufe 5-6), Branch `work`. Nie Push auf `main`.
- Nur Deutsch, keine Sprachausgabe (Regeln 2).
- Zeichnungen: Vorhandenes vor Neuem (Nachtrag 3 der Regeln). Skelett: `Human skeleton front en.svg` (LadyofHats, gemeinfrei, Beschriftung entfernt) statt eigener Zeichnung. Verdauung: `Digestive system without labels.svg` (Mariana Ruiz, gemeinfrei). Eigen gezeichnet (Fable) bleibt: Körperumriss mit Ebenen als Übersicht „wo liegt was“ (von Menschen freigegeben; geprüft: keine freie Silhouette mit Ebenen gefunden, Servier „body outline“ 0 Treffer), Kugel- und Scharnier-Modell (Bewegungspfeile gibt es nicht), Figuren der Klasse 6b, Arm-Modell. Gelenk-Bau (Schnitt): `Joint ca.svg` (CC BY-SA 3.0, Jmarchn, Text änderbar) wird geholt und umbeschriftet; bis dahin die Fable-Zeichnung `gelenk-bau.svg`. Muskeln: keine freie Antagonisten-Zeichnung gefunden (Gray, Anatomography, OpenStax geprüft), darum ArmModell als eigene Komponente.
- **Entscheidung des Menschen (über den Orchestrator, 2026-12-08):** „Nimm BodyParts3D für #410, erst mit 3D veröffentlichen.“ 3D-Skelett (Seite skelett) und zwei Gelenkmodelle (Schulter als Kugelgelenk, Ellbogen als Scharniergelenk, Seite gelenke) als `labelled-figure` mit `model`. Quelle BodyParts3D (DBCLS, CC BY-SA 2.1 JP, Bearbeitung unter CC BY-SA 4.0) oder Z-Anatomy (CC BY-SA 4.0). Der Merge wartet, bis 3D drin und geprüft ist. Grenzen: unter 1,5 MB je Modell, kein Draco/meshopt/KTX2, keine Weichteile, keine Geschlechtsorgane.
- **Entscheidung des Menschen (über den Orchestrator, 2026-12-12):** Die Apps der ersten Runde bleiben erst einmal so, wie sie sind. Kein Merge und keine weiteren Änderungen an #410. Stand: `work` auf Commit 8d8f427 (Tooling 0.26.1, app-templates 0.41.1, 3D und Struktur und Funktion eingebaut), CI grün. Die Aufgabe „Checkpoint: publish“ bleibt offen, bis der Orchestrator sich meldet.
- `scope` ja: die App hat eine `open-task` (Pausenkiosk), das Tutor-Urteil braucht den Umfang; `scope` steht dann in `src/app.yaml` und auf jeder Seite.

## Notes

**Strang:** `biologie/mensch`, Stufe 5-6 (Welle 1). Alle 8 Bausteine; die Karte nennt keine Voraussetzung außerhalb des Explainers, darum keine Sammel-Wiederholung nötig (ungeprüft: Schritt der Karte `place.step` 1-3 gelesen).

**Kapitel und Kompetenzen (ids der Karte):**
1. Knochen, Gelenke und Muskeln: `skelett` (Schritt 1) → `gelenke` (2) → `gegenspielerprinzip` (3)
2. Was im Essen steckt: `naehrstoffe` (1) → `naehrstoffnachweise` (2), `verdauungsorgane` (2)
3. Energie und Ernährung: `energiebedarf` (2) → `ausgewogene-ernaehrung` (3)

**Wie Lernende dorthin kommen / Fehlvorstellung, die die Rückmeldung fängt:**
- skelett: am eigenen Körper ertasten, am Umriss zuordnen; „Knochen sind tot und starr / nur zum Stützen“ (auch Schutz, Bewegung, Blutbildung).
- gelenke: Alltagsvergleich Scharnier/Kugel, Bewegungen ausprobieren; „Gelenke sind Knochenverbindungen ohne Spalt“, Knie = Kugelgelenk.
- gegenspielerprinzip: Arm-Modell (Beuger/Strecker) bedienen; „Muskeln können auch drücken/strecken sich aktiv“.
- naehrstoffe: Lebensmittel nach Nährstoffen sortieren; „Vitamine liefern Energie“, „Ballaststoffe sind nutzlos“.
- naehrstoffnachweise: virtuelle Nachweise planen mit Vermutung, Variable, Kontrolle, Ergebnis; „Iod färbt alles blau“, fehlende Kontrolle (Wasser).
- verdauungsorgane: Reise des Nährstoff-Teilchens, Organe in Reihenfolge; „Nahrung verschwindet im Magen“, „Nährstoffe werden im Magen aufgenommen“, „Dünndarm ist kürzer als Dickdarm“.
- energiebedarf: Vergleichen von Tagesbedarf (Ruhe, Sport, Wachstum); „Wer nichts tut, braucht keine Energie“.
- ausgewogene-ernaehrung: Tagesteller zusammenstellen, Fall Pausenkiosk mit eigenem Urteil (Fakt oder Wertung, dafür/dagegen).

**Wie Lernende üben (Muster Biologie):** `labelled-figure` + `matching` (Teil ↔ Aufgabe), `ordering` (Weg der Nahrung; „ordering+“ nach dem Ausbau), `multiple-choice` (Sortieren), `true-false` mit Grund, `number` (Energie), `generated` (Energiebilanz), Komponenten mit Funktionsmodell. Seiten, die vom Ausbau von `ordering` profitieren, bekommen im Plan „ordering+“.

**Umfang:** Drin: Bewegungsapparat, Nährstoffe, Verdauungsweg, Energiebedarf, Ernährungsempfehlung. Draußen: Atmung, Blut, Kreislauf (#411), Enzyme und Zellatmung (#405), Sinne/Nerven/Hormone (#412). Einheiten: kJ und kcal beide (1 kcal = 4,184 kJ), Dezimalkomma. Nur Deutsch.

**Quellen (geöffnet, Details und Links in `.vibe/research/fakten.md`):** Klexikon (Skelett, Gelenk, Muskel, Verdauung), Barmer, gesundheit.gv.at, apotheken.de, DGE (FAQ Energie, Richtwerte, Ernährungskreis, Regeln), FKE optimiX (Ernährungs Umschau 3/2008 und 9/2025), Schweizer Nährwertdatenbank V 7.1, WHO 2015 (freie Zucker), KMK-Bildungsstandards Biologie 2024 (MSA, Klasse 10), NRW-Kernlehrplan Realschule Biologie 2011 (Kernbegriffe 5/6). Bilder: `.vibe/research/bilderliste.md`.

**Nachsuche Bilder (Antwort auf Orchestrator):** Gefunden (je Dateiseite noch prüfen, Marken und Personen im Bild ungeprüft): Iod-Stärke-Test an Äpfeln (CC BY-SA 4.0, Mezhenskyj), Kartoffel (CC0), Nudeln (CC BY-SA 4.0), Ei (CC0/gemeinfrei), Brezel (CC0), Hülsenfrüchte (CC0), Gemüse und Salat, Traubenzucker (gemeinfrei, 1000 px), gekochte Rindermarkknochen (CC BY-SA 3.0, Rainer Zenz; kein sauberes Präparat), Sehnen-Mikrofoto (CC BY-SA 4.0). Lücken: Fettfleckprobe, Glucose-Streifen für Lebensmittel, Reis, Butter, Öl, Käse, Banane, Vollkornbrot, Schokoriegel, Pausenbrot, Saftschorle, Kuhmilch, sauberer Tierknochen-Schnitt: dort Fable-Zeichnung oder Simulation mit Farbfeldern. Volltext `.vibe/research/bilderliste.md`.

**Auflagen des Orchestrators (Plan-Checkpoint):** Figuren aus `lernapps-exercise-patterns/references/story-characters.svg` (Stil: Kopf, runder Körper, kein Hals), auf der ersten Seite kurz vorgestellt; der Körperumriss bleibt neutral und ohne Figur. Körperumriss-Quelle als SVG zusätzlich in `src/images/` (für #411 bis #414). Kapitel 3: keine Übung rechnet oder bewertet den eigenen Bedarf, das eigene Essen oder Gewicht; kein Körpergewicht, kein BMI, keine Wörter „Diät“, „dick“, „dünn“; kein Essen „verboten“ oder „schlecht“; Tagesteller und Pausenkiosk über Figuren und erfundene Tage; Richtwerte als Spanne für „Kinder in deinem Alter“ mit Hinweis, dass der Bedarf verschieden ist.

**Ungeprüft / Lücken:** Zahlen zu Schädel, Brustkorb, Rippen, Becken; Energie einzelner Aktivitäten; Fettfleckprobe und Glucose-Test (keine Schulanleitung gefunden); Eiweißnachweis (nicht im Lehrplan 5/6, ausgelassen); Sicherheit Iodlösung (nur Suchtreffer: Schutzbrille, Handschuhe, Haut mit Wasser abspülen, Lehrkraft); Länderlehrpläne außer NRW; Fehlvorstellungen sind Lehrererfahrung (nur sekundär belegt); Bundeslebensmittelschlüssel/USDA nicht geöffnet.

## Explore

<!--
- Find out what the app teaches, for whom, how much and how it looks. Ask; write no code, run no `create`.
- An answer counts only in the creator's words under "Answers". At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Check the start: the folder `.agents/skills/lernapps-app` exists (else stop and tell the creator that the folder
      was not started with `init`), and `git branch --show-current` prints `work` (else `git switch -c work`).
- [x] Load skill `lernapps-app`. Tell the creator in two sentences what a lernapps app is and where it will live: at
      their own address, free and public, and once listed as a copy on lernapps.net. Say that the technical part
      (GitHub) comes at the end and that you do it.
- [x] Interview: ask the topics "Goal" and "Learners" of "Answers".
- [x] Load skill `lernapps-map-assignment` and read the learning map of the subject as it says. The creator brings
      the content themselves (material, a word list, the pages): note under "Notes" which competencies of the map it
      covers. Else write the skill's assignment, with its story; the creator's yes answers the topics Content and
      Amount. A subject without a map: skip this task and say so.
- [x] Load skill `lernapps-exercise-patterns` and read its reference for the subject. Note under "Notes" how learners
      will practise what the goal names.
- [x] Choose the archetype as skill `lernapps-app` says: read the README of each archetype in question, then tell the
      creator in plain words what the chosen one can and cannot do. Write the archetype and its reason under "Key
      decisions".
- [x] Run `npx --no -- lernapps skills --archetype <name>` with the chosen archetype. It installs the archetype's
      skills and adds the archetype's tasks to this plan.
- [x] Load skill `lernapps-explainer-design`. An explainer has the look of the runtime: write "fixed by the
      archetype" under the topic "Look and feel" of "Answers".
- [x] Interview: ask every other topic of "Answers", in order. Leave out only a topic that an answer of the creator
      already covers, and note which answer. A topic nobody answered is asked once before you write an assumption
      with "(guess)".
- [x] Load skill `lernapps-content-research` and research as it says. Write under "Notes": the strand or subject, the
      competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" which competency goes on which page and which pages form a chapter, as "Map the content" of
      skill `lernapps-explainer-design` says. Per page, name the prerequisites the app does not practise.
- [x] Write under "Notes", one line per competency: how learners get there (they derive it, they do not only read it
      off), and which misconception the feedback catches.
- [x] Write under "Notes" the scope: what is in, what is out and why, the data range (for example "all main-group
      elements", never a silent "1–20"), the languages.
- [x] **Checkpoint:** research. Show in plain words: the strand or why none, the competencies by chapter, the didactic
      approach, the scope, every "(guess)", the sources and what is unchecked, the archetype and its reason. Stop and
      wait. Changes: change them, then ask again.
      Creator: Orchestrator: Kein menschlicher Femur; Tierknochen oder Zeichnung. Für Lebensmittel zuerst Fotos suchen (Commons-Kategorien, Klexikon), sonst Fable-Zeichnung oder Simulation mit Farbfeldern. Iod-Stärkenachweis nur mit Lehrkraft und Schutzbrille (RiSU, GESTIS); Fettfleckprobe und Glucose-Teststreifen auch zu Hause. Eiweißnachweis weglassen. Körperumriss: neutrale Silhouette von vorn, ohne Geschlechtsorgane, Arme leicht abgespreizt, Strichzeichnung mit weicher Füllung, Organsysteme als ein- und ausblendbare Ebenen in eigener Farbe (nicht nur Farbe); zeichnen nach dem Plan-Checkpoint mit Vorrang; melden: Dateiname, viewBox, Farben, Ebenen. NIH-3D-Skelett später. Ernährungspyramide und DGE-Kreis weglassen.

### Answers

<!-- The interview: per topic the creator's answer, in their words. Keep the topics. -->

- Goal: Ich verstehe, wie Skelett und Muskeln den Körper bewegen, was im Essen steckt, wie viel Energie ich brauche und wie die Nahrung in den Verdauungsorganen zerlegt wird. (Issue lernapps/apps#410, Leitidee.)
- Learners: Biologie, Klasse 5-6 (Welle 1). Vorwissen: keines aus anderen Explainern; Kapitel 2 und 3 bauen auf Kapitel 1 und 2 auf. Alter 10 bis 12 Jahre.
- Model and focus: Format 2, Strang `biologie/mensch`. Wichtig sind Hinsehen (Bilder, Körperumriss), Experimente (Gelenke ertasten, Nährstoffnachweise) und Funktionsmodelle (Arm-Modell). Kein Modell-App im Katalog genannt.
- Hurdles: Fehlvorstellungen siehe Notes. Versuche: Gelenke und Knochen am eigenen Körper ertasten, Arm-Modell aus Pappe und Gummibändern, Nährstoffnachweise mit Lebensmitteln (Iod nur mit Lehrkraft).
- Content: Der Orchestrator und das Issue legen Kapitel und Bausteine fest; Texte und Aufgaben schreibt die Session aus Quellen, die sie geöffnet hat.
- Amount: 3 Kapitel, 8 Bausteine (Welle 1, Stufe 5-6): alle Bausteine des Issues.
- Languages: nur Deutsch (Regeln 2).
- Look and feel: fixed by the archetype (ruhig wie ein Arbeitsblatt, Dunkelmodus folgt dem Gerät).
- Terms: Fachbegriffe wie KMK-Bildungsstandards Biologie 2024 und Lernlandkarte; Experiment-Wörter Vermutung, Variable, Kontrolle, Ergebnis.
- Finding the app: noch offen; Entwurf folgt im Katalogeintrag (macht der Orchestrator).

## Plan

<!--
- Map the confirmed content onto the archetype. No new content questions: a gap in the content goes back to Explore.
- The creator confirms the plan in one read. After the yes you work on your own.
-->

### Tasks

- [x] Map the content as "Map the content" of skill `lernapps-explainer-design` says, and write the result under
      "Content method".
- [x] Choose a pattern per competency as skill `lernapps-exercise-patterns` says, and add it to "Content method".
- [x] Add to "Content method" one line per page, as "Engagement" of skill `lernapps-explainer-design` says: the
      opening task, the change of activity, the reward, the story.
- [x] Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [x] Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [x] Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Orchestrator: Plan bestätigt. Sporttag der 6b mit Figuren aus story-characters.svg; Körperumriss neutral ohne Figur und sofort starten, Quelle zusätzlich als SVG in src/images/; Kapitel 3 ohne Bewertung des eigenen Bedarfs, Essens oder Gewichts (kein BMI, kein Diät, dick, dünn; kein Essen verboten oder schlecht); Richtwerte als Spanne für Kinder in deinem Alter.

### Content method

<!-- One line each: the patterns and where; the figures and how they are made; the data files; each component, what it
checks and what it cannot; how a later agent adds a chapter. It becomes the content guide in Code. -->
<!-- An explainer: per figure, model and component its learning action in two to four sentences
(`explainer-representation-explained`); per page its prerequisites the app does not practise, and which get a recap
page, which a link. -->

**Geschichte (bis Klasse 6: gezeichnete Kinder und ein Ort):** Der Sporttag der Klasse 6b (Jona, Selin, Mia, Frau Berg; Aussehen legt die Fable-Zeichnung einmal fest und steht im Inhaltsleitfaden „Figures“). Kapitel 1: Wie bewegen wir uns beim Sporttag? Kapitel 2: Jona isst sein Pausenbrot; das Nährstoff-Teilchen reist. Kapitel 3: Der Pausenkiosk beim Sporttag (Fall). Personen sind erfunden; keine Fotos von Menschen. (guess: Namen der Klasse 6b aus dem Auftrag.)

**Kapitel und Seiten** (Ordner = Kapitel-id, Datei = Seite; eine Kompetenz pro Seite; keine Wiederholungsseite, kein `ahead`, weil die Karte keine Voraussetzung außerhalb des Explainers nennt):
1. `bewegung` (Knochen, Gelenke und Muskeln): `skelett` → `gelenke` → `gegenspielerprinzip`
2. `essen-und-verdauung` (Was im Essen steckt und wohin es geht): `naehrstoffe` → `naehrstoffnachweise` → `verdauungsorgane`
3. `energie-und-ernaehrung` (Energiebedarf und ausgewogene Ernährung): `energiebedarf` → `ausgewogene-ernaehrung`
Jedes Kapitel bekommt später eine Selbsteinschätzung (Commit-Phase) und am Ende einen Rückblick (Belohnung: Was kannst du jetzt?).

**Wiederkehrende Bilder:** (a) **Körperumriss** (neutrale Silhouette von vorn, Strichzeichnung mit weicher Füllung, Organsysteme als Ebenen in eigener Farbe, ein- und ausblendbar, Ebenen auch über Muster oder Beschriftung unterscheidbar; Kapitel 1 Skelett und Muskeln, Kapitel 2 Verdauungsorgane; geteilt mit #411 bis #414; Fable-Agent, Vorrang nach dem Plan-Checkpoint). (b) **Nährstoff-Teilchen aus dem Pausenbrot** ab Kapitel 2 (kleine Figur; in jedem Organ kleiner zerlegt; am Dünndarm wartet das Blut; kehrt in Kapitel 3 als Maß für den Bedarf zurück).

**Muster (Name · Kompetenz-Art · Form · Daten):**
- *Teile benennen*: `labelled-figure` (Legende bei der Erklärung) + `matching` mit `pairsFrom: material` (`legend: false`) in der Übung.
- *Teil ↔ Aufgabe*: `matching` mit `distractors`; die typische Verwechslung steht je Paar in `info`.
- *Fehlvorstellung prüfen*: `true-false`, Grund in `explanation`; die Aussagen sind die typischen Irrtümer.
- *Reihenfolge*: `ordering` (Weg der Nahrung, Schritte der Beugung); „ordering+“ (Bilder, Ziehen und Tastatur, gleichwertige Schritte) bei `verdauungsorgane` und `gegenspielerprinzip`, bis der Ausbau veröffentlicht ist.
- *Sortieren*: `multiple-choice` / `matching` (Lebensmittel ↔ Hauptnährstoff).
- *Rechnen*: `number` und `generated` (kJ ↔ kcal; Energie je Gramm × Menge); Fehler: Faktor vertauscht, kcal für kJ.
- *Experiment planen*: Vermutung · Variable · Kontrolle · Ergebnis in `ordering`, `single-choice` und Komponente `NachweisLabor`.
- *Urteilen am Fall*: `open-task` (Pausenkiosk) mit Punkten „Fakt oder Wertung“ und „dafür/dagegen“. Dafür braucht die App `scope` in `src/app.yaml` und auf jeder Seite.
- Daten: `src/data/lebensmittel.yaml` (Name, Gruppe, Hauptnährstoff, Energie je 100 g; Quelle Schweizer Nährwertdatenbank V 7.1), `nachweise.yaml` (Nachweis, Reagenz, Ergebnis), `organe.yaml` (Organ, Aufgabe, Zustand des Teilchens), `energiebedarf.yaml` (DGE-Richtwerte).

**Komponenten (nur wo kein Block passt, `prefer-built-in-block`; je höchstens 20 kB gzip; Herkunft im Dateikopf; jede mit statischer Form (nojs oder describe), Test, generate/check/reason):**
1. `Koerperumriss` (Anzeige): Umriss mit Ebenen ein- und ausblenden (Skelett, Muskeln, Verdauung). Lernhandlung: Lernende blenden Ebenen ein und sehen, wo ein Organsystem im Körper liegt; Texte als Props. Warum: kein Block blendet Ebenen ein. (guess: SVG-Pfade inline, wenn Komponenten keine Bilddateien laden dürfen.)
2. `ArmModell` (Übung): Beuger und Strecker spannen und lösen; der Arm bewegt sich. Aufgabe prüft die Eigenschaft „Gegenspieler arbeiten entgegengesetzt“. Warum: Funktionsmodell, keine Blockform.
3. `NachweisLabor` (Übung): Lebensmittel wählen, Reagenz anwenden (Iod, Fettfleck, Glucose-Streifen), Farbfelder. Aufgabe prüft einen Versuchsplan mit Kontrolle. Warum: Ergebnis hängt von der Wahl ab.
4. `TeilchenReise` (Anzeige und Übung): das Teilchen wandert durch Mund, Speiseröhre, Magen, Dünndarm, Dickdarm im Körperumriss und wird je Organ kleiner. Warum: Zustand über Zeit.
5. `Tagesteller` (Übung): Lebensmittel auf den Teller legen, Balken zeigen Energie und Gruppen. Aufgabe prüft eine Anforderung (alle Gruppen, Energie im Bereich). Warum: Summen und Anteile.

**Aufgaben je Seite** (mindestens vier, nicht nur Ratefragen; jede falsche Antwort mit eigenem `info`):
- skelett: Teile benennen; Teil ↔ Schutzaufgabe; multiple-choice Aufgaben des Skeletts; true-false „Knochen sind tot und starr“; number Zahl der Knochen (etwa 206, Spanne).
- gelenke: Gelenkbau benennen (Gelenkkopf, Gelenkpfanne, Knorpel, Gelenkschmiere, Gelenkkapsel); Alltagsding ↔ Gelenktyp (Scharnier, Kugel); single-choice „Knie“; true-false „Das Knie ist ein Kugelgelenk“.
- gegenspielerprinzip: ArmModell; single-choice „Wer streckt den Arm?“; true-false „Muskeln können drücken“; matching Muskel/Sehne/Gelenk ↔ Aufgabe; ordering der Schritte beim Beugen (ordering+).
- naehrstoffe: Lebensmittel ↔ Hauptnährstoff; Nährstoff ↔ Aufgabe; true-false „Vitamine liefern Energie“; multiple-choice Ballaststoffe; number Energie je Gramm.
- naehrstoffnachweise: Plan ordnen (Vermutung → Variable → Kontrolle → Ergebnis); NachweisLabor; single-choice Kontrolle; matching Nachweis ↔ Merkmal; true-false „Iod färbt alles blau“.
- verdauungsorgane: ordering Weg (ordering+); Organ ↔ was geschieht; TeilchenReise; true-false „Nahrung verschwindet im Magen“ und „Nährstoffe gehen im Magen ins Blut“; single-choice Dünndarm und Dickdarm.
- energiebedarf: ordering Aktivitäten nach Bedarf; `generated` kJ ↔ kcal; multiple-choice wofür Energie; true-false „Wer nichts tut, braucht keine Energie“.
- ausgewogene-ernaehrung: Tagesteller; matching Lebensmittelgruppe ↔ Aufgabe; Urteil `open-task` zum Pausenkiosk.

**Versuche zum Mitmachen** (Anleitung auf der Seite, die Prüfung macht trotzdem eine Übung): Knochen und Gelenke ertasten; Arm-Modell aus Pappe und Gummibändern; Fettfleckprobe und Glucose-Teststreifen (auch zu Hause); Iod-Kaliumiodid-Stärkenachweis nur mit Lehrkraft und Schutzbrille (RiSU, GESTIS; Entsorgung nach Anweisung). Kein Versuch mit Tieren oder Tierteilen zu Hause.

**Seiten-Engagement (Eröffnung · Wechsel · Belohnung · Geschichte):**
- skelett: Ertasten · Ansehen, Tun, Lesen im Wechsel · Umriss mit Skelett gefüllt · Sporttag: Wer trägt wen?
- gelenke: Bewegungen ausprobieren · Alltagsding vergleichen · Gelenk-Steckbrief · Jona dreht den Arm im Kreis.
- gegenspielerprinzip: Arm-Modell zuerst · Modell, Text, Übung · eigenes Modell erklären · Selin wirft den Ball.
- naehrstoffe: Pausenbrot zerlegen: Was steckt drin? · Sortieren, Tabelle · Teilchen erscheint · Jonas Pausenbrot.
- naehrstoffnachweise: Vermutung aufstellen · Labor, Plan, Kontrolle · Ergebnistabelle · Mia testet das Pausenbrot.
- verdauungsorgane: Teilchen losschicken · Reise, Ordnen, Fehlvorstellungen · Umriss mit Verdauung · am Dünndarm wartet das Blut.
- energiebedarf: Teilchen zählen (Ruhe, Sport, Wachstum) · Rechnen, Vergleichen · Faustregel · der Sporttag braucht mehr.
- ausgewogene-ernaehrung: Tagesteller bauen · Teller, Gruppen, Urteil · eigenes Urteil begründet · Pausenkiosk.

**Bilder je Seite (Plan; vor dem Einbau jede Commons-Dateiseite öffnen, Lizenz prüfen, Dateien messen):** skelett: Vesalius p163 (gemeinfrei), Froschskelett (CC0), Tierknochen im Schnitt (Nachsuche), Knochenschliff 40x (CC BY-SA 4.0, RWhitwam), Skelett im Körperumriss (Fable). gelenke: Gray341 und Gray350 (gemeinfrei), Scharnier (CC0), Kugelkopf (CC BY 4.0), Bauzeichnung mit Knorpel und Gelenkschmiere (Fable). gegenspielerprinzip: Skelettmuskel Mikrofoto (CC BY-SA 4.0, RWhitwam), Arm-Modell-Zeichnung (Fable). naehrstoffe und nachweise: Lebensmittelfotos (Nachsuche, sonst Fable). verdauungsorgane: Zeichnung im Körperumriss (Fable), Darmzotten-Schema (gemeinfrei), Ileum-Mikrofoto (CC BY-SA 4.0). ausgewogene-ernaehrung: Teller- und Kioskzeichnungen (Fable), Wasserglas (CC BY-SA 4.0). Kein DGE-Ernährungskreis, keine Ernährungspyramide aus Fremdquellen. Nachweis jeder Datei in `src/images/` mit Quelle, Urheber, Lizenz, Link, Bearbeitung.

**Wie ein späterer Agent ein Kapitel anfügt:** neuer Ordner in `src/`, Eintrag in `chapters`, je Seite `competencies`, Übungsmuster wie oben, Bilder mit Nachweis, Daten in `src/data/`. (Kommt beim Code-Task in den Inhaltsleitfaden.)

## Code

<!--
- Build the app, locally on `work`, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
- What you cannot decide: choose, write it under "Key decisions" with "(guess)", go on.
- The creator asks for a change: say your reading in one sentence first, then change every place it holds for
  (`feedback-applied-everywhere`).
-->

### Tasks

- [x] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype explainer`.
- [x] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [x] Load skill `lernapps-explainer`.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool:
      `.agents/skills/lernapps-explainer/references/blocks.md` and
      `.agents/skills/lernapps-explainer/references/exercises.md`. A foreign language: also
      `references/language-tasks.md` in the same folder. A component in the plan: also `references/components.md`.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Körperumriss: Fable-Agent zeichnet die Silhouette mit Ebenen Skelett, Muskeln, Verdauung (SVG, viewBox, Farben, Muster zusätzlich zur Farbe) nach src/images/; Nachweis; Meldung an den Orchestrator mit Dateiname, viewBox, Farben, Ebenen.
- [x] Musterseite bewegung/skelett komplett: Komponente Koerperumriss mit Test, Seite mit Ertast-Versuch, labelled-figure, Bildern mit Nachweis (Vesalius, Tierskelett), vier Übungen mit eigenem info je Fehler; app.yaml, chapter.yaml, LICENSE, LICENSE-CONTENT.md, README. Danach lernapps check und Lernenden-Prüfung.
<!-- tasks: pattern (2 added): the one page or screen that is the pattern for the others -->
- [x] **Checkpoint:** the pattern page. Load skill `lernapps-learner-check` and do its learner check on the page. Fix
      what it finds. Then show the creator the page and ask whether the others may follow it. Stop and wait. A
      change: change the pattern first.
      Creator: Orchestrator: Ja, die übrigen Seiten folgen dem Muster (ziel, einstieg, erklaerung, merke, uebung, ausblick; etwa fünf Aufgaben; Fall als Anwendung). Eine Figurenszene je Kapitel am Anfang der ersten Seite, danach Jona, Selin und Mia nur im Text. Höhe der Körper-Bilder begrenzen (etwa 70vh oder Legende daneben ab breiten Bildschirmen), in Aufgabe und Erklärung gleich. Vesalius: Satz, dass Künstler damals Skelette in Posen wie Lebende zeichneten. Funde der Prüfer vor Veröffentlichen einarbeiten.
- [x] Seite bewegung/gelenke: Bauzeichnung (Fable) mit Gelenkschmiere und Knorpel, Alltagsvergleich mit Fotos (Scharnier, Kugelkopf) mit Nachweis, vier Übungen.
- [x] Seite bewegung/gegenspielerprinzip: Komponente ArmModell mit Logik und Test, Anleitung Pappe-Modell, Skelettmuskel-Mikrofoto, ordering+ vermerken, Rückblick auf Kapitel 1.
- [x] Seite essen-und-verdauung/naehrstoffe: Nährstoffe, Daten lebensmittel.yaml (Schweizer Nährwertdatenbank), Lebensmittelbilder, Nährstoff-Teilchen aus dem Pausenbrot (Fable) und Figuren Jona, Selin, Mia, Frau Berg, Übungen.
- [x] Seite essen-und-verdauung/naehrstoffnachweise: Komponente NachweisLabor mit Test, nachweise.yaml, Vermutung, Variable, Kontrolle, Ergebnis, Sicherheitshinweis Iod mit Lehrkraft, Anleitung Fettfleck und Glucose.
- [x] Seite essen-und-verdauung/verdauungsorgane: Komponente TeilchenReise mit Test, organe.yaml, Körperumriss Ebene Verdauung (Fable), Darmzotten-Schema, ordering+ vermerken, Fehlvorstellungen, Rückblick auf Kapitel 2.
- [x] Seite energie-und-ernaehrung/energiebedarf: energiebedarf.yaml (DGE-Richtwerte), Teilchen-Maß, generated kJ und kcal mit Fehlern, Übungen.
- [x] Seite energie-und-ernaehrung/ausgewogene-ernaehrung: Komponente Tagesteller mit Test, Teller- und Kioskzeichnungen (Fable), open-task Pausenkiosk, scope in app.yaml und auf jeder Seite, Rückblick auf Kapitel 3.
- [x] Selbsteinschätzungen je Kapitel, Glossar aller Fachwörter auf jeder Seite, Medienübersicht mit allen Bildnachweisen, Startseite (intro), Tutor-Regeln, Lizenzen prüfen (LICENSE, LICENSE-CONTENT.md, README, Urheber Oliver Jägle überall).
- [x] Eigenschaftsprüfung per Skript: alle Antworten jeder Übung durchprobieren, falsche aus der richtigen ableiten; typische Fehler paarweise unterscheidbar.
- [x] Alle Seiten bei 360 und 1280 px mit Playwright ansehen; Bilder, Körperumriss und Komponenten prüfen.
- [x] Zwei Prüfer starten: Lernende (11 Jahre) und Fachprüfer Biologie, über Musterseite und ganze App; Funde und Änderungen im PR festhalten.
<!-- tasks: pages (11 added): the other pages or screens, after the pattern -->
- [x] Update the content guide so that it describes the app as built (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every screen and state, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.
      Compare each with its sketch.
- [x] Do the whole-app check of skill `lernapps-learner-check`. Fix what it finds and write under "Notes" what you
      fixed.

## Commit

<!--
- Put the app on GitHub, publish it with the creator's yes, then list it. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
- The creator asked to stop before publishing (a trial): stop here and say so.
-->

### Tasks

- [x] Load skill `lernapps-explainer-self-assessment`. Add the self-assessment as it says, or write under "Key
      decisions" why the app has none. Commit.
- [x] (skipped: Repository und Pages bestehen schon (lernapps/biologie-koerper, Vorschau läuft); den Rest machen Mensch und Orchestrator) Load skill `lernapps-github`. Set up the repository and Pages as it says. Ask for the repository's name and
      every click only the creator can make, in one message.
- [x] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
- [x] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
      Creator: Mensch (über Orchestrator): Ja, veröffentlichen als erste Version
- [x] 3D prüfen: Playwright mit CPU-Drosselung, vier Drehungen je Modell, Screenshots ansehen, jeder Marker an mindestens einer Ansicht am richtigen Teil, Teile ein- und ausblenden; dann Lernenden- und Fachprüfer über die beiden Seiten; Checkpoint Veröffentlichen neu an den Orchestrator mit Pfaden und Größen.
- [x] 3D-Modelle gelenke: Schultergelenk (Kugelgelenk) und Ellbogen (Scharniergelenk) als zwei kleine GLB mit Nachweis; labelled-figure mit model auf der Seite bewegung/gelenke.
- [x] 3D-Modell skelett: Teile holen, zusammenführen, vereinfachen, als GLB unter 1,5 MB nach src/models/skelett.glb mit Nachweis src/models/skelett.yaml; labelled-figure mit model und node je Marker auf der Seite bewegung/skelett; three@0.187.0 als devDependency.
- [x] 3D-Quelle prüfen (BodyParts3D, DBCLS, Z-Anatomy): Lizenz und Download-Seite selbst öffnen, Teile (FMA-Namen) für Skelett, Schultergelenk und Ellbogen auswählen, Nachweis klären.
- [x] (skipped: Merge in main, Veröffentlichen und Pages macht der Orchestrator mit dem Menschen (Regeln 6); ich pushe nur work) Load skill `lernapps-commit`. Publish as skill `lernapps-github` says: `work` into `main` as one squash commit,
      the run of `Pages` watched to its end.
- [x] (skipped: Der Merge und der Deploy-Lauf gehören dem Orchestrator; die Vorschau auf work ist geprüft) Open the address the job `deploy` printed and confirm that the app shows. Never use a derived address.
- [x] Load skill `lernapps-listing`. Write the entry under "Entry draft" as it says, with the creator's answer to
      "Finding the app".
- [x] Fill the retrospective.
- [x] (skipped: Plan auf main und Katalog-PR macht der Orchestrator (Regeln 6)) Commit this plan on `main` and push it: the listing check and the review read it there.
- [ ] **Checkpoint:** list. Open the listing pull request as skill `lernapps-listing` says, without asking first: the
      pull request is the review. See it to "bestanden", then show the creator the pull request and its result.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

### Entry draft

<!-- YAML valid against the entry schema the listing skill names. Only known values, never invented. -->

```yaml
# Entwurf für entries/biologie-koerper.yaml in lernapps/apps; macht der Orchestrator nach dem Merge.
# Offen: commit (volle Id des Merge-Commits auf main nach dem Squash), creator.url.
# yaml-language-server: $schema=https://lernapps.net/apps/schemas/entry.v1.schema.json
title: "Mein Körper: Bewegung, Ernährung und Verdauung"
subject: biologie
grades: [5, 6]
summary: >-
  Wie bewegt sich dein Körper, und was passiert mit dem Essen? Die Klasse 6b hat Sporttag: Du drehst Skelett und
  Gelenke im 3D-Modell, baust ein Armmodell, weist Nährstoffe nach, verfolgst den Weg eines Bissens und urteilst über
  einen Pausenkiosk. Mit Übungen und sofortiger Rückmeldung.
url: https://lernapps.net/biologie-koerper/
keywords: [Skelett, Gelenke, Muskeln, Nährstoffe, Verdauung, Ernährung, Energie, 3D-Modell]
creator: { name: "Oliver Jägle" }
source: https://github.com/lernapps/biologie-koerper
commit: "<volle Id nach dem Merge>"
fitness:
  account: false
  install: false
  storage: device
  thirdParty: none
  thirdPartyNote: ""
  checked: false
# topics: bei einem Explainer kommen die Seiten aus lernapps-pages.json des Builds (8 Seiten), nicht aus einer Liste.
# strand: biologie/mensch steht in src/app.yaml und gilt auch im Eintrag.
```

## Retrospective

<!-- At the end of Commit, before the listing pull request. Facts, short, no names. Read by review and evals. -->

### Phases reached

Commit erreicht. Checkpoints bestanden: Recherche, Plan und Inhaltsmethode, Musterseite, Veröffentlichen (zweimal: erste Fassung, danach neu mit 3D und Struktur und Funktion; Ja zur ersten Version). Merge in main, Deploy und Katalogeintrag stehen aus und liegen beim Orchestrator.

### Creator turns after the plan

Über 15 Nachrichten über den Orchestrator nach der Bestätigung des Plans, weit über dem Ziel von 3. Themen: Klexikon als Quelle (Nachtrag 2), Freigabe des Körperumrisses, Hinweis auf Wikimedia-Drosselung, vorhandene Bilder vor neuen Zeichnungen (3), Anspruch der Übungen (4), 3D in labelled-figure (5), zwei Korrekturen für 360 px, BodyParts3D und erst mit 3D veröffentlichen (6 und Entscheidung des Menschen), Poster gleich Modell-Ansicht, Struktur und Funktion (7), Antworten zu Textmenge, Abbildung, Rückmeldungen, Zahlenfeld, Armmodell, Ellbogen, Tooling-Update, App bleibt vorerst unverändert, dann Ja zur ersten Version.

### Where I had to guess

- Der Name des Urhebers eigener Zeichnungen und Poster (Feld `author`) kommt aus der Lizenzdatei des Repos, nicht aus einer Antwort.
- Die Adresse der App im Entwurf (`https://lernapps.net/biologie-koerper/`) stammt aus dem Vorschau-Kommentar, nicht aus dem Deploy-Lauf.
- Die Vorgabe „höchstens 350 Wörter Text je Seite“ (Hinweis `explainer-text-load`) gegen Nachtrag 7 (Bau, Aufgabe und Grund zu jedem Teil): Nachtrag 7 gewählt, Hinweis bleibt, Teile als Listen gegliedert; der Orchestrator hat es bestätigt.
- Zahlenfelder: Die Plattform behandelt Einheiten bei `number` und `generated` verschieden; im Aufgabentext steht „nur die Zahl“. Nicht gelöst.
- Das Muskelbild im Körperumriss hat keine Beschriftung und Marker 3 und 5 im Skelett lagen nah beieinander (mit Tooling 0.41 getrennt); die Beschriftung bleibt offen.
- Echte Schul-Tablets, Touch-Gesten und Screenreader wurden nicht geprüft.
