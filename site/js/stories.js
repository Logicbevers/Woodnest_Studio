(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,io='IntersectionObserver' in window;
var rev=$$('.rev');
if(!io||reduce){rev.forEach(function(e){e.classList.add('in');});}
else{var ro=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');ro.unobserve(e.target);}});},{rootMargin:'0px 0px -8% 0px',threshold:.08});rev.forEach(function(e){ro.observe(e);});}
$$('.rm').forEach(function(sec){
 var chs=$$('.rc',sec),pics=$$('.rm-frame picture',sec),no=$('.rm-no',sec),bar=$('.rm-bar i',sec),fr=$('.rm-frame',sec);
 function set(i){chs.forEach(function(c,j){c.classList.toggle('on',j===i);});pics.forEach(function(p,j){p.classList.toggle('on',j===i);});
  if(no)no.textContent='0'+(i+1)+' / 0'+chs.length;if(bar)bar.style.transform='scaleX('+((i+1)/chs.length)+')';if(fr)fr.setAttribute('aria-label',chs[i].getAttribute('data-alt')||'');}
 set(0);
 if(io){var co=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)set(chs.indexOf(e.target));});},{rootMargin:'-42% 0px -42% 0px'});chs.forEach(function(c){co.observe(c);});}
});
/* room nav highlight */
var links=$$('.rnav a'),secs=$$('.rm');
if(io&&links.length){var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){links.forEach(function(a){if(a.getAttribute('href')==='#'+e.target.id)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current');});
 var a=$('.rnav a[aria-current]');if(a&&a.scrollIntoView&&!reduce){var box=a.parentNode;box.scrollTo({left:a.offsetLeft-20,behavior:'smooth'});}}});},{rootMargin:'-45% 0px -50% 0px'});secs.forEach(function(s){so.observe(s);});}
})();
