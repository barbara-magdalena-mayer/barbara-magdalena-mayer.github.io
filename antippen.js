/* Alles, was man antippen kann, hüpft (Barbara, 29.11.2026).
   Maus/Tastatur: kleiner Hüpfer beim Darüberfahren oder Fokus. Touch: Hüpfer beim Antippen
   und einmal kurz, wenn ein Knopf ins Bild scrollt. Nutzt die CSS-Eigenschaft "translate",
   damit vorhandene transform-Animationen (Figur, Tafel, Kompass) nicht gestört werden.
   Wer "weniger Bewegung" eingestellt hat, sieht nichts davon. */
(function(){
  if (window.__antippen) return; window.__antippen = true;
  var css = '@media (prefers-reduced-motion:no-preference){'
   + '@keyframes ap-hop{0%{translate:0 0}35%{translate:0 -6px}65%{translate:0 0}82%{translate:0 -2px}100%{translate:0 0}}'
   + '.ap-tipp{transition:filter .2s}'
   + '@media (hover:hover){.ap-tipp:hover{animation:ap-hop .5s ease-out;filter:brightness(1.06)}}'
   + '.ap-tipp:focus-visible{animation:ap-hop .5s ease-out}'
   + '.ap-tipp:active{animation:ap-hop .4s ease-out}'
   + '.ap-gruss{animation:ap-hop .6s ease-out}'
   + '@keyframes ap-wackel{0%,100%{rotate:0deg;translate:0 0}25%{rotate:-4deg;translate:0 -4px}50%{rotate:3deg;translate:0 0}75%{rotate:-2deg;translate:0 -2px}}'
   + '.ap-welle{animation:ap-wackel .7s ease-in-out}'
   + '@media (hover:hover){.toc a.ap-tipp:hover,.grund-chips a.ap-tipp:hover{animation:ap-wackel .6s ease-in-out}}'
   + '}'
   + 'svg .ap-tipp{transform-box:fill-box}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  var SEL = 'a, button, [role="button"], summary, select, label:has(input), input[type="button"], input[type="submit"], input[type="checkbox"], input[type="radio"], [onclick], [tabindex="0"]';
  function markiere(root){
    var els = (root || document).querySelectorAll(SEL);
    els.forEach(function(el){ if(!el.closest('.bmm-figur')) el.classList.add('ap-tipp'); });
    (root || document.body).querySelectorAll('svg *').forEach(function(el){
      try{ if(getComputedStyle(el).cursor==='pointer') el.classList.add('ap-tipp'); }catch(e){}
    });
  }
  // Schild an der Figur (Barbara, 19.12.2026): „Zurück ins Atelier“ – wer die Figur antippt, kommt zur Startseite (nicht „raus“, klingt nach Flucht).
  function figurSchild(){
    var fs=document.querySelectorAll('a.bmm-figur'); if(!fs.length) return;
    var c=document.createElement('style');
    c.textContent='a.bmm-figur,a.bmm-figur:hover{text-decoration:none}.bmm-schild{display:block;position:relative;line-height:1.2;text-align:center;background:#f6eaed;color:#7d5462;border:1.5px solid #cda3ae;border-radius:14px;padding:5px 10px 6px;margin:0 0 4px;font:600 14px/1.2 "Source Sans 3",system-ui,sans-serif;white-space:nowrap;text-decoration:none;box-shadow:0 2px 6px #0002}'
      +'.bmm-schild small{display:block;font-weight:400;font-size:12px;color:#6b7268}'
      +'.bmm-schild:after{content:"";position:absolute;left:50%;bottom:-7px;width:10px;height:10px;margin-left:-6px;background:#f6eaed;border-right:1.5px solid #cda3ae;border-bottom:1.5px solid #cda3ae;transform:rotate(45deg)}'
      +'@media (prefers-reduced-motion:no-preference){.bmm-schild.wink{animation:ap-wackel .8s ease-in-out 2}}'
      +'@media print{.bmm-schild{display:none}}';
    document.head.appendChild(c);
    fs.forEach(function(f){
      if(f.querySelector('.bmm-schild')) return;
      var box=f.querySelector('.bmm-box')||f;
      var sch=document.createElement('span'); sch.className='bmm-schild'; sch.setAttribute('aria-hidden','true');
      sch.innerHTML='Zurück ins Atelier<small>alles auf einen Blick</small>';
      box.insertBefore(sch, box.firstChild);
      f.setAttribute('aria-label','Zurück ins Atelier: alles auf einen Blick');
      if('IntersectionObserver' in window){
        var io3=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ io3.unobserve(f); setTimeout(function(){ sch.classList.add('wink'); },600); } }); },{threshold:.5});
        io3.observe(f);
      }
    });
  }
  function start(){
    markiere();
    figurSchild();
    // Neue Knöpfe, die ein Spiel später einblendet, auch markieren
    try{ new MutationObserver(function(ms){ ms.forEach(function(m){ m.addedNodes.forEach(function(n){ if(n.nodeType===1){ if(n.matches && n.matches(SEL)) n.classList.add('ap-tipp'); markiere(n); } }); }); }).observe(document.body,{childList:true,subtree:true}); }catch(e){}
    // Grüne Grundlagen-Knöpfe: auf allen Geräten einmal nacheinander wackeln, wenn sie ins Bild kommen (Barbara: man soll sehen, dass man sie antippen kann)
    if ('IntersectionObserver' in window){
      document.querySelectorAll('.toc, .grund-chips').forEach(function(gr){
        var io2=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ io2.unobserve(e.target);
          e.target.querySelectorAll('a').forEach(function(el,i){ setTimeout(function(){ el.classList.add('ap-welle'); setTimeout(function(){ el.classList.remove('ap-welle'); },800); }, 300+i*120); });
        } }); },{threshold:.5}); io2.observe(gr);
      });
    }
    // Auf Touch-Geräten: einmal kurz hüpfen, wenn ein Knopf sichtbar wird
    if (window.matchMedia && matchMedia('(hover:none)').matches && 'IntersectionObserver' in window){
      var io = new IntersectionObserver(function(es){ es.forEach(function(e){
        if(e.isIntersecting){ var el=e.target; io.unobserve(el); setTimeout(function(){ el.classList.add('ap-gruss'); setTimeout(function(){ el.classList.remove('ap-gruss'); },700); }, 150 + Math.random()*350); }
      }); }, {threshold:.6});
      document.querySelectorAll('button.ap-tipp, [role="button"].ap-tipp, a.ap-tipp:not(p a):not(li > a:only-child):not(.toc a):not(.grund-chips a)').forEach(function(el){
        var d=getComputedStyle(el).display; if(d!=='inline') io.observe(el);
      });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
