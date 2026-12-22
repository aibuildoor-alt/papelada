/* Christmas touches for Papelada, from the Festive UI Kit:
   countdown strip (PT/EN), twinkling lights, falling snow with an on/off button. */
(function(){
  var calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var html=document.documentElement;
  function left(){
    var now=new Date(),y=now.getFullYear(),x=new Date(y,11,25);
    if(now>=new Date(y,11,26))x=new Date(y+1,11,25);
    return Math.max(0,x-now);
  }
  function p2(n){return(n<10?'0':'')+n}
  function text(){
    var ms=left(),en=html.lang==='en';
    if(ms===0)return en?'🎄 <b>Merry Christmas!</b> The offices may be closed today':'🎄 <b>Feliz Natal!</b> Os serviços podem estar fechados hoje';
    var d=Math.floor(ms/864e5),h=Math.floor(ms/36e5)%24,m=Math.floor(ms/6e4)%60,s=Math.floor(ms/1e3)%60;
    var t='<b class="xm-timer">'+d+(en?'d ':'d ')+p2(h)+'h '+p2(m)+'m '+p2(s)+'s</b>';
    return en?'🎄 Christmas in '+t+' · Many offices close early on 24 and 31 December'
             :'🎄 Natal em '+t+' · Muitos serviços fecham mais cedo a 24 e 31 de dezembro';
  }
  var header=document.querySelector('.top'),first=document.querySelector('.indep')||header;
  var strip=document.createElement('div');strip.className='xm-strip';strip.innerHTML=text();
  if(header){first.before(strip);
    var lights=document.createElement('div');lights.className='xm-lights';lights.setAttribute('aria-hidden','true');
    lights.innerHTML=new Array(23).join('<i></i>');
    header.after(lights);}
  setInterval(function(){strip.innerHTML=text();},1000);
  new MutationObserver(function(){strip.innerHTML=text();}).observe(html,{attributes:true,attributeFilter:['lang']});

  if(calm)return;
  var on=localStorage.getItem('xm-snow')!=='off',layers=[];
  function addSnow(host){
    if(!host||host.querySelector(':scope>.xm-snow'))return;
    var c=document.createElement('canvas');c.className='xm-snow';c.setAttribute('aria-hidden','true');host.prepend(c);
    var L={host:host,c:c,ctx:c.getContext('2d'),f:[]};
    L.size=function(){var r=c.getBoundingClientRect();c.width=r.width;c.height=r.height;
      L.f=Array.from({length:Math.round(r.width/14)},function(){return{x:Math.random()*r.width,y:Math.random()*r.height,r:Math.random()*2.2+.8,s:Math.random()*.5+.3,d:Math.random()*6}});};
    L.size();layers.push(L);
  }
  function frame(){
    layers=layers.filter(function(L){return L.host.isConnected});
    layers.forEach(function(L){
      var r=L.c.getBoundingClientRect(),ctx=L.ctx;
      if(Math.abs(r.width-L.c.width)>2||Math.abs(r.height-L.c.height)>2)L.size();
      ctx.clearRect(0,0,L.c.width,L.c.height);
      if(!on||r.bottom<0||r.top>innerHeight)return;
      ctx.fillStyle='rgba(255,255,255,.85)';
      L.f.forEach(function(f){f.y+=f.s;f.d+=.01;f.x+=Math.sin(f.d)*.35;if(f.y>L.c.height+4){f.y=-4;f.x=Math.random()*L.c.width}
        ctx.beginPath();ctx.arc(f.x,f.y,f.r,0,7);ctx.fill();});
    });
    requestAnimationFrame(frame);
  }
  function scan(){addSnow(document.querySelector('.top'));addSnow(document.querySelector('.hero'));}
  var btn=document.createElement('button');btn.type='button';btn.className='xm-snowbtn';btn.textContent='❄';
  btn.setAttribute('aria-label','Neve / Snow');btn.setAttribute('aria-pressed',String(on));
  btn.addEventListener('click',function(){on=!on;localStorage.setItem('xm-snow',on?'on':'off');btn.setAttribute('aria-pressed',String(on));});
  (document.querySelector('.indep')||document.body).appendChild(btn);
  new MutationObserver(scan).observe(document.getElementById('app')||document.body,{childList:true});
  scan();requestAnimationFrame(frame);
})();
