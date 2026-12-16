# Checkliste: neues Spiel einbinden

Damit kein Spiel irgendwo fehlt. Jeder Punkt muss erledigt sein, bevor ein Spiel als „fertig online“ gilt.

## 1. Ablage
- [ ] Eigener Ordner: `spiele/<kurzer-name>/index.html` – oder ein eigenes Repo (dann erreichbar unter `https://barbara-magdalena-mayer.github.io/<repo>/`; Rückweg und Figur mit voller Adresse)
- [ ] Bilder als eigene Dateien daneben (WebP), **nicht** in die HTML-Datei eingebettet
- [ ] Figur aus `bilder/barbara-figur.webp` einbauen (Pfad im Spiel: `../../bilder/barbara-figur.webp`): auf normalen Seiten den `bmm-figur`-Block vor `</body>` kopieren (z. B. aus `index.html`) – fest unten rechts in der Ecke wie ein Knopf (Figur 132 px hoch und ruhig, darunter das runde Logo barmagmay+ (`bilder/logo/barmagmay.svg`), das alle paar Sekunden hüpft; Platz am Seitenende frei), auf dem Handy am Seitenende; im Schulrechner oben rechts; in Spielen ohne Seitenscrollen unten rechts im Spielbereich – wenn dort Bedienelemente liegen (z. B. Nachtdienst: Hilfe oben rechts), links in der Mitte (`position:fixed;left:12px;top:50%`), auf dem Handy ausblenden

## 2. Im Spiel selbst
- [ ] Logo barmagmay+ als Browser-Symbol im Kopf: `<link rel="icon" href="https://barbara-magdalena-mayer.github.io/bilder/logo/barmagmay.svg" type="image/svg+xml">` und `apple-touch-icon.png` (aus einer bestehenden Seite kopieren)
- [ ] Ganz oben (direkt nach `<body>`) der Hinweis-Balken `bmm-probe` „Arbeitsprobe. Ein vereinfachtes Modell, um zu verstehen und Einblick zu bekommen. Es zeigt, was möglich ist. Keine Beratung, kein fertiges Produkt.“ – aus einem bestehenden Spiel kopieren
- [ ] `<meta name="robots" content="noindex">` im Kopf (Seite soll vorerst nicht auffindbar sein)
- [ ] Link „← Zurück zu den Arbeitsproben“ auf `../../arbeitsproben.html`
- [ ] Titel ohne Nummern aus fremden Curricula
- [ ] Lernziele spielerisch, für Anwendende (nicht für Lehrkräfte): Kasten „Das kannst du danach: x von y geschafft“ unter der Einleitung, Haken erscheinen pro geschaffter Stufe; dieselben Sätze in `ueber-mich.html` und `grundbegriffe.html`
- [ ] **Klares Ende**: Am Schluss steht der Ende-Kasten aus `spielende.js` (im Kopf `<script src="../../spielende.js"></script>`, am Ende `spielEnde(element, { neu: … })`). Er zeigt immer „↺ Neu beginnen“ und „← Zurück zu den Arbeitsproben“, im Lernpfad zusätzlich „Weiter mit Teil x“. Keine weiteren Knöpfe daneben, damit man sieht: Ich bin fertig.
- [ ] Titel als Frage oder Situation, in der sich eine Person angesprochen fühlt (kein Fantasiename); gleicher Titel in `<title>`, `<h1>` und allen drei Listen

## 3. Überall verlinken – alle drei Listen
- [ ] Bereich festlegen: **Handwerkliche Berufe** oder **Helfende Berufe** (oder „Für alle Berufe: KI“, dann nur in `ueber-mich.html`). Blick festlegen: Fachlernen, Didaktik, KI oder Digitale Bildung – steht vorne im Etikett.
- [ ] **`arbeitsproben.html`** (Arbeitsproben, früher Startseite) – kurz halten! Aufbau: Zwischenüberschrift „Helfende Berufe“ mit 2–3 Arbeiten, „Handwerkliche Berufe“ mit 2–3 Arbeiten, dann „Alles auf einen Blick“. Die neue Arbeit kommt mit „Neu ·“ und dunkler Karte an den Anfang ihres Bereichs; was dafür rausfällt, steht weiter in `ueber-mich.html`. Volle Adressen, Farben abwechseln.
- [ ] **`ueber-mich.html`** – eigener `<article class="work">`-Eintrag im richtigen Bereich, Etikett beginnt mit dem Blick, mit Form, Interaktion, Lernabsicht, KI
- [ ] **`grundbegriffe.html`** – Abschnitt „Die Arbeitsproben erklärt“, im richtigen Bereich, Buchstaben neu durchzählen
- [ ] Gegenprobe: Suche nach dem Namen eines bestehenden Spiels (z. B. `schulrechner`) – überall, wo es auftaucht, muss auch das neue Spiel stehen

- [ ] **`index.html`** (Startseite „Bildungswissenschaft und KI“): nur wenn die Arbeit zum Thema unter „Aktuell“ gehört

## Quellen
- [ ] Keine Positionspapiere, Verbandsumfragen oder Pressemitteilungen von Interessengruppen (Regel oben in `CLAUDE.md`)
- [ ] Jeder Link führt zum öffentlichen Original, keine Werbe- oder Verkaufsseiten (Regel oben in `CLAUDE.md`)

## 4. Testen vor dem Hochladen
- [ ] Alle Wege einmal bis zum Ende durchgespielt
- [ ] Handybreite (375 px): kein seitliches Scrollen
- [ ] Mit der Tastatur bedienbar
- [ ] Keine fehlenden Bilder, keine Fehlermeldungen

## 5. Nach dem Hochladen
- [ ] 1–2 Minuten warten, dann Arbeitsproben und Startseite neu laden (Strg + Shift + R) und das Spiel von dort aus öffnen
