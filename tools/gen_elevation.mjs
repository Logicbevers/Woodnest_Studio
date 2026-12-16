// Generates the static SVG for the Home "Drawn for the room" elevation (3 scenes).
// Usage: node tools/gen_elevation.mjs  -> prints svg inner markup
let n=0;const D=()=>Math.min(n++*0.06,0.9).toFixed(2)+'s';
const rp=(x,y,w,h)=>`M${x} ${y}h${w}v${h}h${-w}z`;
const S=(d,c='')=>`<path${c?` class="${c}"`:''} d="${d}" pathLength="1" style="--d:${D()}"/>`;
const F=(d,c='f')=>`<path class="${c}" d="${d}"/>`;
const T=(x,y,t)=>`<text class="t" x="${x}" y="${y}" text-anchor="middle">${t}</text>`;
function dims(){n=14;return S('M60 414h480M60 408v12M540 408v12','dim')+S('M578 40v350M572 40h12M572 390h12','dim')+T(300,408,'W')+T(592,218,'H')+S('M30 390h540','dim')}
function wardrobe(){n=0;let fills='',lines='';
 for(let i=0;i<3;i++)fills+=F(rp(66+i*117,46,111,338));
 fills+=F(rp(417,46,111,338),'f2')+F(rp(417,46,111,338),'g');
 lines+=S(rp(60,40,480,350));
 for(let i=0;i<3;i++){lines+=S(rp(66+i*117,46,111,338));}
 lines+=S('M171 188A14 14 0 0 1 171 216Z')+S('M288 188A14 14 0 0 1 288 216Z')+S('M405 188A14 14 0 0 1 405 216Z');
 for(const y of [120,190,260,330])lines+=S(`M417 ${y}h111`);
 lines+=S('M417 46v338M528 46v338','cu');
 return fills+lines+dims();}
function media(){n=0;let fills='',lines='';
 fills+=F(rp(66,46,468,250))+F(rp(170,60,260,240),'f2')+F(rp(170,60,260,240),'g')+F(rp(215,115,170,100),'tv')+F(rp(66,304,468,80));
 lines+=S(rp(60,40,480,350));
 let sl='';for(let x=170;x<=430;x+=13)sl+=`M${x} 60V300`;
 lines+=S(sl);
 lines+=S('M313 60V300M326 60V300','cu');
 lines+=S(rp(215,115,170,100));
 for(const y of [100,160,220,280]){lines+=S(`M66 ${y}h94M440 ${y}h94`);}
 lines+=S(rp(66,304,468,80))+S('M222 304v80M378 304v80')+S('M140 336v16M296 336v16M452 336v16');
 return fills+lines+dims();}
function library(){n=0;let fills='',lines='';
 const shelves=[110,170,230,290];let seed=7;const rnd=()=>(seed=(seed*9301+49297)%233280)/233280;
 for(let b=0;b<3;b++){const x0=66+b*158;
  fills+=F(rp(x0,46,152,338));if(b===1)fills+=F(rp(x0,46,152,250),'g');
  lines+=S(rp(x0,46,152,338));
  for(const y of shelves){lines+=S(`M${x0} ${y}h152`);}
  lines+=S(rp(x0,296,152,88))+S(`M${x0+60} 338h32`);
  let bi=0;
  for(const y of shelves){let x=x0+8,d='';while(x<x0+138){const w=6+Math.round(rnd()*6),h=26+Math.round(rnd()*26);if(x+w>x0+144)break;d+=`M${x} ${y}v${-h}h${w}v${h}`;x+=w+1;}
   lines+=S(d);}
 }
 lines+=S(rp(60,40,480,350));
 return fills+lines+dims();}
const sc=(i,a,l)=>`<g class="sc${i===0?' on done':''}" data-i="${i}" data-label="${l}">${a}</g>`;
process.stdout.write(`<defs><linearGradient id="elG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F0A468" stop-opacity=".6"/><stop offset="1" stop-color="#F0A468" stop-opacity="0"/></linearGradient></defs>`+sc(0,wardrobe(),'Wardrobes')+sc(1,media(),'Media walls')+sc(2,library(),'Libraries'));
