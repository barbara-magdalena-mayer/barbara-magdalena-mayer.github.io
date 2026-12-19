/* Blog: alle Beiträge an einer Stelle.
   Neuer Beitrag = ein neuer Eintrag hier. Sortiert wird automatisch nach Datum (neuestes zuerst).
   datum: Tag der Veröffentlichung (JJJJ-MM-TT). Der Beitrag bleibt danach so stehen, wie er war.
   links: optionale Zusatzknöpfe (PDF, Spiel). */
window.BEITRAEGE = [
  {
    datum: "2026-12-14",
    titel: "Lesbar heißt noch nicht fair",
    art: "Sprache · Verständlichkeit",
    kurz: "Was Lesbarkeitsindizes zeigen können und was nicht: Ein guter Wert heißt noch nicht, dass eine Aufgabe fair ist.",
    url: "https://barbara-magdalena-mayer.github.io/artikel/lesbar-heisst-noch-nicht-fair/",
    links: [
      { text: "Zur Insel Verständlich schreiben", url: "https://barbara-magdalena-mayer.github.io/lernfall/verstehbar-schreiben.html" }
    ]
  },
  {
    datum: "2026-12-11",
    titel: "Tun, bevor man es kann",
    art: "Didaktik · Lernen am Optimum",
    kurz: "Wie ich Lernorte für Aufgaben baue, die man schon tun muss, bevor man sie kann. Mit meinen Leitfragen und einem Beispiel.",
    url: "https://barbara-magdalena-mayer.github.io/artikel/tun-bevor-man-es-kann/"
  },
  {
    datum: "2026-11-12",
    titel: "Deine berufsbildende Schule will KI nutzen. Was ist erlaubt?",
    art: "Digitale Bildung · Handreichung",
    kurz: "Datenschutz, Schweigepflicht und KI-Regeln an berufsbildenden Schulen, mit Pflege als Beispiel.",
    url: "https://barbara-magdalena-mayer.github.io/artikel/ki-an-der-berufsbildenden-schule/",
    links: [
      { text: "PDF herunterladen", url: "https://barbara-magdalena-mayer.github.io/artikel/ki-an-der-berufsbildenden-schule/ki-an-der-berufsbildenden-schule.pdf", download: true },
      { text: "Zum Spiel", url: "https://barbara-magdalena-mayer.github.io/spiele/darf-das-in-den-chat/" }
    ]
  },
  {
    datum: "2026-10-15",
    titel: "Die Idee hinter meinen Lernfällen",
    art: "Didaktik · Lernen am Optimum",
    kurz: "Handlungsoptimum und Lernoptimum am Lernfall „Nachtdienst, Zimmer 14“.",
    url: "https://barbara-magdalena-mayer.github.io/artikel/optimum-zwei-seiten/",
    links: [
      { text: "Zum Spiel", url: "https://barbara-magdalena-mayer.github.io/lernen-am-optimum.html" }
    ]
  },
  {
    datum: "2026-10-08",
    titel: "Acht Schritte für schwere Tage im Beruf",
    art: "Handreichung · Fürsorge-Kompass",
    kurz: "Die eigene psychische Gesundheit im Pflegeberuf stärken, mit dem Fürsorge-Kompass.",
    url: "https://barbara-magdalena-mayer.github.io/artikel/psychische-gesundheit-im-pflegeberuf/",
    links: [
      { text: "PDF herunterladen", url: "https://barbara-magdalena-mayer.github.io/artikel/psychische-gesundheit-im-pflegeberuf/psychische-gesundheit-im-pflegeberuf.pdf", download: true },
      { text: "Zum Spiel", url: "https://barbara-magdalena-mayer.github.io/fuersorge-kompass.html" }
    ]
  }
];

(function () {
  var MONATE = ["Januar","Februar","März","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"];
  function datumText(d) { var t = d.split("-"); return parseInt(t[2], 10) + ". " + MONATE[parseInt(t[1], 10) - 1] + " " + t[0]; }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
  function zeichne(ziel) {
    var max = parseInt(ziel.getAttribute("data-blog") || "0", 10);
    var liste = window.BEITRAEGE.slice().sort(function (a, b) { return a.datum < b.datum ? 1 : -1; });
    if (max > 0) liste = liste.slice(0, max);
    ziel.innerHTML = "";
    liste.forEach(function (b) {
      var art = el("article", "beitrag");
      var kopf = el("p", "beitrag-datum");
      var zeit = el("time", "", datumText(b.datum)); zeit.setAttribute("datetime", b.datum);
      kopf.appendChild(zeit); kopf.appendChild(document.createTextNode(" · " + b.art));
      var h = el("h3"); var a = el("a", "", b.titel); a.href = b.url; h.appendChild(a);
      art.appendChild(kopf); art.appendChild(h); art.appendChild(el("p", "", b.kurz));
      var knoepfe = el("div", "dls");
      var lesen = el("a", "dl", "Lesen"); lesen.href = b.url; knoepfe.appendChild(lesen);
      (b.links || []).forEach(function (l) { var x = el("a", "dl", l.text); x.href = l.url; if (l.download) x.setAttribute("download", ""); knoepfe.appendChild(x); });
      art.appendChild(knoepfe);
      ziel.appendChild(art);
    });
  }
  function los() { Array.prototype.forEach.call(document.querySelectorAll("[data-blog]"), zeichne); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", los); else los();
})();
