(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,io='IntersectionObserver' in window;
var rev=$$('.rev');
if(!io||reduce){rev.forEach(function(e){e.classList.add('in');});}
else{var ro=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');ro.unobserve(e.target);}});},{rootMargin:'0px 0px -8% 0px',threshold:.08});rev.forEach(function(e){ro.observe(e);});}

var svg=$('#pxSvg'); if(!svg)return;
var S=34,OX=330,OY=268;
function P(x,y,z){return [OX+(x-y)*0.866*S, OY+(x+y)*0.5*S-z*S];}
function pts(a,o){o=o||[0,0,0];return a.map(function(p){var q=P(p[0]+o[0],p[1]+o[1],p[2]+o[2]);return q[0].toFixed(1)+','+q[1].toFixed(1);}).join(' ');}
function poly(a,c,o){return '<polygon class="'+c+'" points="'+pts(a,o)+'"/>';}
function FX(X,y0,y1,z0,z1){return [[X,y0,z0],[X,y1,z0],[X,y1,z1],[X,y0,z1]];}
function FY(Y,x0,x1,z0,z1){return [[x0,Y,z0],[x1,Y,z0],[x1,Y,z1],[x0,Y,z1]];}
function FZ(Z,x0,x1,y0,y1){return [[x0,y0,Z],[x1,y0,Z],[x1,y1,Z],[x0,y1,Z]];}
function box(x0,x1,y0,y1,z0,z1,k,o){ /* k: ['t','f','s'] class names */
 return poly(FZ(z1,x0,x1,y0,y1),k[0],o)+poly(FX(x1,y0,y1,z0,z1),k[1],o)+poly(FY(y1,x0,x1,z0,z1),k[2],o);}
function line(a,b,c,o){o=o||[0,0,0];var p=P(a[0]+o[0],a[1]+o[1],a[2]+o[2]),q=P(b[0]+o[0],b[1]+o[1],b[2]+o[2]);return '<line class="'+c+'" x1="'+p[0].toFixed(1)+'" y1="'+p[1].toFixed(1)+'" x2="'+q[0].toFixed(1)+'" y2="'+q[1].toFixed(1)+'"/>';}
function txt(p,s,dx,dy){var q=P(p[0],p[1],p[2]);return '<text x="'+(q[0]+(dx||0)).toFixed(1)+'" y="'+(q[1]+(dy||0)).toFixed(1)+'">'+s+'</text>';}
var N=['t','f','s'],SL=['sl-t','sl-f','sl-s'],CU=['cu-t','cu-f','cu-s'];
var D={x1:1.2,y0:.4,y1:4.4,H:5,t:.18};
/* parts, far to near */
var slats=[];for(var i=0;i<5;i++){var a=.8+.68*i;slats.push([a,a+.46]);}
function parts(off,lit){
 off=off||{};var g='';
 g+=box(0,.2,.58,4.22,.25,4.75,['bk','bk','bk'],off.back);
 g+=box(0,1.2,.4,.58,.25,4.75,N,off.sR);
 for(var i=0;i<5;i++){g+=box(.2,.8,slats[i][0],slats[i][1],.25,4.75,(i===2&&lit)?CU:SL,off.sl?off.sl[i]:null);}
 g+=box(0,1.2,4.22,4.4,.25,4.75,N,off.sL);
 g+=box(0,1.2,.4,4.4,0,.25,N,off.bot);
 g+=box(0,1.2,.4,4.4,4.75,5,N,off.top);
 return g;}
var room='<polygon class="wall" points="'+pts(FX(0,0,6.4,0,6.6))+'"/><polygon class="wall2" points="'+pts(FY(0,0,6.4,0,6.6))+'"/><polygon class="floor" points="'+pts(FZ(0,0,6.4,0,6.4))+'"/>';
var grid='';for(var k=1;k<6;k++){grid+=line([k,0,0],[k,6.4,0],'cn')+line([0,k,0],[6.4,k,0],'cn');}
/* stage 1: sketch */
var s1='<polygon class="dash" points="'+pts(FZ(0,0,1.2,.4,4.4))+'"/>'+
 '<polygon class="dash" points="'+pts(FX(1.2,.4,4.4,0,5))+'"/><polygon class="dash" points="'+pts(FZ(5,0,1.2,.4,4.4))+'"/><polygon class="dash" points="'+pts(FY(4.4,0,1.2,0,5))+'"/>'+
 txt([1.2,2.4,5.35],'?',0,0)+txt([2.6,.6,0],'ROOM + BRIEF',-40,16);
/* stage 2: wireframe + dims */
function wire(){var g='';
 g+='<polygon class="ln" points="'+pts(FX(1.2,.4,4.4,0,5))+'"/><polygon class="ln" points="'+pts(FZ(5,0,1.2,.4,4.4))+'"/><polygon class="ln" points="'+pts(FY(4.4,0,1.2,0,5))+'"/>';
 g+='<polygon class="ln" points="'+pts(FX(1.2,.58,4.22,.25,4.75))+'"/>';
 for(var i=0;i<5;i++)g+='<polygon class="ln" points="'+pts(FX(.8,slats[i][0],slats[i][1],.25,4.75))+'"/>';
 return g;}
var s2=grid+wire()+
 line([1.2,5.1,0],[1.2,5.1,5],'dm')+line([1.1,5.1,0],[1.5,5.1,0],'dm')+line([1.1,5.1,5],[1.5,5.1,5],'dm')+txt([1.2,5.1,2.5],'H',10,4)+
 line([1.9,.4,0],[1.9,4.4,0],'dm')+line([1.9,.3,0],[1.9,.7,0],'dm')+line([1.9,4.3,0],[1.9,4.7,0],'dm')+txt([1.9,2.4,0],'W',-6,22)+
 line([0,4.9,0],[1.2,4.9,0],'dm')+txt([.6,4.9,0],'D',-4,20);
/* stage 3: solid, matte + swatches + tick */
var sw='';[['f','#F2F0E4'],['f','#86613F'],['f','#F5A868']].forEach(function(c,i){var y=1.2+i*.9;sw+='<polygon points="'+pts(FZ(.02,2.7,3.4,y,y+.6))+'" style="fill:'+c[1]+';stroke:#F2F0E4;stroke-width:1.2"/>';});
var tp=P(1.2,.4,6.1);
var s3=sw+'<g transform="translate('+tp[0].toFixed(1)+','+tp[1].toFixed(1)+')"><circle r="17" fill="#F5A868"/><path d="M-7 0 L-2 6 L8 -6" fill="none" stroke="#14120E" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></g>';
/* stage 5: light */
var lp=P(1.2,(slats[2][0]+slats[2][1])/2,2.5);
var s5='<polygon class="spill" points="'+pts(FZ(.01,1.2,4.6,slats[2][0]-.5,slats[2][1]+.5))+'"/>';
var glow='<circle class="glow" cx="'+lp[0].toFixed(1)+'" cy="'+lp[1].toFixed(1)+'" r="125"/>';
/* stage 4: exploded */
var ex={sl:[[1.7,0,0],[1.7,0,0],[1.7,0,0],[1.7,0,0],[1.7,0,0]],sR:[1.6,-.1,0],sL:[0,1.5,0],top:[0,0,1.5],bot:[0,0,0],back:[0,0,0]};
var conn='';
conn+=line([1.2,4.4,5],[1.2,4.4,5],'cn');
function cl(a,b){return line(a,b,'cn');}
conn+=cl([1.2,.4,4.75],[2.8,.3,4.75])+cl([1.2,4.22,.25],[1.2,5.72,.25])+cl([1.2,2.5,5],[1.2,2.5,6.5]);
for(var j=0;j<5;j++){conn+=cl([.8,slats[j][0],4.75],[2.5,slats[j][0],4.75]);}
var defs='<defs><radialGradient id="pxGl"><stop offset="0" stop-color="#F7D9AE" stop-opacity=".85"/><stop offset="1" stop-color="#F7D9AE" stop-opacity="0"/></radialGradient></defs>';
svg.innerHTML=defs+room+
 '<g data-st="1">'+s1+'</g>'+
 '<g data-st="2">'+s2+'</g>'+
 '<g data-st="3">'+parts(null,false)+s3+'</g>'+
 '<g data-st="4">'+conn+parts(ex,false)+'</g>'+
 '<g data-st="5">'+s5+parts(null,true)+glow+'</g>';
var gs=$$('g[data-st]',svg),LAB=['Brief','Measure & design','Quote & agree','Build','Fit & finish'];
var tabs=$$('.jn-tab'),timer=null,touched=false,vis=false;
var chs=$$('.px-ch'),btns=$$('.px-steps button'),no=$('#pxNo'),lab=$('#pxLab'),board=$('.px-board'),cur=-1;
function set(i){if(i===cur)return;cur=i;gs.forEach(function(g){g.classList.toggle('on',+g.getAttribute('data-st')===i+1);});
 chs.forEach(function(c,j){c.classList.toggle('on',j===i);});btns.forEach(function(b,j){if(j===i)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current');});
 tabs.forEach(function(t,j){t.setAttribute('aria-pressed',String(j===i));t.classList.remove('run');if(j===i&&timer){void t.offsetWidth;t.classList.add('run');}});
 if(no)no.textContent='0'+(i+1);if(lab)lab.textContent=LAB[i];if(board)board.setAttribute('aria-label','Illustration, step '+(i+1)+' of 5: '+LAB[i]);}
set(0);
function stop(){if(timer){clearInterval(timer);timer=null;}tabs.forEach(function(t){t.classList.remove('run');});}
function play(){if(reduce||touched||timer||!vis||!tabs.length)return;timer=setInterval(function(){set((cur+1)%5);},4600);tabs[cur].classList.add('run');}
tabs.forEach(function(t,i){t.addEventListener('click',function(){touched=true;stop();set(i);});});
if(tabs.length&&io){var vo=new IntersectionObserver(function(es){vis=es[0].isIntersecting;if(vis)play();else stop();},{threshold:.35});vo.observe($('.jn'));
 var jn=$('.jn');jn.addEventListener('pointerenter',function(){stop();});jn.addEventListener('pointerleave',function(){play();});jn.addEventListener('focusin',function(){stop();});}
if(io){var co=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)set(chs.indexOf(e.target));});},{rootMargin:'-40% 0px -40% 0px',threshold:0});chs.forEach(function(c){co.observe(c);});}
btns.forEach(function(b,i){b.addEventListener('click',function(){chs[i].scrollIntoView({behavior:reduce?'auto':'smooth',block:'center'});set(i);});});
/* gentle pointer parallax */
if(!reduce&&board&&matchMedia('(hover:hover)').matches){board.addEventListener('pointermove',function(e){var r=board.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;svg.style.transform='translate('+(x*-10).toFixed(1)+'px,'+(y*-8).toFixed(1)+'px)';});board.addEventListener('pointerleave',function(){svg.style.transform='';});}
})();
