/* Christmas touches for Papelada: countdown strip (PT/EN), drawn market, lantern, snow button. Needs scene.js of the Lantern UI Kit. */
(function(){
  var S=window.LanternScene,html=document.documentElement,app=document.getElementById('app');if(!S)return;
  var strip=document.createElement('div');strip.className='xm-strip';document.querySelector('.indep').before(strip);
  /* 26 December to 6 January */
  function after(){var n=new Date(),m=n.getMonth(),d=n.getDate();return m===11&&d>25||m===0&&d<7;}
  function text(t){var en=html.lang==='en',c=t.d+'d '+t.h+'h '+t.m+'m '+t.s+'s';
    strip.innerHTML=after()?(en?'🎄 <b>Happy holidays and a happy new year!</b>':'🎄 <b>Boas festas e feliz ano novo!</b>')+(new Date().getMonth()===11?(en?' Many offices close early on 31 December':' Muitos serviços fecham mais cedo a 31 de dezembro'):''):t.day?(en?'🎄 <b>Merry Christmas!</b> The offices may be closed today':'🎄 <b>Feliz Natal!</b> Os serviços podem estar fechados hoje')
      :(en?'🎄 Christmas in <b>'+c+'</b> · Many offices close early on 24 and 31 December':'🎄 Natal em <b>'+c+'</b> · Muitos serviços fecham mais cedo a 24 e 31 de dezembro');}
  var tick=S.countdown(text);
  var b=document.createElement('button');b.type='button';b.className='xm-snowbtn';b.textContent='❄';document.querySelector('.tools').append(b);S.toggle(b);
  function words(){tick();b.setAttribute('aria-label',html.lang==='en'?'Snow and twinkling lights':'Neve e luzes a piscar');}words();
  new MutationObserver(words).observe(html,{attributes:true,attributeFilter:['lang']});
  var band=document.createElement('div');band.className='xm-band';band.setAttribute('aria-hidden','true');document.querySelector('.foot').before(band);S.mount(band,{tree:.16});
  function hero(){var h=app.querySelector('.hero');if(h&&!h.querySelector('.ln-scene')){S.mount(h,{tree:.56});h.insertAdjacentHTML('beforeend',S.lantern());}}
  new MutationObserver(hero).observe(app,{childList:true});hero();
})();
