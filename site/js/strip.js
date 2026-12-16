(function(){
'use strict';
var st=document.getElementById('strip');if(!st)return;
var bar=document.querySelector('.rt-bar i'),pv=document.getElementById('rtPrev'),nx=document.getElementById('rtNext');
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function step(){var t=st.querySelector('.rt');return t?t.getBoundingClientRect().width+12:300;}
function upd(){var m=st.scrollWidth-st.clientWidth;var p=m>0?st.scrollLeft/m:1;if(bar)bar.style.transform='scaleX('+Math.max(.08,p)+')';pv.disabled=st.scrollLeft<4;nx.disabled=st.scrollLeft>m-4;}
pv.addEventListener('click',function(){st.scrollBy({left:-step(),behavior:reduce?'auto':'smooth'});});
nx.addEventListener('click',function(){st.scrollBy({left:step(),behavior:reduce?'auto':'smooth'});});
st.addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);upd();
/* mouse drag to scroll; a drag never counts as a click */
var down=false,x0=0,s0=0,moved=false;
st.addEventListener('mousedown',function(e){down=true;moved=false;x0=e.pageX;s0=st.scrollLeft;st.classList.add('drag');});
addEventListener('mousemove',function(e){if(!down)return;var d=e.pageX-x0;if(Math.abs(d)>4)moved=true;st.scrollLeft=s0-d;});
addEventListener('mouseup',function(){down=false;st.classList.remove('drag');});
st.addEventListener('click',function(e){if(moved){e.preventDefault();moved=false;}},true);
st.addEventListener('dragstart',function(e){e.preventDefault();});
})();