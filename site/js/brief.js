/* v4.1 Start a brief: progress ruler + live drawing. Works alongside site.js (which owns the form). */
(function(){
var form=document.getElementById('briefForm'),svg=document.getElementById('cbSvg');if(!form||!svg)return;
var ticks=form.querySelectorAll('.prog i'),pt=document.getElementById('progT');
var bh=document.getElementById('bhImg'),tbN=document.getElementById('tbNeed'),tbR=document.getElementById('tbRoom'),tbD=document.getElementById('tbDate');
var PH={'Wardrobes':'home-work-3-dark-loft-wardrobes-800.webp','Media wall':'home-work-1-media-backlit-stone-800.webp','Study':'studies-g2-tall-lit-column-1200.jpg','Library or shelving':'libraries-g1-walnut-led-shelving-1200.jpg','Bedroom':'bedrooms-g1-sliding-shaker-1200.jpg'},DEF='home-work-2-loft-led-niche-800.webp',curImg=DEF;
if(tbD)tbD.textContent=new Date().toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'});
var KEYS=['type','room','when','budget'],last='';
function val(k){var c=form.querySelector('input[name="'+k+'"]:checked');return c?c.value:''}
/* pieces share one wall: x 40-260, floor y 160, wall top y 30 */
function piece(t){
 var w=220,x=40,fl=160;
 switch(t){
 case 'Wardrobes':return '<rect class="s" pathLength="1" x="58" y="44" width="184" height="116"/><path class="s" pathLength="1" style="--d:.3s" d="M150 44v116M122 100v12M178 100v12"/><path class="s" pathLength="1" style="--d:.5s" d="M58 76h184"/>';
 case 'Media wall':return '<rect class="s" pathLength="1" x="48" y="40" width="204" height="120"/><rect class="s" pathLength="1" style="--d:.3s" x="104" y="62" width="92" height="52"/><path class="s" pathLength="1" style="--d:.5s" d="M48 128h204M48 40v88"/><path class="c s" pathLength="1" style="--d:.8s" d="M52 126h196"/>';
 case 'Study':return '<path class="s" pathLength="1" d="M52 100h196v8H52zM60 108v52M240 108v52"/><path class="s" pathLength="1" style="--d:.3s" d="M52 44h196v40H52zM120 44v40M184 44v40"/>';
 case 'Library or shelving':return '<rect class="s" pathLength="1" x="52" y="36" width="196" height="124"/><path class="s" pathLength="1" style="--d:.3s" d="M52 70h196M52 104h196M52 136h196M120 36v124M184 36v124"/>';
 case 'Bedroom':return '<path class="s" pathLength="1" d="M48 160V76M252 160V76M48 124h204"/><path class="s" pathLength="1" style="--d:.3s" d="M48 76h204M92 76V44h116v32"/>';
 case 'Home temple (mandir)':
 case 'Kitchen':
 case 'Something else':
 default:return '<rect class="s" pathLength="1" x="64" y="52" width="172" height="108"/><path class="s" pathLength="1" style="--d:.3s" d="M150 52v108M64 96h172"/>';
 }}
function dims(){return '<g class="fd" style="--d:.9s"><path class="dm" d="M40 176h220M40 172v8M260 172v8M24 30v130M20 30h8M20 160h8"/><text x="144" y="188">W</text><text x="8" y="98">H</text></g>'}
function draw(){
 var t=val('type'),r=val('room'),w=val('when'),k=t+'|'+r+'|'+w;if(k===last)return;last=k;
 var s='<path class="f" d="M20 160h260"/>';
 if(r==='Loft or attic')s+='<path class="s" pathLength="1" d="M40 160V70l110-44 110 44v90" style="stroke:var(--ink2)"/>';
 else s+='<path class="s f" pathLength="1" d="M40 160V30h220v130"/>';
 if(t)s+=piece(t)+dims();
 if(w&&w!=='Just exploring')s+='<g class="fd" style="--d:1.1s"><circle class="c" cx="268" cy="22" r="9"/><path class="c" d="M263 22l4 4 7-8"/></g>';
 svg.innerHTML=s;
 if(tbN)tbN.textContent=t||'Not chosen yet';if(tbR)tbR.textContent=r||'Not chosen yet';
 var want=PH[t]||DEF;if(bh&&want!==curImg){curImg=want;bh.style.opacity=0;setTimeout(function(){bh.src='/images/'+want;bh.onload=function(){bh.style.opacity=1}},300)}
}
function prog(){
 var n=0;KEYS.forEach(function(k,i){var on=!!val(k);ticks[i]&&ticks[i].classList.toggle('on',on);if(on)n++});
 if(pt)pt.textContent=n>=4?'Choices done. Add your details below':'Step '+(n+1)+' of 4';
}
function all(){prog();draw()}
form.addEventListener('change',all);form.addEventListener('reset',function(){setTimeout(function(){last='';all()},0)});
setTimeout(all,0);
})();
