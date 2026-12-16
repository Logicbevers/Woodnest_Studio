(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var svg=$('#cfSvg');if(!svg)return;
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
var S=34,OX=330,OY=268;
function P(x,y,z){return [OX+(x-y)*0.866*S,OY+(x+y)*0.5*S-z*S];}
function pts(a){return a.map(function(p){var q=P(p[0],p[1],p[2]);return q[0].toFixed(1)+','+q[1].toFixed(1);}).join(' ');}
function poly(a,fill,st){return '<polygon points="'+pts(a)+'" fill="'+fill+'" stroke="'+(st||'#14120E')+'" stroke-width="1" stroke-linejoin="round"/>';}
function FX(X,y0,y1,z0,z1){return [[X,y0,z0],[X,y1,z0],[X,y1,z1],[X,y0,z1]];}
function FY(Y,x0,x1,z0,z1){return [[x0,Y,z0],[x1,Y,z0],[x1,Y,z1],[x0,Y,z1]];}
function FZ(Z,x0,x1,y0,y1){return [[x0,y0,Z],[x1,y0,Z],[x1,y1,Z],[x0,y1,Z]];}
function box(x0,x1,y0,y1,z0,z1,c){return poly(FZ(z1,x0,x1,y0,y1),c[0])+poly(FX(x1,y0,y1,z0,z1),c[1])+poly(FY(y1,x0,x1,z0,z1),c[2]);}
function line(a,b,col){var p=P(a[0],a[1],a[2]),q=P(b[0],b[1],b[2]);return '<line x1="'+p[0].toFixed(1)+'" y1="'+p[1].toFixed(1)+'" x2="'+q[0].toFixed(1)+'" y2="'+q[1].toFixed(1)+'" stroke="'+col+'" stroke-width="1.4"/>';}
function txt(p,s,dx,dy){var q=P(p[0],p[1],p[2]);return '<text x="'+(q[0]+dx).toFixed(1)+'" y="'+(q[1]+dy).toFixed(1)+'" fill="#F0A468" font-family="DM Mono,monospace" font-size="13" letter-spacing="1">'+s+'</text>';}
var PLASTER=['#FFFFFF','#E6E1D4','#B3AC9B'],BK=['#524C42','#524C42','#524C42'],INK=['#3A362F','#14120E','#0B0A08'];
var FIN={
 walnut:{n:'Walnut',w:['#A9784C','#7A5232','#563820'],fr:PLASTER},
 oak:{n:'Oak',w:['#EBD2A6','#D2AE78','#AE8A56'],fr:PLASTER},
 grey:{n:'Painted grey',w:['#D8D6D0','#B0AEA7','#85837D'],fr:['#D8D6D0','#B0AEA7','#85837D'],paint:1},
 white:{n:'Painted white',w:['#FFFFFF','#F0EDE6','#CDC8BC'],fr:['#FFFFFF','#F0EDE6','#CDC8BC'],paint:1}};
var ROOMS={
 wardrobe:{n:'Wardrobe',q:'Wardrobes',front:'doors'},
 media:{n:'Media wall',q:'Media wall',front:'slats'},
 study:{n:'Study',q:'Study',front:'shelves'},
 library:{n:'Library or shelving',q:'Library or shelving',front:'shelves'},
 bedroom:{n:'Bedroom',q:'Bedroom',front:'doors'},
 temple:{n:'Home temple (mandir)',q:'Home temple (mandir)',front:'shelves'}};
var FRONT={doors:'Doors',slats:'Slats',shelves:'Open shelves'},WID={3:'Compact',4:'Standard',5.2:'Wide'},LIGHT={off:'Off',warm:'Warm white',cool:'Neutral white'};
var st={room:'media',front:'slats',fin:'walnut',w:'4',light:'warm',dim:false};
function lightCol(){return st.light==='cool'?['#F4F8FF','#DDE8F7','#B9C9E0']:['#FFE6BF','#FFD08A','#E8A95A'];}
function draw(){
 var Wd=parseFloat(st.w),y0=.4,y1=y0+Wd,t=.18,F=FIN[st.fin],wood=F.w,fr=F.fr,g='';
 g+='<polygon points="'+pts(FX(0,0,6.4,0,6.6))+'" fill="#2F4A3A" stroke="#4A463E"/><polygon points="'+pts(FY(0,0,6.4,0,6.6))+'" fill="#3A5645" stroke="#4A463E"/><polygon points="'+pts(FZ(0,0,6.4,0,6.4))+'" fill="#16261D" stroke="#4A463E"/>';
 var on=st.light!=='off',lc=lightCol(),mid=(y0+y1)/2;
 if(on){g+='<polygon points="'+pts(FZ(.01,1.2,1.2+Math.min(3.2,Wd*.8),y0-.2,y1+.2))+'" fill="'+(st.light==='cool'?'rgba(200,220,255,.3)':'rgba(245,168,104,.38)')+'"/>';}
 var inner=y1-y0-2*t;
 if(st.front==='doors'){
  g+=box(0,1.2,y0,y1,0,5,fr);
  var nd=inner<3.2?2:(inner<4.6?3:4),gap=.05,dw=(y1-y0-gap*(nd+1))/nd;
  for(var i=0;i<nd;i++){var a=y0+gap+i*(dw+gap),b=a+dw;g+=box(1.2,1.28,a,b,.12,4.88,wood);var hy=(i%2===0)?b-.2:a+.14;g+=box(1.28,1.36,hy,hy+.06,1.6,3.4,INK);}
  if(on)g+=box(1.2,1.26,y0+.15,y1-.15,0,.05,lc);
 }else{
  g+=box(0,.2,y0+t,y1-t,.25,4.75,BK);
  if(st.front==='slats'){var n=Math.max(3,Math.round(inner/.68)),gp=(inner-n*.46)/(n+1);
   for(var j=0;j<n;j++){var a2=y0+t+gp+j*(.46+gp);g+=box(.2,.8,a2,a2+.46,.25,4.75,(on&&j===Math.floor(n/2)&&false)?lc:wood);}
  }else{[1.35,2.55,3.75].forEach(function(z){g+=box(.2,1.0,y0+t,y1-t,z,z+.13,wood);});
   [[1.48,.5],[2.68,.9],[3.88,.3]].forEach(function(o,k){var yy=y0+t+.2+o[1]*(inner-1.2)/1.2;g+=box(.45,.8,yy,yy+.22+k*.04,o[0],o[0]+.5+k*.12,k===1?['#F0A468','#CC8147','#A5602F']:INK);});}
  if(on)g+=box(.25,.95,y0+t,y1-t,4.6,4.75,lc);
  g+=box(0,1.2,y0,y0+t,.25,4.75,fr);g+=box(0,1.2,y1-t,y1,.25,4.75,fr);g+=box(0,1.2,y0,y1,0,.25,fr);g+=box(0,1.2,y0,y1,4.75,5,fr);
 }
 if(on){var c=P(1.2,mid,2.6);g+='<defs><radialGradient id="cfg"><stop offset="0" stop-color="'+(st.light==='cool'?'#DDE8F7':'#F7D9AE')+'" stop-opacity=".7"/><stop offset="1" stop-color="#F7D9AE" stop-opacity="0"/></radialGradient></defs><circle cx="'+c[0].toFixed(1)+'" cy="'+c[1].toFixed(1)+'" r="'+(95+Wd*14).toFixed(0)+'" fill="url(#cfg)" style="mix-blend-mode:screen"/>';}
 if(st.dim){g+=line([1.2,y1+.7,0],[1.2,y1+.7,5],'#F0A468')+txt([1.2,y1+.7,2.5],'H',10,4)+line([1.9,y0,0],[1.9,y1,0],'#F0A468')+txt([1.9,mid,0],'W',-6,22)+line([0,y1+.4,0],[1.2,y1+.4,0],'#F0A468')+txt([.6,y1+.4,0],'D',-4,20);}
 svg.innerHTML=g;
}
function names(){return [ROOMS[st.room].n+', '+FRONT[st.front].toLowerCase()+' front, '+FIN[st.fin].n.toLowerCase()+', '+WID[st.w].toLowerCase()+' width, light: '+LIGHT[st.light].toLowerCase()];}
function sync(){
 var board=$('.cf .px-board'),s=names()[0];
 draw();
 board.setAttribute('aria-label','Illustration of your starting point: '+s);
 $('#cfLine').textContent=ROOMS[st.room].n+' · '+FRONT[st.front]+' · '+FIN[st.fin].n+' · '+WID[st.w]+' · Light '+LIGHT[st.light].toLowerCase();
 var cfg='Starting point from the design tool: '+s+'. Illustration only; sizes and finishes to be confirmed after a measure.';
 $('#cfGo').href='/contact/?room='+encodeURIComponent(ROOMS[st.room].q)+'&cfg='+encodeURIComponent(cfg);
 var h='#r='+st.room+'&f='+st.front+'&m='+st.fin+'&w='+st.w+'&l='+st.light+(st.dim?'&d=1':'');
 if(window.__cfTouched){try{history.replaceState(null,'',h);}catch(e){}}
 $$('input[type=radio]').forEach(function(i){i.checked=(st[i.name]===i.value);});
 $('#cfDim').checked=st.dim;
}
function readHash(){var h=location.hash.slice(1);if(!h)return;var o={};h.split('&').forEach(function(p){var k=p.split('=');o[k[0]]=k[1];});
 if(ROOMS[o.r])st.room=o.r;if(FRONT[o.f])st.front=o.f;if(FIN[o.m])st.fin=o.m;if(WID[o.w])st.w=o.w;if(LIGHT[o.l])st.light=o.l;st.dim=o.d==='1';}
$$('input[type=radio]').forEach(function(i){i.addEventListener('change',function(){st[i.name]=i.value;window.__cfTouched=1;if(i.name==='room')st.front=ROOMS[i.value].front;sync();});});
$('#cfDim').addEventListener('change',function(e){window.__cfTouched=1;st.dim=e.target.checked;sync();});
function pick(o){var k=Object.keys(o);return k[Math.floor(Math.random()*k.length)];}
$('#cfRand').addEventListener('click',function(){st.room=pick(ROOMS);st.front=pick(FRONT);st.fin=pick(FIN);st.w=pick(WID);st.light=pick({warm:1,cool:1,off:1});window.__cfTouched=1;sync();});
$('#cfCopy').addEventListener('click',function(){var b=$('#cfCopy');window.__cfTouched=1;sync();var u=location.href;if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(u).then(function(){b.textContent='Link copied';setTimeout(function(){b.textContent='Copy link to this look';},1800);});}});
readHash();sync();
if(/(^|[#&])r=/.test(location.hash)){var dz=document.getElementById('design');if(dz)setTimeout(function(){dz.scrollIntoView();},80);}
})();
