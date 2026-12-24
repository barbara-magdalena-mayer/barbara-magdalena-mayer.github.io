**Wort „Verstehbarkeit“ (Barbara, 19.12.2026):** Nur im Sinn von Antonovsky (Kohärenzgefühl, Salutogenese) verwenden. Für Textverständlichkeit „Verständlichkeit“ oder „Erkennbarkeit der Anforderung“ schreiben. Adressen und ids wie `lernfall/verstehbar-schreiben.html` und `#verstehbar` bleiben, damit Links nicht brechen.

# Regeln für diese Seite

Gilt für jede KI, die hier arbeitet. Änderungen nur auf ausdrücklichen Auftrag von Barbara.

## Wofür die Seite steht
- Sachliches wissenschaftliches Profil zur Pflegebildung. Startseite: Profil, Forschungsinteresse, drei Lernspiele in Weiterentwicklung, Literatur, Beiträge, Material.
- Frühere Prototypen liegen im Spielzimmer (`spielzimmer/`), mit Datum und dem Vermerk „nicht erprobt“. Neue Prototypen kommen ins Spielzimmer, nicht auf die Startseite.
- Ton: sachlich, klar, ehrlich. Den Stand benennen und nichts größer darstellen, als es ist. Keine Erprobung oder Wirkung behaupten, die es nicht gibt.
- **Zwei Arten von Seiten (Barbara, 19.12.2026):** Neben den sachlichen Seiten gibt es persönliche, spielerische Seiten (z. B. Spielzimmer, Ideenlandkarte, Fürsorge-Ecke in der Ankerbucht, Workbooks). Sie dürfen verspielt gestaltet sein, müssen aber immer professionell wirken und sich immer auf benannte Theorien mit Quelle stützen. Eine fachkundige Person soll sehen: Hier ist jemand noch unterwegs, weiß aber schon, wie es geht. „Persönlich“ heißt eigene Projekte und eigene Gestaltung, nicht Lebensgeschichte (siehe „Angaben zur Person“).

## Angaben zur Person
- Nur: Bildungswissenschaftlerin, ohne Abschlussangabe (kein B. A., kein Master; Barbara, 20.12.2026: „geht keinem was an, kann ja jemand fragen“). Krankenschwester und Pflegebildung nicht hervorheben.
- Nichts darüber hinaus. Keine Angaben zu Ausbildungsweg, Prüfungen oder Arbeiten, keine Hochschulnamen, keine Lebensgeschichte, keine privaten Pfade oder Dateinamen.
- Keine Abschlussarbeit nennen oder verlinken.
- Zu Rechten, Lizenzen und Verkauf steht nichts auf der Seite, solange Barbara nichts anderes sagt.

## Quellen und Links
- Nur wissenschaftliche Quellen: Bücher, Fachartikel, Studien. Gesetze und Leitlinien nur dort, wo ein Beitrag sie erklärt.
- Keine Positionspapiere, Umfragen oder Pressemitteilungen von Verbänden, Firmen und Interessengruppen.
- Immer die frei zugängliche Originalquelle verlinken (Verlag, DOI, Behörde, Hochschule). Nie Werbe- oder Anbieterseiten.
- Tote Links werden durch ein frei zugängliches Original ersetzt oder entfernt. Dann steht nur der Titel da.
- Keine Quelle löschen, ohne Barbara zu nennen, was entfernt wurde.

## Theorie und Forschung
- Theorierahmen: Interaktionistische Pflegedidaktik (Darmann-Finck, 2010).
- Forschungsinteresse: Lautes Denken beim Lernen mit fallbasierten Lernspielen in der Pflegeausbildung. Stand: Ideenskizze, in Planung. Es gibt noch keine Erhebung.

## Gestaltung (Barbara, 20.12.2026)
- Farben: vor allem blasses, frisches Himbeer-Rosé, dazu ein Hauch blasses Salbeigrün und feine Goldlinien; edel, nicht weiß-blass, aber auch nicht zu grün (Barbara, 20.12.2026). Startseite hat eigenen Stil im `<style>`; die sachlichen Seiten laden zusätzlich `atelier.css` (nach dem eigenen Stil, kurz vor `</head>`). Der Kopf einer Seite (Überschrift mit Einleitung) bekommt die Klasse `atelier-kopf` für das rosé Band mit Goldrahmen. Neue sachliche Seiten bekommen diese Zeile auch. Spiele, Lernfälle, Landkarte, Spielebucht und Ankerbucht behalten ihr eigenes Aussehen.

- Anrede (Barbara, 20.12.2026): Lernspiele duzen bewusst. Einzelne Prototypen bekommen einen du/Sie-Schalter (zuerst „Ein Satz, vier Bedeutungen“: Wörterbuch MAP im letzten Script, Dialoge in .bub und Antwortsätze in .opts bleiben unverändert). Berufliche Texte (LinkedIn, Beiträge) siezen. Klare Sprache heißt nicht duzen.

## Wie die Website wächst (Barbara, 24.12.2026)
- Einstieg (Barbara, 24.12.2026): erste Tür im Flur (`einstieg/`). Spielerisch und warm, „als ob man von Kindesbeinen an gute, ehrliche und offene Eltern gehabt hätte“: kein Theorie-Anspruch im Vordergrund, Theorien nur leise als Herkunft genannt. Darunter `einstieg/theorien/` („Wer hat sich das ausgedacht?“): Ideen freundlich erklärt, nach Jahren, mit „Hat gelernt von“ und „Danach weitergedacht haben“. Neue Theorien auf der Website dort ergänzen.
- „Mein GitHub wächst mit mir“: Barbaras Theorien und Erkenntnisse werden zu **Spielen und Handreichungen** verarbeitet. Keine Rohdateien, Notizen oder Studienunterlagen ins Repository.
- Prüfungsarbeiten (A1, A3, A4) und ihre Kerngedanken erst nach der Bewertung verarbeiten.

## Technik
- Beim Einbinden oder Ändern eines Spiels `CHECKLISTE.md` abarbeiten.
- `CITATION.cff` liegt im Hauptordner. Eine DOI wird erst nachgetragen, wenn sie vorhanden ist.

## Startseite und Online-Stellen (Barbara, 24.12.2026)
- Erst fragen, dann online stellen: Änderungen nur lokal bauen, Vorschau zeigen, erst nach Barbaras Ja mergen.
- Die Startseite stellt Barbara nicht vor. Der Leser muss nicht wissen, wer sie ist und warum sie das macht. Die Seite nimmt jemanden ohne Vorwissen an die Hand und fängt klein an. Pitch und Profiltexte gehören nach Über mich, LinkedIn und Instagram, nicht auf die Startseite.

## Weihnachtsfigur (24.12.2026)
- Bis Januar zeigt die Figur das runde Weihnachtsporträt bilder/barbara-weihnacht.webp. Zurück: in allen HTML-Dateien barbara-weihnacht.webp durch barbara-figur.webp ersetzen (nach Barbaras Ja).
