{
const $=id=>document.getElementById(id);
const A='ABCDEFGHIJKLMNOPQRSTUVWXYZ',N=26,STEP=360/N;
let k=1;
const mod=(a,n)=>((a%n)+n)%n;

function build(){
  const ring=(r,fs,fill,cls)=>[...A].map((L,i)=>`<g transform="rotate(${i*STEP} 200 200)"><text class="${cls}" data-i="${i}" x="200" y="${200-r}" text-anchor="middle" dominant-baseline="central" font-family="Cormorant Garamond,serif" font-weight="700" font-size="${fs}" fill="${fill}">${L}</text></g>`).join('');
  const ticks=(r1,r2,c)=>[...A].map((_,i)=>`<line x1="200" y1="${200-r1}" x2="200" y2="${200-r2}" stroke="${c}" stroke-width="1.2" transform="rotate(${(i+.5)*STEP} 200 200)"/>`).join('');
  $('svg').innerHTML=`
  <circle cx="203" cy="206" r="192" fill="#000" opacity=".1"/>
  <circle cx="200" cy="200" r="192" fill="#fff" stroke="var(--line)" stroke-width="2"/>
  ${ticks(192,140,'var(--line)')}
  <path d="M188 4 L212 4 L200 22Z" fill="var(--gold)"/>
  ${ring(166,26,'var(--ink)','o')}
  <g id="inner">
    <circle cx="200" cy="200" r="138" fill="var(--wax)"/>
    ${ticks(138,88,'#ffffff40')}
    ${ring(113,24,'#fff','in')}
    <circle cx="200" cy="200" r="86" fill="var(--waxd)"/>
  </g>
  <circle cx="200" cy="200" r="70" fill="var(--paper)" stroke="var(--line)" stroke-width="2"/>
  <text x="200" y="192" text-anchor="middle" font-family="Caveat,cursive" font-weight="700" font-size="26" fill="var(--mute)">fuera: secreto</text>
  <text x="200" y="222" text-anchor="middle" font-family="Caveat,cursive" font-weight="700" font-size="26" fill="var(--wax)">dentro: real</text>`;
}

function update(){
  $('inner').style.transform=`rotate(${k*STEP}deg)`;
  $('kv').textContent=k;
}

$('up').onclick=()=>{k=mod(k+1,N);update();};
$('dn').onclick=()=>{k=mod(k-1,N);update();};

const svg=$('svg');let drag=null;
const ang=e=>{const r=svg.getBoundingClientRect();return Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2)*180/Math.PI;};
svg.addEventListener('pointerdown',e=>{drag={a:ang(e),k};svg.setPointerCapture(e.pointerId);});
svg.addEventListener('pointermove',e=>{if(!drag)return;let d=ang(e)-drag.a;d=((d+540)%360)-180;const nk=mod(drag.k+Math.round(d/STEP),N);if(nk!==k){k=nk;update();}});
const end=()=>{drag=null;};
svg.addEventListener('pointerup',end);svg.addEventListener('pointercancel',end);

let opened=false;
function openEnv(){
  if(opened)return;opened=true;
  $('env').classList.add('open');
  setTimeout(()=>{$('envWrap').classList.add('gone');},1500);
  setTimeout(()=>{$('envWrap').style.display='none';$('letter').classList.add('show');window.scrollTo(0,0);},2050);
}
$('env').addEventListener('click',openEnv);

function showSheet(show,hide){
  $(hide).classList.remove('show','flip');
  $(show).classList.add('show');
  $(show).classList.remove('flip');void $(show).offsetWidth;$(show).classList.add('flip');
  window.scrollTo(0,0);
}
$('toPlain').onclick=()=>showSheet('plain','letter');
$('toCipher').onclick=()=>showSheet('letter','plain');

build();update();
}
