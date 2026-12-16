(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches, io='IntersectionObserver' in window;
/* reveal on scroll */
var rev=$$('.rev');
if(!io||reduce){rev.forEach(function(e){e.classList.add('in');});}
else{var ro=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');ro.unobserve(e.target);}});},{rootMargin:'0px 0px -8% 0px',threshold:.08});rev.forEach(function(e){ro.observe(e);});}
/* lights-on drawing */
var fig=$('.founders-sheet'),lb=$('.lights');
if(fig&&lb){lb.addEventListener('click',function(){var on=fig.classList.toggle('on');lb.setAttribute('aria-pressed',String(on));lb.lastChild.nodeValue=on?' Lights on':' Switch the lights on';});}
/* counters */
function ease(t){return 1-Math.pow(1-t,3);}
$$('.num[data-to]').forEach(function(el){var to=+el.dataset.to,fin=el.innerHTML,done=false;
 var run=function(){if(done)return;done=true;if(reduce)return;var t0=performance.now(),d=1300,pre=el.dataset.pre||'';
  (function f(now){var p=Math.min(1,(now-t0)/d);el.innerHTML=(pre?'<sup>'+pre+'</sup>':'')+Math.round(to*ease(p));if(p<1)requestAnimationFrame(f);else el.innerHTML=fin;})(t0);};
 if(!io){return;}
 var o=new IntersectionObserver(function(es){if(es[0].isIntersecting){run();o.disconnect();}},{threshold:.6});o.observe(el);});
/* room explorer */
var tabs=$$('.rx-tabs button'),rp=$$('.rx-img picture'),T=$('#rxT'),P=$('#rxP'),A=$('#rxA'),W=$('#rxW'),live=$('#rxLive');
var R=[
 {t:'Wardrobes',p:'Fitted wardrobes drawn to the room, with doors, shelves, mirrors and light placed where that home needs them.',room:'Wardrobes',cat:'wardrobes',a:'Start a wardrobe brief'},
 {t:'Media walls',p:'Slatted, panelled or stone-look walls where the television, storage and lighting are designed as one piece.',room:'Media wall',cat:'media',a:'Start a media wall brief'},
 {t:'Studies',p:'Desks, shelves and cabinets built in around how you work, with light built into the joinery.',room:'Study',cat:'studies',a:'Start a study brief'},
 {t:'Libraries and shelving',p:'Shelving and niches that wrap a wall or a corner, lit so the books and objects show.',room:'Library or shelving',cat:'libraries',a:'Start a library brief'},
 {t:'Bedrooms',p:'Wardrobes, headboards and mirrors designed together as one calm wall.',room:'Bedroom',cat:'bedrooms',a:'Start a bedroom brief'}];
function setRoom(i,say){var r=R[i];tabs.forEach(function(b,j){b.setAttribute('aria-pressed',String(j===i));});rp.forEach(function(p,j){p.classList.toggle('on',j===i);});
 T.textContent=r.t;P.textContent=r.p;A.textContent=r.a;A.href='/contact/?room='+encodeURIComponent(r.room);W.href='/work/#'+r.cat;
 if(say&&live)live.textContent=r.t+' selected';}
tabs.forEach(function(b,i){b.addEventListener('click',function(){setRoom(i,true);});});
if(tabs.length)setRoom(0,false);
})();

/* v4 About animation: two hands one drawing, three scenes, spirit level. Each plays once; reduced motion shows the finished state. */
(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var ab=document.documentElement.classList.contains('ab'),io='IntersectionObserver' in window;
var sheet=$('.founders-sheet'),rep=$('#replay'),lights=$('.lights');
function draw(){if(!sheet)return;sheet.classList.add('rs');sheet.classList.remove('draw');void sheet.offsetWidth;sheet.classList.remove('rs');requestAnimationFrame(function(){sheet.classList.add('draw');});}
if(sheet){
 if(!ab||!io){sheet.classList.add('draw');}
 else{var so=new IntersectionObserver(function(es){if(es[0].isIntersecting){so.disconnect();setTimeout(draw,200);}},{threshold:.3});so.observe(sheet);}
}
if(rep)rep.addEventListener('click',function(){
 if(sheet&&sheet.classList.contains('on')){sheet.classList.remove('on');if(lights){lights.setAttribute('aria-pressed','false');lights.lastChild.nodeValue=' Switch the lights on';}}
 draw();});
var cells=$$('.vcell');
if(!ab||!io){cells.forEach(function(c){c.classList.add('on');});}
else{var vo=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var i=cells.indexOf(e.target);setTimeout(function(){e.target.classList.add('on');},i*220);vo.unobserve(e.target);}});},{threshold:.4});cells.forEach(function(c){vo.observe(c);});}
var lv=$('#lvl');
function settle(){if(!lv)return;lv.classList.remove('go','ok');if(!ab){lv.classList.add('ok');return;}void lv.offsetWidth;lv.classList.add('go');var b=$('.lv-bub',lv);var f=function(){b.removeEventListener('animationend',f);lv.classList.add('ok');};b.addEventListener('animationend',f);}
if(lv){lv.addEventListener('click',settle);if(ab)setTimeout(settle,500);else lv.classList.add('ok');}
})();
