(function(){
var fig=document.getElementById('el');if(!fig)return;
var svg=fig.querySelector('svg'),sc=[].slice.call(fig.querySelectorAll('.sc')),
tabs=[].slice.call(fig.querySelectorAll('[data-go]')),pb=document.getElementById('elPlay'),
lab=document.getElementById('elLabel'),reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var idx=0,timer=0,playing=false,ended=false;
fig.classList.add('el-js');
function mark(i){tabs.forEach(function(b,k){b.setAttribute('aria-pressed',k===i?'true':'false')});if(lab)lab.textContent=sc[i].getAttribute('data-label')}
function show(i,mode){idx=i;sc.forEach(function(s,k){s.classList.toggle('on',k===i);s.classList.remove('run');s.classList.toggle('done',k===i&&mode==='done')});
 if(mode==='run'){void svg.getBoundingClientRect();sc[i].classList.add('run')}mark(i)}
function btn(){pb.textContent=ended?'Replay':(playing?'Pause':'Play');pb.setAttribute('aria-pressed',playing?'true':'false')}
function run(i){clearTimeout(timer);ended=false;playing=true;show(i,'run');btn();
 timer=setTimeout(function(){if(i<sc.length-1){svg.classList.add('sw');timer=setTimeout(function(){svg.classList.remove('sw');run(i+1)},260)}else{playing=false;ended=true;show(i,'done');btn()}},2900)}
function stop(){clearTimeout(timer);playing=false;svg.classList.remove('sw')}
pb.addEventListener('click',function(){if(playing){stop();show(idx,'done');btn()}else if(ended){run(0)}else{run(idx)}});
tabs.forEach(function(b,k){b.addEventListener('click',function(){stop();ended=false;show(k,'done');btn()})});
btn();
if(reduce){pb.hidden=true;show(0,'done');return}
show(0,'done');
function start(){if(fig.__s)return;fig.__s=1;run(0)}
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(e){if(e[0].isIntersecting){io.disconnect();start()}},{threshold:.4});io.observe(fig)}else start();
})();
