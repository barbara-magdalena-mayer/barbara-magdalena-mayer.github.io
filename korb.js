/* Grundlagen-Korb (Barbara, 29.11.2026): Spielewelt zum Einsammeln.
   Auf einer Seite: <div data-korb="henderson peplau optimum"></div> zeigt die passenden Grundlagen.
   Wer eine Grundlage öffnet, sammelt sie ein (Häkchen). Gespeichert nur im eigenen Browser (localStorage "korb-v1").
   Auf grundbegriffe.html: <div data-korb="alle"></div> zeigt den ganzen Korb; Abschnitte, die man liest, werden eingesammelt. */
(function(){
  var U='https://barbara-magdalena-mayer.github.io/';
  var G=U+'grundbegriffe.html';
  var ITEMS={
    lernorte:{t:'Digitale dritte Lernorte',s:'Was ich baue',u:G+'#t1',a:'t1'},
    ki:{t:'Eine KI, die irren darf',s:'Das Plus ist die KI',u:G+'#t1c',a:'t1c'},
    theorie:{t:'Was ist eine Pflegetheorie?',s:'Kurz erklärt',u:G+'#t2',a:'t2'},
    henderson:{t:'Henderson',s:'Kraft · Wille · Wissen',u:G+'#t3',a:'t3'},
    kww:{t:'Kraft · Wille · Wissen',s:'Für beide Seiten',u:G+'#t4',a:'t4'},
    peplau:{t:'Peplau',s:'Beziehung in Phasen',u:G+'#t6',a:'t6'},
    optimum:{t:'Lernen am Optimum',s:'Gut handeln, in deinem Tempo',u:G+'#t7',a:'t7'},
    zweiseiten:{t:'Die Idee hinter meinen Lernfällen',s:'Handlungs- und Lernoptimum',u:U+'artikel/optimum-zwei-seiten/'},
    acht:{t:'Handreichung: Acht Schritte',s:'mit dem Fürsorge-Kompass',u:U+'artikel/psychische-gesundheit-im-pflegeberuf/'},
    kischule:{t:'KI an der Schule',s:'Handreichung: Was ist erlaubt?',u:U+'artikel/ki-an-der-berufsbildenden-schule/'},
    glossar:{t:'Mein mitwachsendes Glossar',s:'Wörter von A bis Z',u:U+'spiele/glossar/'},
    lernpfad:{t:'Lernpfad Digitale Bildung',s:'Grundbegriffe in vier Teilen',u:U+'lernen-am-optimum-digitale-bildung.html'}
  };
  var KEY='korb-v1';
  function lade(){try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return {}}}
  function sammle(id){try{var k=lade();if(!k[id]){k[id]=new Date().toISOString().slice(0,10);localStorage.setItem(KEY,JSON.stringify(k));}}catch(e){}}
  var css='.korb{margin:16px 0;background:#fff;color:#1d2b33;border-radius:16px;padding:14px 16px;border:2px solid #b04e6b;max-width:72ch;display:flex;flex-direction:column;gap:6px;font-family:"Source Sans 3",system-ui,sans-serif;text-align:left;box-sizing:border-box}'
   +'.korb *{box-sizing:border-box}.korb-t{font-weight:700;font-size:1.05rem;margin:0;color:#1d2b33}'
   +'.korb-u{margin:0;font-size:.95rem;color:#5e5459}'
   +'.korb-l{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin-top:4px}'
   +'.korb-l a{display:flex;flex-direction:column;text-decoration:none;font-weight:700;color:#1d2b33;background:#faeef1;border:1px solid #ead5db;border-radius:12px;padding:8px 12px;position:relative}'
   +'.korb-l a small{font-weight:400;font-size:.85rem;color:#5e5459}'
   +'.korb-l a.drin{background:#e3f1e7;border-color:#9cc7a8}'
   +'.korb-l a.drin::after{content:"✓";position:absolute;top:6px;right:10px;color:#2f5240;font-weight:700}'
   +'.korb-stand{font-size:.9rem;color:#2f5240;font-weight:600;margin:0}'
   +'.korb-knopf{align-self:flex-start;display:inline-block;margin-top:4px;background:#b04e6b;color:#fff;font-weight:700;text-decoration:none;border-radius:12px;padding:10px 16px;box-shadow:0 3px 0 #8a3a52}'
   +'.korb-wrap{padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px));max-width:1100px;margin:0 auto}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  function zeichne(box){
    var ids=(box.getAttribute('data-korb')||'').trim();
    var alle=ids==='alle'; var liste=alle?Object.keys(ITEMS):ids.split(/\s+/).filter(function(i){return ITEMS[i]});
    var k=lade(); var n=Object.keys(ITEMS).filter(function(i){return k[i]}).length;
    var h='<p class="korb-t">🧺 '+(alle?'Dein Korb: alle Grundlagen':'Erst verstehen, dann spielen: die Grundlagen')+'</p>'
      +'<p class="korb-u">'+(alle?'Was du gelesen hast, bekommt ein Häkchen. Das merkt sich nur dein Browser.':'Tipp eine Grundlage an und sammle sie in deinen Korb. Das merkt sich nur dein Browser.')+'</p>'
      +'<div class="korb-l">'+liste.map(function(i){var it=ITEMS[i];return '<a href="'+it.u+'" data-id="'+i+'" class="'+(k[i]?'drin':'')+'">'+it.t+'<small>'+it.s+'</small></a>'}).join('')+'</div>'
      +'<p class="korb-stand">'+n+' von '+Object.keys(ITEMS).length+' Grundlagen im Korb'+'</p>'+(alle?'':'<a class="korb-knopf" href="'+G+'#korb">Hier geht\'s zu allen Grundlagen →</a>');
    box.classList.add('korb');box.setAttribute('role','region');box.setAttribute('aria-label','Grundlagen-Korb');box.id=box.id||(alle?'korb':'');
    box.innerHTML=h;
    box.querySelectorAll('.korb-l a').forEach(function(a){a.addEventListener('click',function(){sammle(a.getAttribute('data-id'))})});
  }
  function alleZeichnen(){document.querySelectorAll('[data-korb]').forEach(zeichne)}
  function start(){
    alleZeichnen();
    // Auf der Grundlagen-Seite: gelesene Abschnitte einsammeln
    if(/grundbegriffe\.html/.test(location.pathname)){
      var map={};Object.keys(ITEMS).forEach(function(i){if(ITEMS[i].a)map[ITEMS[i].a]=i});
      var h=location.hash.slice(1); if(map[h]){sammle(map[h]);alleZeichnen();}
      if('IntersectionObserver' in window){
        var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var id=map[e.target.id];if(id){setTimeout(function(){sammle(id);alleZeichnen();},2500)}io.unobserve(e.target)}})},{threshold:1});
        Object.keys(map).forEach(function(a){var el=document.getElementById(a);if(el)io.observe(el)});
      }
    } else {
      // Auf Handreichungs-Seiten: wer sie öffnet, hat sie eingesammelt
      Object.keys(ITEMS).forEach(function(i){var u=ITEMS[i].u; if(!ITEMS[i].a && location.href.split('#')[0].replace(/index\.html$/,'')===u){sammle(i)}});
    }
    window.addEventListener('pageshow',alleZeichnen);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
