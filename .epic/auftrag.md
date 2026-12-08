# Auftrag: lernapps/apps#410

> Abschrift des Issues vom 2026-12-08. Bei Abweichung gilt das Issue; die gemeinsamen Regeln in .epic/regeln.md gehen dem Issue vor.

## Explainer Biologie: Mein Körper: Bewegung, Ernährung und Verdauung

> Bauauftrag für einen Explainer im Fach Biologie. Er ist fertig entworfen und kann ohne Rückfrage umgesetzt werden.

**Leitidee:** Ich verstehe, wie Skelett und Muskeln den Körper bewegen, was im Essen steckt, wie viel Energie ich brauche und wie die Nahrung in den Verdauungsorganen zerlegt wird.

| | |
|---|---|
| Explainer | Strang-App `biologie/mensch` (Strang „Der Mensch als Lebewesen“) |
| Stufen | 5-6 |
| Kapitel · Bausteine | 3 · 8 |

## Didaktik
Ein **Körperumriss**, in den mit jedem Kapitel ein Organsystem eingezeichnet wird: erst Skelett und Muskeln, dann die Verdauungsorgane. Ab dem zweiten Kapitel reist eine wiederkehrende **Figur** durch den Körper, ein Nährstoff-Teilchen aus dem Pausenbrot. Dazu Experimente am eigenen Körper und mit Lebensmitteln (Gelenke ertasten, Nährstoffnachweise) und Funktionsmodelle (Arm-Modell).

## Abgrenzung
Hier geht es um Bewegungsapparat, Ernährung und Verdauung. Nicht hier: Atmung, Blut, Herz und Kreislauf (#411; derselbe Körperumriss, aber ein eigener Explainer, weil die Belastung des Kreislaufs die Zellatmung aus #405 braucht und #405 die Nährstoffe von hier: so kommt #410 vor #405, #411 danach), was in der Zelle mit den Stoffen geschieht und die Enzyme der Verdauung (#405), Sinne, Nerven und Hormone (#412).

## Kapitel

### 1 · Knochen, Gelenke und Muskeln (5-6)
Ich kann den Bau des Skeletts und verschiedene Gelenke beschreiben und erklären, wie Muskeln als Gegenspieler Bewegung ermöglichen.

*Führt den Körperumriss ein: Zuerst wird das Skelett eingezeichnet, Knochen werden am eigenen Körper ertastet. Gelenke werden mit Alltagsdingen verglichen (Scharnier, Kugel). Ein Arm-Modell aus Pappe und Gummibändern zeigt Beuger und Strecker.*

Bausteine: [Skelett](https://lernapps.net/apps/map/biologie/c/skelett/) · [Gelenke](https://lernapps.net/apps/map/biologie/c/gelenke/) · [Gegenspielerprinzip](https://lernapps.net/apps/map/biologie/c/gegenspielerprinzip/)

### 2 · Was im Essen steckt und wohin es geht (5-6)
Ich kann Nährstoffe nennen und nachweisen und den Weg der Nahrung durch die Verdauungsorgane beschreiben.

*Bringt die erste Figur: das Nährstoff-Teilchen aus dem Pausenbrot. Virtuelle Nachweise (Iod für Stärke, Fettfleck, Glucose-Test) an Lebensmitteln. Dann reist das Teilchen durch Mund, Speiseröhre, Magen, Dünndarm und Dickdarm; im Körperumriss erscheinen die Verdauungsorgane, in jedem Organ wird das Brot kleiner zerlegt. Am Dünndarm wartet das Blut.*

Bausteine: [Nährstoffe](https://lernapps.net/apps/map/biologie/c/naehrstoffe/) · [Nährstoffnachweise](https://lernapps.net/apps/map/biologie/c/naehrstoffnachweise/) · [Verdauungsorgane](https://lernapps.net/apps/map/biologie/c/verdauungsorgane/)

### 3 · Energiebedarf und ausgewogene Ernährung (5-6)
Ich kann meinen Energiebedarf einschätzen und eine ausgewogene Ernährung zusammenstellen.

*Greift die Figur auf: Wie viele Nährstoff-Teilchen braucht der Körper in Ruhe, beim Sport, im Wachstum? Ein Tagesteller wird zusammengestellt und mit der Ernährungspyramide verglichen; Fall und eigenes Urteil zu einem Pausenkiosk.*

Bausteine: [Energiebedarf des Körpers](https://lernapps.net/apps/map/biologie/c/energiebedarf/) · [Ausgewogene Ernährung](https://lernapps.net/apps/map/biologie/c/ausgewogene-ernaehrung/)

## So gehst du vor
1. **Karte lesen:** [Lernlandkarte für Biologie](https://lernapps.net/apps/map/biologie/) und die Seiten der Bausteine oben. Die Karte sagt, worauf jeder Baustein aufbaut. Was ein Kapitel von außerhalb dieses Explainers braucht, wiederholst du am Anfang dieses Kapitels auf einer kompakten Sammel-Wiederholung (`recap` mit einer Liste von Bausteinen).
2. **Bauen:** ein Explainer im Format 2 mit `strand: biologie/mensch`, die Kapitel wie oben, jede Seite nennt ihre Bausteine. Folge den Skills von lernapps/tooling (`lernapps-app`, `lernapps-explainer`, `lernapps-explainer-design`). Wo und mit welchen Werkzeugen du baust, entscheidest du. Die Didaktik oben ist die Richtung; Kapitel darfst du anders schneiden, wenn es didaktisch besser wird, solange alle Bausteine geübt werden.
3. **Prüfen:** `lernapps check` ohne Fehler.
4. **Eintragen:** im Katalog von lernapps.net (Skill `lernapps-listing`), dann dieses Issue mit einem Link auf den Eintrag schließen.

Ändere die Lernlandkarte nicht. Fällt dir an ihr etwas auf, notiere es im Issue „Lernlandkarte: offene Prüfpunkte“ (Label `map-review`).

## Fertig, wenn
- Der Explainer ist gebaut und im Katalog eingetragen; seine Seiten üben alle 8 Bausteine.
- `lernapps check` meldet keine Fehler.
