(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var page=document.body.dataset.page, hdr=$('#hdr'), nav=$('#nav'), burger=$('#burger');
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* header */
function updHdr(){if(page==='home')hdr.classList.toggle('solid',scrollY>innerHeight*0.6);}
addEventListener('scroll',updHdr,{passive:true});updHdr();
/* open menu: everything outside the header is inert, so keyboard focus cannot slip behind it */
function setMenu(o){nav.classList.toggle('open',o);burger.setAttribute('aria-expanded',String(o));$$('body>*').forEach(function(el){if(el!==hdr)el.inert=o;});}
burger.addEventListener('click',function(){setMenu(!nav.classList.contains('open'));});
matchMedia('(min-width:821px)').addEventListener('change',function(e){if(e.matches)setMenu(false);});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('open')){setMenu(false);burger.focus();}});
/* hero video */
var hv=$('#heroVideo');
/* film plays by default for everyone (client decision 2026-12-18), with a Pause button.
   On phones it starts after the page has loaded, so the poster paints first. */
if(hv){
['webm','mp4'].forEach(function(t){var s=document.createElement('source');s.src=hv.dataset[t];s.type='video/'+t;hv.appendChild(s);});
/* if the device blocks autoplay (e.g. iPhone Low Power Mode), start on the first touch or click */
var wake=function(e){removeEventListener('touchend',wake);removeEventListener('click',wake);if(e.target.id!=='heroPause')hv.play().catch(function(){});};
var go=function(){hv.muted=true;hv.autoplay=true;hv.load();hv.play().catch(function(){addEventListener('touchend',wake);addEventListener('click',wake);});};
if(matchMedia('(min-width:760px)').matches||document.readyState==='complete')go();else addEventListener('load',go);
/* pause control for the looping film (WCAG 2.2.2) */
var hp=$('#heroPause');
if(hp){var lab=function(){hp.textContent=hv.paused?'Play film':'Pause film';};hp.hidden=false;hv.addEventListener('play',lab);hv.addEventListener('pause',lab);
hp.addEventListener('click',function(){if(hv.paused)hv.play();else hv.pause();});lab();}}
/* to-do markers */
var tg=$('#toggleTbc');if(tg)tg.addEventListener('click',function(){var off=document.body.classList.toggle('hide-tbc');tg.textContent='To-do markers: '+(off?'off':'on');tg.setAttribute('aria-pressed',String(!off));});
/* services preview */
var imgs=$$('.svc .prev picture'),links=$$('#svcList a');
var cap=$('#prevCap');
function show(i){imgs.forEach(function(p,j){p.classList.toggle('on',j===i);});if(cap&&links[i])cap.textContent=('0'+(i+1)).slice(-2)+' / '+links[i].querySelector('h3').textContent;}
if(imgs.length){imgs.forEach(function(p){p.style.cssText='position:absolute;inset:0;opacity:0;transition:opacity .5s';});show(0);
 var st=document.createElement('style');st.textContent='.svc .prev picture.on{opacity:1!important}.svc .prev img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}';document.head.appendChild(st);
 links.forEach(function(l,i){if(i<imgs.length){l.addEventListener('mouseenter',function(){show(i)});l.addEventListener('focus',function(){show(i)});}});}
/* cursor label */
var curs=$('#curs'),lb=$('#lb');
document.addEventListener('mousemove',function(e){var t=e.target.closest&&e.target.closest('.card,.strip a');curs.classList.toggle('on',!!t&&!lb.classList.contains('open'));if(t){curs.style.left=e.clientX+'px';curs.style.top=e.clientY+'px';}});
/* lightbox */
var lbimg=$('#lbimg'),lbcap=$('#lbcap'),list=[],idx=0,opener=null;
function showLb(){var a=list[idx];lbimg.src=a.href;lbimg.alt=a.dataset.alt||'';lbcap.textContent=(idx+1)+' / '+list.length;}
function openLb(a){var scope=a.closest('[data-lbgroup]')||document;list=$$('.lb-item',scope).filter(function(x){return !x.hidden;});idx=Math.max(0,list.indexOf(a));opener=a;showLb();lb.classList.add('open');document.body.style.overflow='hidden';$('#lbx').focus();}
function closeLb(){lb.classList.remove('open');document.body.style.overflow='';if(opener)opener.focus();}
function step(d){idx=(idx+d+list.length)%list.length;showLb();}
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('.lb-item');if(a){e.preventDefault();openLb(a);}});
$('#lbx').addEventListener('click',closeLb);$('#lbp').addEventListener('click',function(){step(-1)});$('#lbn').addEventListener('click',function(){step(1)});
lb.addEventListener('click',function(e){if(e.target===lb)closeLb();});
document.addEventListener('keydown',function(e){if(!lb.classList.contains('open'))return;if(e.key==='Escape')closeLb();if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1);
 if(e.key==='Tab'){var f=$$('button',lb);var i=f.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();f[f.length-1].focus();}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus();}}});
