(function(){
'use strict';
var svg=document.getElementById('tzSvg');if(!svg)return;
var S=32,OX=330,OY=250;
function P(x,y,z){return [OX+(x-y)*0.866*S,OY+(x+y)*0.5*S-z*S];}
function pts(a){return a.map(function(p){var q=P(p[0],p[1],p[2]);return q[0].toFixed(1)+','+q[1].toFixed(1);}).join(' ');}
function poly(a,f){return '<polygon points="'+pts(a)+'" fill="'+f+'" stroke="#14120E" stroke-width="1" stroke-linejoin="round"/>';}
function FX(X,y0,y1,z0,z1){return [[X,y0,z0],[X,y1,z0],[X,y1,z1],[X,y0,z1]];}
function FY(Y,x0,x1,z0,z1){return [[x0,Y,z0],[x1,Y,z0],[x1,Y,z1],[x0,Y,z1]];}
function FZ(Z,x0,x1,y0,y1){return [[x0,y0,Z],[x1,y0,Z],[x1,y1,Z],[x0,y1,Z]];}
function box(x0,x1,y0,y1,z0,z1,c){return poly(FZ(z1,x0,x1,y0,y1),c[0])+poly(FX(x1,y0,y1,z0,z1),c[1])+poly(FY(y1,x0,x1,z0,z1),c[2]);}
var PL=['#FFFFFF','#E6E1D4','#B3AC9B'],BK=['#524C42','#524C42','#524C42'],LT=['#FFE6BF','#FFD08A','#E8A95A'];
var FIN={walnut:{n:'Walnut',w:['#A9784C','#7A5232','#563820'],fr:PL},oak:{n:'Oak',w:['#EBD2A6','#D2AE78','#AE8A56'],fr:PL},grey:{n:'Painted grey',w:['#D8D6D0','#B0AEA7','#85837D'],fr:['#D8D6D0','#B0AEA7','#85837D']},white:{n:'Painted white',w:['#FFFFFF','#F0EDE6','#CDC8BC'],fr:['#FFFFFF','#F0EDE6','#CDC8BC']}};
var fin='walnut',on=true;
function draw(){
 var y0=.4,y1=4.4,t=.18,F=FIN[fin],g='';
 g+='<polygon points="'+pts(FX(0,0,6.4,0,6.6))+'" fill="#2F4A3A" stroke="#4A463E"/><polygon points="'+pts(FY(0,0,6.4,0,6.6))+'" fill="#3A5645" stroke="#4A463E"/><polygon points="'+pts(FZ(0,0,6.4,0,6.4))+'" fill="#16261D" stroke="#4A463E"/>';
 if(on)g+='<polygon points="'+pts(FZ(.01,1.2,4.2,y0-.2,y1+.2))+'" fill="rgba(245,168,104,.38)"/>';
 g+=box(0,.2,y0+t,y1-t,.25,4.75,BK);
 var inner=y1-y0-2*t,n=5,gp=(inner-n*.46)/(n+1);
 for(var j=0;j<n;j++){var a=y0+t+gp+j*(.46+gp);g+=box(.2,.8,a,a+.46,.25,4.75,F.w);}
 if(on)g+=box(.25,.95,y0+t,y1-t,4.6,4.75,LT);
 g+=box(0,1.2,y0,y0+t,.25,4.75,F.fr)+box(0,1.2,y1-t,y1,.25,4.75,F.fr)+box(0,1.2,y0,y1,0,.25,F.fr)+box(0,1.2,y0,y1,4.75,5,F.fr);
 if(on){var c=P(1.2,2.4,2.6);g+='<defs><radialGradient id="tzg"><stop offset="0" stop-color="#F7D9AE" stop-opacity=".7"/><stop offset="1" stop-color="#F7D9AE" stop-opacity="0"/></radialGradient></defs><circle cx="'+c[0].toFixed(1)+'" cy="'+c[1].toFixed(1)+'" r="125" fill="url(#tzg)" style="mix-blend-mode:screen"/>';}
 svg.innerHTML=g;
 var go=document.getElementById('tzGo');if(go)go.href='/process/#design#r=media&f=slats&m='+fin+'&w=4&l='+(on?'warm':'off');
 var b=svg.parentNode;b.setAttribute('aria-label','Illustration of a slatted niche in '+F.n.toLowerCase()+(on?', lit':', unlit'));
}
Array.prototype.forEach.call(document.querySelectorAll('.tz-opts button[data-fin]'),function(b){b.addEventListener('click',function(){fin=b.getAttribute('data-fin');Array.prototype.forEach.call(document.querySelectorAll('.tz-opts button[data-fin]'),function(x){x.setAttribute('aria-pressed',String(x===b));});draw();});});
var lb=document.getElementById('tzLight');if(lb)lb.addEventListener('click',function(){on=!on;lb.setAttribute('aria-pressed',String(on));draw();});
draw();
})();
