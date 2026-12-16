(function(){
'use strict';
var box=document.querySelector('.quotes');if(!box)return;
var items=[].slice.call(box.querySelectorAll('.quote'));if(items.length<2)return;
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,cur=0,x0=null;
box.classList.add('qs');box.setAttribute('aria-live','polite');
var nav=document.createElement('div');nav.className='qs-nav';
var tabs=document.createElement('div');tabs.className='qs-tabs';tabs.setAttribute('role','group');tabs.setAttribute('aria-label','Choose a client');
var ctr=document.createElement('span');ctr.className='mono qs-ctr';
function btn(t,l,c){var b=document.createElement('button');b.type='button';b.className=c;b.textContent=t;if(l)b.setAttribute('aria-label',l);return b;}
var tb=items.map(function(q,i){var b=btn(q.querySelector('.mono').textContent,null,'qs-tab');b.addEventListener('click',function(){go(i);});tabs.appendChild(b);return b;});
var pv=btn('\u2190','Previous quote','qs-arrow'),nx=btn('\u2192','Next quote','qs-arrow');
pv.addEventListener('click',function(){go(cur-1);});nx.addEventListener('click',function(){go(cur+1);});
var ar=document.createElement('div');ar.className='qs-arrows';ar.appendChild(pv);ar.appendChild(nx);
var bar=document.createElement('span');bar.className='qs-bar';bar.setAttribute('aria-hidden','true');bar.appendChild(document.createElement('i'));
nav.appendChild(tabs);nav.appendChild(ctr);nav.appendChild(ar);box.parentNode.insertBefore(nav,box.nextSibling);nav.parentNode.insertBefore(bar,nav);
function go(i){cur=(i+items.length)%items.length;items.forEach(function(q,j){q.classList.toggle('on',j===cur);});
 tb.forEach(function(b,j){b.setAttribute('aria-pressed',String(j===cur));});
 ctr.textContent='0'+(cur+1)+' / 0'+items.length;bar.firstChild.style.transform='scaleX('+((cur+1)/items.length)+')';}
nav.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){go(cur+1);}else if(e.key==='ArrowLeft'){go(cur-1);}});
box.addEventListener('touchstart',function(e){x0=e.touches[0].clientX;},{passive:true});
box.addEventListener('touchend',function(e){if(x0===null)return;var d=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(d)>50)go(cur+(d<0?1:-1));});
if(reduce)box.classList.add('qs-still');
go(0);
/* auto-rotate: 8 s, off for reduced motion, paused on hover/focus, off-screen or hidden tab; Pause button; stops after the visitor picks a quote */
var pb=btn('Pause','Pause automatic rotation','qs-tab qs-pause'),timer=null,paused=reduce,seen=false,hold=false;
nav.insertBefore(pb,ctr);
function tick(){if(!paused&&!hold&&seen&&!document.hidden)go(cur+1);}
function setPaused(v){paused=v;pb.textContent=v?'Play':'Pause';pb.setAttribute('aria-label',(v?'Start':'Pause')+' automatic rotation');box.setAttribute('aria-live',v?'polite':'off');}
pb.addEventListener('click',function(){setPaused(!paused);});
[tabs,ar].forEach(function(e){e.addEventListener('click',function(){setPaused(true);});});
box.addEventListener('touchstart',function(){setPaused(true);},{passive:true});
[box,nav].forEach(function(e){e.addEventListener('mouseenter',function(){hold=true;});e.addEventListener('mouseleave',function(){hold=false;});e.addEventListener('focusin',function(){hold=true;});e.addEventListener('focusout',function(){hold=false;});});
if('IntersectionObserver' in window){new IntersectionObserver(function(es){seen=es[0].isIntersecting;},{threshold:.5}).observe(box);}else{seen=true;}
setPaused(paused);timer=setInterval(tick,8000);
if(reduce)box.setAttribute('aria-live','polite');else box.setAttribute('aria-live','off');})();