/* work filter */
var grid=$('#grid');
if(grid){grid.setAttribute('data-lbgroup','');
 var CATS=['all','wardrobes','media','studies','libraries','bedrooms'];
 var apply=function(){var k=(location.hash||'#all').slice(1);if(CATS.indexOf(k)<0)k='all';
  $$('#grid .card').forEach(function(c){c.hidden=!(k==='all'||c.dataset.cat===k);});
  $$('#chips .chip').forEach(function(c){if(c.dataset.k===k)c.setAttribute('aria-current','true');else c.removeAttribute('aria-current');});
  var n=$$('#grid .card').filter(function(c){return !c.hidden}).length;$('#workCount').textContent=n+' photographs';};
 addEventListener('hashchange',apply);apply();}
$$('.cards').forEach(function(c){c.setAttribute('data-lbgroup','');});
/* guided brief */
var form=$('#briefForm');
if(form){var sum=$('#sum'),LBL={type:'Need',room:'Room',when:'Timing',budget:'Budget',name:'Name',contact:'Contact',area:'Area',note:'Notes'};
 var data=function(){var d={};new FormData(form).forEach(function(v,k){v=String(v).trim();if(v)d[k]=v;});return d;};
 var esc=function(s){return s.replace(/[<>&]/g,function(c){return {'<':'&lt;','>':'&gt;','&':'&amp;'}[c];});};
 var render=function(){var d=data();var rows=Object.keys(LBL).filter(function(k){return d[k];}).map(function(k){return '<div><dt>'+LBL[k]+'</dt><dd>'+esc(d[k])+'</dd></div>';});sum.innerHTML=rows.length?rows.join(''):'<div><dd style="color:var(--ink2)">Your choices appear here as you make them.</dd></div>';};
 form.addEventListener('input',render);form.addEventListener('change',render);render();
 form.addEventListener('submit',function(e){e.preventDefault();var d=data(),err=$('#formErr'),btn=$('#sendBtn'),fail=$('#fail'),ok=$('#done');
  err.style.display='none';fail.style.display='none';
  if(!d.name||!d.contact){err.textContent='Please add your name and a phone number or email so we can reply.';err.style.display='block';(d.name?$('#f-contact'):$('#f-name')).focus();return;}
  var t=Object.keys(LBL).filter(function(k){return d[k];}).map(function(k){return LBL[k]+': '+d[k];}).join('\n');
  btn.disabled=true;btn.textContent='Sending...';
  fetch(form.action,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(Object.assign({website:form.elements.website.value},d))})
   .then(function(r){if(!r.ok)throw new Error(r.status);form.reset();render();ok.style.display='block';ok.focus();btn.style.display='none';})
   .catch(function(){$('#briefText').textContent=t;fail.style.display='block';fail.focus();btn.disabled=false;btn.textContent='Send my brief';});});
 var dec=function(s){try{return decodeURIComponent(s.replace(/\+/g,' '));}catch(e){return '';}};
 var cf=/[?&]cfg=([^&]+)/.exec(location.search),nt=$('#f-note');if(cf&&nt&&!nt.value){nt.value=dec(cf[1]).slice(0,400);}
 var rm=/[?&]room=([^&]+)/.exec(location.search);if(rm){var rv=dec(rm[1]);$$('input[name="type"]',form).forEach(function(r){if(r.value===rv){r.checked=true;}});render();}
 if(/[?&]sent=1/.test(location.search)){$('#done').style.display='block';$('#sendBtn').style.display='none';}
 if(/[?&]error=1/.test(location.search)){$('#formErr').textContent='Your brief could not be sent. Please try again.';$('#formErr').style.display='block';}
 $('#copyBrief').addEventListener('click',function(){var t=$('#briefText').textContent,out=$('#copied');
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(function(){out.textContent='Copied';},function(){out.textContent='Select the text and copy it';});}else{out.textContent='Select the text and copy it';}});}

/* header button: drawn outline, once */
(function(){var b=document.querySelector('.nav .btn');if(!b||/^\/contact/.test(location.pathname))return;
 var NS='http://www.w3.org/2000/svg',s=document.createElementNS(NS,'svg'),r=document.createElementNS(NS,'rect');
 s.setAttribute('class','pen');s.setAttribute('aria-hidden','true');s.setAttribute('focusable','false');r.setAttribute('pathLength','1');s.appendChild(r);b.appendChild(s);
 var rd=matchMedia('(prefers-reduced-motion: reduce)').matches;setTimeout(function(){b.classList.add('pen-on');},rd?0:1800);})();
})();
