(function(){
if(document.body.getAttribute('data-page')!=='home')return;
var NS='http://www.w3.org/2000/svg',reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var wl=document.createElement('aside'),bar=document.createElement('div');wl.className='wl';wl.setAttribute('aria-hidden','true');bar.className='wl-bar';bar.setAttribute('aria-hidden','true');
var svg=document.createElementNS(NS,'svg');wl.appendChild(svg);document.body.appendChild(wl);document.body.appendChild(bar);
var P=[],secs,mk,Y0=8,Y1=100,hero=document.querySelector('.hero'),docH=1,vh=1,start=0,raf=0,W=80,H=600;
function el(t,a,cls,par){var e=document.createElementNS(NS,t);for(var k in a)e.setAttribute(k,a[k]);if(cls)e.setAttribute('class',cls);(par||svg).appendChild(e);return e}
function piece(e,a,b,ox,oy,axis){P.push({e:e,a:a,b:b,axis:axis});e.style.transformOrigin=ox+'px '+oy+'px'}
function build(){
 W=Math.max(40,wl.clientWidth);H=Math.max(300,svg.getBoundingClientRect().height||600);
 svg.setAttribute('viewBox','0 0 '+W+' '+H);svg.setAttribute('preserveAspectRatio','none');
 while(svg.firstChild)svg.removeChild(svg.firstChild);P=[];
 var X0=Math.round(W*.3),X1=Math.round(W*.9),XC=(X0+X1)/2;Y0=10;Y1=H-10;var S=Y1-Y0;function y(f){return Y0+S*f}
 el('rect',{x:X0+1,y:y(.36),width:X1-X0-2,height:S*.28},'gl');
 piece(el('line',{x1:2,y1:Y1,x2:W-2,y2:Y1},'k'),0,.04,2,Y1,'x');
 piece(el('line',{x1:X0,y1:Y0,x2:X0,y2:Y1},'k'),.02,.16,X0,Y1,'y');
 piece(el('line',{x1:X1,y1:Y0,x2:X1,y2:Y1},'k'),.04,.18,X1,Y1,'y');
 piece(el('line',{x1:X0,y1:Y0,x2:X1,y2:Y0},'k'),.16,.2,X0,Y0,'x');
 [.21,.36,.5,.64,.79].forEach(function(f,i){piece(el('line',{x1:X0,y1:y(f),x2:X1,y2:y(f)},'k'),.2+i*.1,.3+i*.1,X0,y(f),'x')});
 for(var i=0;i<5;i++){var x=X0+6+i*((X1-X0-12)/4);piece(el('line',{x1:x,y1:y(.03),x2:x,y2:y(.18)},'k'+(i===2?' cu':'')),.3+i*.05,.42+i*.05,x,y(.18),'y')}
 piece(el('line',{x1:XC,y1:y(.79),x2:XC,y2:Y1},'k'),.74,.82,XC,Y1,'y');
 var hy=y(.895);piece(el('path',{d:'M'+(XC-6)+' '+(hy-9)+'a9 9 0 0 1 0 18z'},'k'),.82,.88,XC-6,hy,'o');
 for(var t=Y0;t<=Y1;t+=26)el('line',{x1:0,x2:((t-Y0)%104===0?9:5),y1:t,y2:t},'tk');
 secs=el('g',{});mk=el('polygon',{points:'0,-6 11,0 0,6'},'mk');
 measure();}
function measure(){docH=document.documentElement.scrollHeight;vh=window.innerHeight;start=hero?hero.offsetHeight*.7:0;
 if(!secs)return;while(secs.firstChild)secs.removeChild(secs.firstChild);
 [].forEach.call(document.querySelectorAll('main>section'),function(s){var yy=Y0+(s.offsetTop/docH)*(Y1-Y0);el('line',{x1:0,x2:16,y1:yy,y2:yy},'tk cu',secs).style.opacity=1})}
function cl(v){return v<0?0:v>1?1:v}
function draw(p,final){P.forEach(function(o){var k=final?1:cl((p-o.a)/(o.b-o.a));o.e.style.transform=o.axis==='x'?'scaleX('+k+')':o.axis==='y'?'scaleY('+k+')':'scale('+k+')';o.e.style.opacity=k>0?1:0});wl.classList.toggle('lit',final||p>.95)}
function upd(){raf=0;var y=window.scrollY||0,max=Math.max(1,docH-vh);bar.style.transform='scaleY('+cl(y/max)+')';
 if(!mk)return;var p=cl((y-start)/Math.max(1,max-start));wl.classList.toggle('on',y>start*.85);draw(p,false);mk.style.transform='translate(0px,'+(Y0+p*(Y1-Y0))+'px)'}
function req(){if(!raf)raf=requestAnimationFrame(upd)}
function init(){if(wl.clientWidth<40&&getComputedStyle(wl).display==='none'){return}build()}
init();
if(reduce){if(mk)mk.style.display='none';wl.classList.add('on');if(P.length)draw(1,true);bar.style.display='none';return}
upd();window.addEventListener('scroll',req,{passive:true});
window.addEventListener('resize',function(){init();measure();req()});window.addEventListener('load',function(){measure();req()});
})();
