/* Guide UI Kit — behaviour. Works on elements already on the page and on
   ones added later (call GK.init(root) after you change the page). */
(function(){
  const GK={};

  /* Step by step: each .gk-step__toggle opens the .gk-step__body it controls.
     A .gk-steps__all button opens or closes every step in its list. */
  function stepText(btn,open){const s=btn.querySelector('span:not(.gk-chev)');if(s)s.textContent=open?(btn.dataset.hide||'Hide'):(btn.dataset.show||'Show')}
  function setStep(btn,open){const body=document.getElementById(btn.getAttribute('aria-controls'));if(!body)return;btn.setAttribute('aria-expanded',open);body.hidden=!open;stepText(btn,open)}
  const listOf=a=>document.getElementById(a.getAttribute('aria-controls')||'')||(a.closest('.gk-steps__controls')||a).nextElementSibling;
  const allOf=l=>{const p=l.previousElementSibling;return p&&p.querySelector?(p.matches('.gk-steps__all')?p:p.querySelector('.gk-steps__all')):null};
  function syncAll(list){const all=allOf(list);if(!all)return;const bs=[...list.querySelectorAll('.gk-step__toggle')];const open=bs.length&&bs.every(b=>b.getAttribute('aria-expanded')=='true');all.setAttribute('aria-expanded',open);const s=all.querySelector('span:not(.gk-chev)');if(s)s.textContent=open?(all.dataset.hide||'Hide all steps'):(all.dataset.show||'Show all steps')}
  document.addEventListener('click',e=>{
    const t=e.target.closest('.gk-step__toggle');
    if(t){setStep(t,t.getAttribute('aria-expanded')!='true');const l=t.closest('.gk-steps');if(l)syncAll(l);return}
    const a=e.target.closest('.gk-steps__all');
    if(a){const l=listOf(a);if(!l||!l.matches('.gk-steps'))return;const open=a.getAttribute('aria-expanded')!='true';l.querySelectorAll('.gk-step__toggle').forEach(b=>setStep(b,open));syncAll(l);return}
    const h=e.target.closest('.gk-header__toggle');
    if(h){const m=document.getElementById(h.getAttribute('aria-controls'));const open=h.getAttribute('aria-expanded')!='true';h.setAttribute('aria-expanded',open);if(m)m.hidden=!open}
  });

  /* Service menu arrows: hide them when the links fit, grey them at the ends. */
  function arrows(nav){
    const list=nav.querySelector('.gk-servicenav__list'),prev=nav.querySelector('[data-gk-prev]'),next=nav.querySelector('[data-gk-next]');
    if(!list||!prev||!next||list._gk)return;list._gk=1;
    const upd=()=>{const m=list.scrollWidth-list.clientWidth;prev.hidden=next.hidden=m<=2;prev.disabled=list.scrollLeft<=2;next.disabled=list.scrollLeft>=m-2};
    prev.addEventListener('click',()=>list.scrollBy({left:-list.clientWidth*.7}));
    next.addEventListener('click',()=>list.scrollBy({left:list.clientWidth*.7}));
    list.addEventListener('scroll',upd,{passive:true});
    new ResizeObserver(upd).observe(list);
    new MutationObserver(upd).observe(list,{childList:true,subtree:true});
    upd();
  }

  /* Checklists: <ul class="gk-checks" data-gk-store="key"> remembers ticks in this
     browser and fills [data-gk-count] and .gk-progress i inside data-gk-for="key". */
  function checks(ul){
    if(ul._gk)return;ul._gk=1;const key=ul.dataset.gkStore;
    const boxes=[...ul.querySelectorAll('input[type=checkbox]')];
    let saved=[];try{saved=JSON.parse(localStorage.getItem('gk-'+key)||'[]')}catch(e){}
    if(key)boxes.forEach((b,i)=>{if(saved.includes(i))b.checked=true});
    const upd=()=>{const n=boxes.filter(b=>b.checked).length;
      document.querySelectorAll(`[data-gk-for="${key}"]`).forEach(o=>{const c=o.querySelector('[data-gk-count]');if(c)c.textContent=`${n} / ${boxes.length}`;const bar=o.querySelector('.gk-progress i');if(bar)bar.style.width=(boxes.length?n/boxes.length*100:0)+'%'});
      if(key)try{localStorage.setItem('gk-'+key,JSON.stringify(boxes.map((b,i)=>b.checked?i:-1).filter(i=>i>=0)))}catch(e){}};
    boxes.forEach(b=>b.addEventListener('change',upd));upd();
  }

  GK.init=function(root=document){
    root.querySelectorAll('.gk-servicenav').forEach(arrows);
    root.querySelectorAll('.gk-checks[data-gk-store]').forEach(checks);
    root.querySelectorAll('.gk-steps').forEach(syncAll);
    root.querySelectorAll('.gk-step__toggle').forEach(b=>stepText(b,b.getAttribute('aria-expanded')=='true'));
  };
  window.GK=GK;
  if(document.readyState=='loading')document.addEventListener('DOMContentLoaded',()=>GK.init());else GK.init();
})();
