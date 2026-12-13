/* Gemeinsame Begriffsliste aller Lesehilfen und Spiele (Barbaras Lernjournal).
   Neue Begriffe hier ergänzen: Frage (f), Erklärung (kurz), Beispiel (bsp), Datum, Herkunft, Kommt vor in (also).
   def + quelle: fachliche oder rechtliche Definition, sinngemäß, nur mit echter Quelle (Barbara: zum Vergleichen beim Üben mit anderen).
   mein: optional ein Satz von Barbara in ihren eigenen Worten (nur von ihr, nie erfinden). */
(function(){
const FRAGEN = {
  gehoert: "Wem gehört die Software?",
  daten:   "Wo liegen die Daten?",
  ki:      "Wie funktioniert die KI?",
  wechsel: "Kann man später wechseln?",
  weg:     "Wie kommt die Information an?",
  koennen: "Was muss ich können?",
  sicherung: "Wie ist abgesichert, was alle treffen kann?"
};
const B = {
  proprietaer: {wort:"proprietäre Software", f:"gehoert",
    kurz:"Software, die einer Firma gehört. Du darfst sie nutzen, wenn du dafür eine Erlaubnis kaufst. Hineinschauen und verändern darfst du nicht.",
    bsp:"Viele Programme in Kliniken sind proprietär. Wenn etwas fehlt, kann nur der Hersteller es ändern."},
  lizenz: {wort:"Lizenz", f:"gehoert",
    kurz:"Die Erlaubnis, eine Software zu nutzen, mit Regeln: wie viele Personen, wie lange, was man damit darf. Bei proprietärer Software kostet sie meist jedes Jahr Geld.",
    bsp:"Eine Pflegeschule zahlt pro Lehrkraft und Jahr für ihr Büroprogramm. Steigt der Preis, steigen die Kosten für alle."},
  quellcode: {wort:"Quellcode", f:"gehoert",
    kurz:"Der Bauplan eines Programms, geschrieben in einer Programmiersprache. Wer ihn lesen kann, sieht, was das Programm genau tut.",
    bsp:"In den Spielen zu Messwerten und Wunden liest du kleine Stücke Quellcode in Python.", also:["messwert","wunde"]},
  opensource: {wort:"Open Source", f:"gehoert",
    kurz:"Der Quellcode ist offen. Jede und jeder darf ihn lesen, verändern und weitergeben. Das regelt eine offene Lizenz. Open Source heißt nicht automatisch kostenlos: Einrichtung, Betrieb und Betreuung kosten trotzdem.",
    bsp:"Moodle, die Lernplattform vieler Schulen, ist Open Source. Eine Schule kann sie selbst betreiben oder einen Dienstleister bezahlen."},
  cloud: {wort:"Cloud", f:"daten",
    kurz:"Die Software läuft nicht auf deinem Gerät oder im eigenen Haus, sondern auf den Rechnern eines Anbieters. Du greifst über das Internet darauf zu.",
    bsp:"Du öffnest die Dokumentation im Browser. Die Daten liegen dann in einem Rechenzentrum des Anbieters, vielleicht in einem anderen Land."},
  rechenzentrum: {wort:"eigenes Rechenzentrum", f:"daten",
    kurz:"Die Klinik betreibt die Rechner selbst, im eigenen Haus oder bei einem Dienstleister ihrer Wahl. Fachleute sagen auch „On-Premises“, also „im Haus“. Dafür braucht sie eigenes Fachpersonal.",
    bsp:"Fällt ein Rechner aus, kümmert sich die IT-Abteilung der Klinik, nicht ein Anbieter irgendwo auf der Welt."},
  dsgvo: {wort:"DSGVO", f:"daten",
    kurz:"Die Datenschutz-Grundverordnung der EU. Sie regelt, wer personenbezogene Daten wie verarbeiten darf. Gesundheitsdaten sind dort besonders geschützt. Daten in Länder außerhalb der EU zu geben, ist nur unter strengen Bedingungen erlaubt.",
    bsp:"Ein Pflegebericht enthält Gesundheitsdaten. Wo er gespeichert wird, ist deshalb keine Nebensache.", also:["ueberleitung","darf-das-in-den-chat"]},
  souveraenitaet: {wort:"digitale Souveränität", f:"daten",
    kurz:"Selbst entscheiden können: welche Software man nutzt, wo die Daten liegen und ob man später wechseln kann. Das Gegenteil ist Abhängigkeit.",
    bsp:"Eine Klinik ist souverän, wenn sie ihre Daten jederzeit mitnehmen und den Anbieter wechseln könnte, auch wenn sie es nicht tut."},
  modell: {wort:"KI-Modell", f:"ki",
    kurz:"Das, was beim Lernen einer KI herauskommt: ein großes Rechenwerk, das aus Beispielen Muster gelernt hat. Es sagt voraus, was wahrscheinlich passt. Es kann sich dabei irren.",
    bsp:"Im Spiel „Wie lernt eine Maschine?“ siehst du, wie aus Beispielen eine Regel entsteht.", also:["ueberleitung","maschine"]},
  trainingsdaten: {wort:"Trainingsdaten", f:"ki",
    kurz:"Die Beispiele, aus denen ein KI-Modell gelernt hat. Was darin fehlt oder schief ist, steckt später auch im Modell.",
    bsp:"Lernt eine KI nur aus Berichten über junge Menschen, schätzt sie ältere Menschen schlechter ein."},
  openweight: {wort:"Open Weight", f:"ki",
    kurz:"Das fertig trainierte Modell wird veröffentlicht, also seine „Gewichte“, die gelernten Zahlen. Wie es trainiert wurde und mit welchen Daten, bleibt verborgen. Man kann es nutzen, aber nicht vollständig nachprüfen.",
    bsp:"Ein Hersteller nennt sein Modell „offen“. Fragst du nach den Trainingsdaten, heißt es: geheim. Dann ist es Open Weight, nicht Open Source."},
  lockin: {wort:"Anbieterabhängigkeit", f:"wechsel",
    kurz:"Man kommt von einem Anbieter kaum noch los: Die Daten stecken in seinem Format, alle sind an sein Programm gewöhnt, ein Wechsel wäre teuer. Fachleute sagen auch „Lock-in“, also „eingeschlossen“.",
    bsp:"Der Hersteller erhöht die Preise. Die Klinik zahlt, weil ein Wechsel noch teurer wäre."},
  standard: {wort:"offene Standards", f:"wechsel",
    kurz:"Öffentlich beschriebene Formate und Regeln, wie Daten gespeichert und ausgetauscht werden. Jedes Programm darf sie nutzen. Dann kann man Daten von einem Programm ins andere mitnehmen.",
    bsp:"Kommen die Werte vom Zuckersensor nur in einer einzigen App an, fehlt ein offener Standard.", also:["ueberleitung","zucker"]}
};
const SPIELE = {
  messwert:{t:"Messwerte in der Pflegedokumentation", u:"../messwert/"},
  wunde:{t:"Wunden messen und dokumentieren", u:"../wunde/"},
  "darf-das-in-den-chat":{t:"Darf das in den Chat?", u:"../darf-das-in-den-chat/"},
  maschine:{t:"Wie lernt eine Maschine?", u:"../maschine/"},
  zucker:{t:"Blutzucker-Sensor auf der Haut", u:"../zucker/"},
  ueberleitung:{t:"Was kommt beim Pflegedienst an?", u:"../ueberleitung/"},
  lesehilfe:{t:"Lesehilfe 1: Wem gehört die Software?", u:"../lesehilfe/"}
};

/* Aus „Person X und der digitale Überleitungsbogen“ (November 2026) */
const UEB = {datum:"November 2026", herkunft:"Spiel Überleitungsbogen"};
Object.assign(B, {
  feld: Object.assign({wort:"Feld und Formular", f:"weg",
    kurz:"Ein digitales Formular besteht aus Feldern. Jedes Feld hat einen Namen und nimmt eine bestimmte Art von Angabe auf. Was in kein Feld passt, wird oft nicht aufgeschrieben.",
    bsp:"Im Überleitungsbogen gibt es das Feld „Unterstützungsbedarf“. Ein Wunsch wie „nur kurz erinnern, sonst selbst entscheiden“ hat dort keinen eigenen Platz.", also:["ueberleitung"]}, UEB),
  auswahl: Object.assign({wort:"Auswahlliste und Freitext", f:"weg",
    kurz:"Bei einer Auswahlliste kreuzt du einen vorgegebenen Eintrag an. Das geht schnell und der Computer kann es sortieren. Im Freitextfeld schreibst du eigene Worte. Das ist genauer, kostet aber Zeit und wird leichter überlesen.",
    bsp:"„Tagesstruktur“ ist schnell angekreuzt. „Kurze Erinnerung ans Frühstück“ müsste jemand ins kleine Freitextfeld schreiben.", also:["ueberleitung"]}, UEB),
  strukturiert: Object.assign({wort:"strukturierte und unstrukturierte Daten", f:"weg",
    kurz:"Strukturierte Daten haben eine feste Form, zum Beispiel ein angekreuzter Eintrag oder eine Zahl mit Einheit. Der Computer kann sie zählen, sortieren und weitergeben. Unstrukturierte Daten sind freier Text. Den versteht vor allem ein Mensch.",
    bsp:"Ein Messwert wie 36,8 °C ist strukturiert. Ein Satz aus dem Gespräch mit Person X ist unstrukturiert.", also:["ueberleitung","messwert"]}, UEB),
  schnittstelle: Object.assign({wort:"Schnittstelle", f:"weg",
    kurz:"Die Stelle, an der zwei Programme Daten austauschen. Sie legt fest, welche Felder hinübergehen und wie. Was die Schnittstelle nicht vorsieht, kommt beim anderen Programm nicht oder nur versteckt an.",
    bsp:"Das Programm der Klinik schickt den Bogen an das Programm des Pflegedienstes. Dort erscheint in der Übersicht nur das angekreuzte Feld.", also:["ueberleitung","zucker"]}, UEB)
});

/* Aus Barbaras Master Bildungswissenschaft, Hausarbeit zu KI-gestützter Fallarbeit (November 2026) */
const MA = {datum:"November 2026", herkunft:"Master Bildungswissenschaft, Hausarbeit"};
Object.assign(B, {
  generativeki: Object.assign({wort:"generative KI", f:"ki",
    kurz:"KI, die neue Inhalte erzeugt: Texte, Bilder oder Töne. Sie setzt aus gelernten Mustern etwas zusammen, das wahrscheinlich passt. Das klingt oft richtig, auch wenn es falsch ist.",
    bsp:"Du fragst nach Maßnahmen bei Atemnot, und die KI schreibt eine flüssige Liste. Ob sie stimmt, musst du selbst prüfen.", also:["ueberleitung"]}, MA),
  chatbot: Object.assign({wort:"Chatbot", f:"ki",
    kurz:"Ein Programm, mit dem man sich in Sätzen unterhält, wie in einem Chat. Viele Chatbots arbeiten heute mit generativer KI.",
    bsp:"Ein Chatbot auf der Lernplattform beantwortet Fragen zum Pflegeprozess, auch spät am Abend.", also:["darf-das-in-den-chat"]}, MA),
  llm: Object.assign({wort:"Sprachmodell (LLM)", f:"ki",
    kurz:"LLM steht für Large Language Model, großes Sprachmodell. Es hat aus sehr vielen Texten gelernt, welches Wort wahrscheinlich als Nächstes kommt. Darauf beruhen die bekannten Chatbots.",
    bsp:"Das Sprachmodell weiß nicht, wie es Person X geht. Es berechnet nur, welche Antwort zu deiner Frage passt.", also:["maschine"]}, MA),
  prompt: Object.assign({wort:"Prompt", f:"ki",
    kurz:"Die Eingabe, mit der du einer KI sagst, was sie tun soll. Wie genau du fragst, verändert die Antwort.",
    bsp:"„Fasse zusammen“ ergibt etwas anderes als „Nenne nur, was im Bericht steht, und markiere, was fehlt“."}, MA),
  leitplanken: Object.assign({wort:"Leitplanken (Guardrails)", f:"ki",
    kurz:"Regeln, die eine KI begrenzen. Beim Lernen kann das heißen: Die KI gibt keine fertige Lösung, sondern Hinweise und Rückfragen, damit du selbst denkst.",
    bsp:"Eine Studie mit Schülerinnen und Schülern zeigte: Wer ohne Leitplanken mit KI übte, schnitt später in der Prüfung ohne KI schlechter ab."}, MA),
  kikompetenz: Object.assign({wort:"KI-Kompetenz", f:"koennen",
    kurz:"Die Fähigkeit, KI zu verstehen, kritisch zu bewerten, sinnvoll mit ihr zusammenzuarbeiten und sie als Werkzeug zu nutzen. Einrichtungen, die KI einsetzen, müssen nach der EU-KI-Verordnung etwas dafür tun.",
    bsp:"Du merkst, dass die KI aus dem Wort „Tagesstruktur“ einen ganzen Tagesplan erfunden hat, und widersprichst mit Begründung. Das ist KI-Kompetenz.", also:["ueberleitung","darf-das-in-den-chat","lesehilfe"]}, MA)
});

/* Aus dem Lernpfad „Lernen am Optimum: Digitale Bildung“ (Lernplattform und Lerneinheit, November 2026) */
const LP = {datum:"November 2026", herkunft:"Lernpfad Digitale Bildung"};
Object.assign(B, {
  scorm: Object.assign({wort:"SCORM", f:"wechsel",
    kurz:"Eine Regel, wie man eine Lerneinheit verpackt: als ZIP-Datei mit festem Aufbau. Dann läuft sie in fast jeder Lernplattform, zum Beispiel in Moodle oder ILIAS. Die Einheit meldet der Plattform dabei, ob du angefangen hast, wie viele Punkte du hast und ob du fertig bist. SCORM ist alt, aber noch weit verbreitet.",
    bsp:"Eine Lerneinheit zur Außenwand wird als SCORM-Paket hochgeladen. Die Plattform zeigt danach: bestanden, 75 Punkte.", also:["klassenbuch","baukasten","uwert"]}, LP),
  xapi: Object.assign({wort:"xAPI", f:"weg",
    kurz:"Der jüngere Nachfolger von SCORM. Eine Lerneinheit schickt kurze Sätze über das Lernen an einen Datenspeicher, nach dem Muster „Wer – tat was – womit“. Das geht auch außerhalb einer Lernplattform, zum Beispiel aus einer App oder einem Spiel. Der Name steht für Experience API, also Schnittstelle für Lernerfahrungen.",
    bsp:"Aus einem Lernspiel kommt die Meldung: „Die Auszubildende hat die Wundgröße gemessen.“ Der Datenspeicher sammelt solche Sätze aus vielen Quellen.", also:["baukasten"]}, LP),
  cmi5: Object.assign({wort:"cmi5", f:"weg",
    kurz:"Regeln, die xAPI und Lernplattform zusammenbringen. xAPI sagt nur, wie die Sätze über das Lernen aussehen. cmi5 legt zusätzlich fest, wie die Plattform eine Einheit startet, wer gerade lernt und wann eine Einheit als geschafft gilt. Das hat früher SCORM erledigt. Wer heute neue Lerneinheiten baut, soll eher cmi5 nutzen.",
    bsp:"Eine Lernplattform startet eine Einheit nach cmi5. Die Einheit meldet ihre Ergebnisse dann als xAPI-Sätze zurück.", also:["baukasten"]}, LP)
});
Object.assign(SPIELE, {
  klassenbuch:{t:"Wie Lernplattform und Lerneinheit miteinander sprechen", u:"../klassenbuch/"},
  baukasten:{t:"Wie baut man eine Lerneinheit?", u:"../baukasten/"},
  uwert:{t:"Deine Wand verliert Wärme. Wie viel?", u:"../../bauphysik-u-wert/"}
});

/* Schwierige Wörter zur sozialen Sicherung (Dezember 2026), in eigenen Worten */
const SOZ = {datum:"Dezember 2026", herkunft:"Prinzipien sozialer Sicherung"};
Object.assign(B, {
  solidarprinzip: Object.assign({wort:"Solidarprinzip", f:"sicherung",
    kurz:"Alle zahlen nach ihrem Einkommen in eine gemeinsame Kasse ein. Wer krank wird oder Pflege braucht, bekommt, was nötig ist, unabhängig davon, wie viel eingezahlt wurde. Gesunde tragen Kranke mit, Jüngere Ältere. Das lässt sich lesen als: Das Risiko trägt die Gemeinschaft, nicht die einzelne Person.",
    bsp:"Eine Person mit kleinem Einkommen zahlt einen kleinen Beitrag. Wird sie schwer krank, übernimmt die Krankenkasse die nötige Behandlung trotzdem."}, SOZ),
  aequivalenzprinzip: Object.assign({wort:"Äquivalenzprinzip", f:"sicherung",
    kurz:"Das Gegenmodell zum Solidarprinzip: Der Beitrag richtet sich nach dem persönlichen Risiko und dem gewählten Schutz, nicht nach dem Einkommen. Wer älter ist oder Vorerkrankungen hat, zahlt in der privaten Krankenversicherung in der Regel mehr.",
    bsp:"Zwei Personen mit gleichem Einkommen zahlen unterschiedlich viel, weil eine Person älter ist und mehr Leistungen gewählt hat."}, SOZ),
  subsidiaritaet: Object.assign({wort:"Subsidiaritätsprinzip (Subsidiarität)", f:"sicherung",
    kurz:"Hilfe kommt von der kleinsten Stelle, die sie leisten kann: erst die Person selbst, dann Familie oder nahe Gruppen. Der Staat greift erst ein, wenn das nicht reicht. Hilfe zur Selbsthilfe hat Vorrang.",
    bsp:"Eine Person braucht Unterstützung im Alltag. Zuerst wird geschaut, was sie selbst und ihre Familie leisten können. Erst wenn das nicht reicht, kommen staatliche Leistungen dazu."}, SOZ),
  sachleistung: Object.assign({wort:"Sachleistungsprinzip (Sachleistung)", f:"sicherung",
    kurz:"Die Person bekommt die Leistung selbst, nicht Geld dafür. Sie zeigt die Versichertenkarte und muss nicht in Vorleistung gehen. Abgerechnet wird zwischen Krankenkasse und der Stelle, die behandelt oder pflegt.",
    bsp:"In der Praxis reicht die Versichertenkarte. Die Rechnung geht an die Krankenkasse, nicht an die Person."}, SOZ),
  bedarfsdeckung: Object.assign({wort:"Bedarfsdeckungsprinzip", f:"sicherung",
    kurz:"Anspruch besteht auf Leistungen, die ausreichend, zweckmäßig und wirtschaftlich sind und das Maß des Notwendigen nicht überschreiten. Mehr als das medizinisch Notwendige muss die Gemeinschaft nicht zahlen.",
    bsp:"Ein Hilfsmittel wird übernommen, wenn es nötig ist und seinen Zweck erfüllt. Eine teurere Ausführung ohne zusätzlichen Nutzen muss die Person selbst zahlen."}, SOZ),
  selbstverwaltung: Object.assign({wort:"Selbstverwaltung", f:"sicherung",
    kurz:"Krankenkassen verwalten sich selbst, statt dass ein Ministerium alles entscheidet. Versicherte und die Arbeitgeberseite wählen ihre Vertretungen in den Sozialwahlen und entscheiden in Gremien mit, wie Regeln konkret aussehen.",
    bsp:"Bei der Sozialwahl stimmt eine Person darüber ab, wer in ihrer Krankenkasse mitentscheidet."}, SOZ),
  umlageverfahren: Object.assign({wort:"Umlageverfahren", f:"sicherung",
    kurz:"Die Beiträge von heute zahlen die Leistungen von heute. Es wird kein Geld für später angespart. Das funktioniert, solange genug Personen einzahlen; wird die Bevölkerung älter, gerät das Verfahren unter Druck.",
    bsp:"Die Beiträge der arbeitenden Personen in diesem Monat zahlen die Renten und Behandlungen in diesem Monat."}, SOZ),
  sozialstaatsprinzip: Object.assign({wort:"Sozialstaatsprinzip", f:"sicherung",
    kurz:"Der Staat soll soziale Sicherheit und Gerechtigkeit mitgestalten, damit ein menschenwürdiges Leben möglich ist. Das steht im Grundgesetz und lässt sich lesen als Auftrag: Niemand soll bei Krankheit, Alter oder Pflegebedürftigkeit allein gelassen werden.",
    bsp:"Wird eine Person pflegebedürftig und reicht das eigene Geld nicht, gibt es Leistungen der Pflegeversicherung und notfalls weitere Hilfe."}, SOZ)
});

/* Fachliche oder rechtliche Definitionen mit Quelle (sinngemäß, nicht wörtlich) */
const DEF = {
 "opensource": {
  "def": "Software, deren Quellcode frei zugänglich ist und deren Lizenz erlaubt, sie zu nutzen, zu untersuchen, zu verändern und weiterzugeben, auch in veränderter Form, ohne bestimmte Personen, Gruppen oder Einsatzbereiche auszuschließen.",
  "quelle": {
   "t": "Open Source Initiative: The Open Source Definition",
   "u": "https://opensource.org/osd"
  }
 },
 "openweight": {
  "def": "Ein KI-System gilt nach der Open Source AI Definition 1.0 nur dann als Open Source, wenn neben den Gewichten auch der Code und ausreichend genaue Informationen über die Trainingsdaten frei verfügbar sind. Modelle, bei denen nur die Gewichte frei sind, erfüllen diese Definition nicht. Sie werden meist als Open Weight bezeichnet.",
  "quelle": {
   "t": "Open Source Initiative: The Open Source AI Definition 1.0 (2024)",
   "u": "https://opensource.org/ai/open-source-ai-definition"
  }
 },
 "kikompetenz": {
  "def": "Die Fähigkeiten, Kenntnisse und das Verständnis, die es Anbietern, Betreibern und Betroffenen ermöglichen, KI-Systeme sachkundig einzusetzen und sich der Chancen und Risiken von KI und möglicher Schäden bewusst zu werden (Art. 3 Nr. 56). In der Bildungsforschung: Fähigkeiten, mit denen Menschen KI kritisch bewerten, mit KI kommunizieren und zusammenarbeiten und KI als Werkzeug nutzen (Long & Magerko, 2020).",
  "quelle": {
   "t": "KI-Verordnung (EU) 2024/1689, Artikel 3; dazu Long & Magerko (2020): What is AI Literacy? Competencies and Design Considerations. DOI: 10.1145/3313831.3376727",
   "u": "https://ai-act-service-desk.ec.europa.eu/de/ai-act/article-3"
  }
 },
 "trainingsdaten": {
  "def": "Daten, die verwendet werden, um ein KI-System zu trainieren, indem seine lernbaren Parameter angepasst werden (Art. 3 Nr. 29).",
  "quelle": {
   "t": "KI-Verordnung (EU) 2024/1689, Artikel 3",
   "u": "https://ai-act-service-desk.ec.europa.eu/de/ai-act/article-3"
  }
 },
 "modell": {
  "def": "Die KI-Verordnung definiert vor allem das KI-System: ein maschinengestütztes System, das in unterschiedlichem Grad selbstständig arbeitet und aus seinen Eingaben ableitet, wie es Ausgaben wie Vorhersagen, Inhalte, Empfehlungen oder Entscheidungen erzeugt (Art. 3 Nr. 1). Das KI-Modell ist der gelernte Kern eines solchen Systems.",
  "quelle": {
   "t": "KI-Verordnung (EU) 2024/1689, Artikel 3",
   "u": "https://ai-act-service-desk.ec.europa.eu/de/ai-act/article-3"
  }
 },
 "cloud": {
  "def": "Ein Modell, das bei Bedarf über ein Netzwerk Zugriff auf einen gemeinsamen Vorrat an Rechenressourcen gibt, etwa Server, Speicher und Anwendungen, die schnell bereitgestellt und wieder freigegeben werden können, mit wenig Aufwand für die Nutzenden.",
  "quelle": {
   "t": "NIST Special Publication 800-145: The NIST Definition of Cloud Computing (2011)",
   "u": "https://csrc.nist.gov/pubs/sp/800/145/final"
  }
 },
 "scorm": {
  "def": "Sharable Content Object Reference Model: eine Sammlung von E-Learning-Standards, die die ADL Initiative im Jahr 2000 veröffentlicht hat. Sie regelt, wie Lerninhalte über ein gemeinsames Datenmodell und eine Schnittstelle mit der Lernplattform sprechen, wie sie als Paket von einem System ins andere wandern, wie sie beschrieben werden, damit man sie wiederverwenden kann, und in welcher Reihenfolge sie angeboten werden. Für neue Lerneinheiten empfiehlt die ADL heute xAPI und cmi5.",
  "quelle": {
   "t": "ADL Initiative: SCORM",
   "u": "https://adlnet.gov/past-projects/scorm"
  }
 },
 "xapi": {
  "def": "Eine Spezifikation der ADL Initiative, die Lernleistungen über den ganzen Lernweg hinweg erfasst. Sie entstand im Projekt Tin Can und ist seit 2023 als IEEE 9274.1.1-2023 ein veröffentlichter Standard (auch xAPI 2.0 genannt).",
  "quelle": {
   "t": "ADL Initiative: xAPI Officially Becomes a Published IEEE Standard (2023)",
   "u": "https://adlnet.gov/news/2023/11/22/xAPI-Officially-Becomes-a-Published-IEEE-Standard"
  }
 },
 "cmi5": {
  "def": "Eine Spezifikation zum Verpacken und Ausliefern von Lerninhalten, 2015 von der AICC und der ADL Initiative als Alternative zu SCORM geschaffen. cmi5 baut auf xAPI auf und ergänzt Regeln für Start, Anmeldung, Sitzung, Rückmeldung und Kursaufbau zwischen Lernplattform und Inhalt.",
  "quelle": {
   "t": "ADL Initiative: cmi5 Specification",
   "u": "https://adlnet.gov/projects/cmi5-specification"
  }
 },
 "dsgvo": {
  "def": "Verordnung (EU) 2016/679 zum Schutz natürlicher Personen bei der Verarbeitung personenbezogener Daten. Gesundheitsdaten gehören nach Art. 9 zu den besonderen Kategorien, deren Verarbeitung grundsätzlich verboten und nur ausnahmsweise erlaubt ist.",
  "quelle": {
   "t": "Datenschutz-Grundverordnung, Artikel 9",
   "u": "https://dsgvo-gesetz.de/art-9-dsgvo/"
  }
 }
};
Object.keys(DEF).forEach(k => { if (B[k]) Object.assign(B[k], DEF[k]); });
const HERKUNFT_STD = {datum:"November 2026", herkunft:"Lesehilfe 1"};
Object.keys(B).forEach(k => { B[k] = Object.assign({}, HERKUNFT_STD, B[k]); });
window.BEGRIFFE = {FRAGEN, B, SPIELE};
})();
