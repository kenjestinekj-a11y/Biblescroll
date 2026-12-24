(()=>{
const css=document.createElement('style');css.textContent=`html{background:var(--bg)}body,body[data-mood]{background:none}#sky{position:fixed;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none}
.text{text-shadow:0 2px 14px var(--bg),0 0 4px var(--bg)}#panel{background:var(--bg)}
.swatch{display:block;width:100%;min-height:76px;margin:10px 0;border-radius:18px;font:600 19px Georgia,serif;color:#fff;text-shadow:0 1px 6px #000;border:1px solid #fff4}
[data-look=Manuscript] .text{font-style:italic;text-shadow:none}[data-look=Manuscript] .text p::first-letter{font-size:2.6em;color:var(--hi);font-style:normal}[data-look=Manuscript] article{border:3px double var(--hi);border-radius:6px;margin:0 10px}`;
document.head.append(css);
const cv=document.createElement('canvas');cv.id='sky';document.body.prepend(cv);const g=cv.getContext('2d');
let W,H;const size=()=>{W=cv.width=innerWidth;H=cv.height=innerHeight};size();addEventListener('resize',size);
const R=i=>{const x=Math.sin(i*127.1)*43758.5453;return x-Math.floor(x)};
const fill=(a,b)=>{const q=g.createLinearGradient(0,0,0,H);q.addColorStop(0,a);q.addColorStop(1,b);g.fillStyle=q;g.fillRect(0,0,W,H)};
const dot=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
const glow=(x,y,r,c)=>{const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,c);q.addColorStop(1,'transparent');g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)};
const wave=(y,amp,len,p,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(0,H);for(let x=0;x<=W+12;x+=12)g.lineTo(x,y+Math.sin(x/len+p)*amp+Math.sin(x/len*2.3-p)*amp/3);g.lineTo(W,H);g.fill()};
// name: [background, ink, soft, accent, swatch, painter]
const T={
Midnight:['#101a33','#f6f1e6','#a9b4d0','#f0bd62','#101a33,#27386b',()=>{fill(getComputedStyle(document.body).getPropertyValue('--glow')||'#27386b','#101a33')}],
Genesis:['#05040f','#f4f0ff','#b5acd6','#ffd27a','#05040f,#5b2a86',t=>{fill('#05040f','#0d0822');glow(W*.2,H*.3,W*.8,'#5b2a8655');glow(W*.85,H*.7,W*.7,'#1b6f9a44');
 for(let i=0;i<220;i++){const d=R(i+9)*R(i+3),x=(R(i)*W+t*(4+d*20))%W;g.globalAlpha=.35+.65*Math.abs(Math.sin(t*(.3+R(i+5))+i));dot(x,R(i+1)*H,.4+d*2,'#fff')}g.globalAlpha=1;
 const p=(t%7)/.9;if(p<1){g.strokeStyle=`rgba(255,240,200,${1-p})`;g.beginPath();g.moveTo(W*(.9-p*.7),H*(.05+p*.3));g.lineTo(W*(.98-p*.7),H*(.02+p*.3));g.stroke()}}],
Galilee:['#06202f','#eef8ff','#9cc3d6','#ffdf9e','#06202f,#1c7c8c',t=>{fill('#08182e','#14506b');glow(W*.75,H*.18,150,'#fff3c966');dot(W*.75,H*.18,30,'#fff3d6');
 for(let i=0;i<5;i++)wave(H*(.68+i*.065),10+i*3,70+i*20,t*(.5+i*.2)*(i%2?1:-1),`hsla(${195-i*4},65%,${28-i*4}%,.75)`)}],
'Stained Glass':['#140b1c','#fff8ec','#d9c9e3','#ffd36b','#b3243b,#1f6fb2,#c98a12',t=>{const s=85,P=(i,j)=>[i*s+(R(i*31+j)-.5)*50,j*s+(R(j*17+i)-.5)*50];g.lineWidth=4;g.strokeStyle='#08050c';
 for(let i=-1;i<W/s+1;i++)for(let j=-1;j<H/s+1;j++){const a=P(i,j),b=P(i+1,j),c=P(i+1,j+1),d=P(i,j+1);[[a,b,c],[a,c,d]].forEach((q,k)=>{const n=i*97+j*13+k*7;g.fillStyle=`hsl(${[350,215,42,275,160][Math.floor(R(n)*5)]},70%,${24+12*Math.sin(t*.6+i*.5+j*.4+R(n+1)*3)}%)`;g.beginPath();q.forEach(v=>g.lineTo(...v));g.closePath();g.fill();g.stroke()})}
 glow(W/2,H/2,Math.max(W,H)*.55,'#0a0510e6')}],
'Burning Bush':['#120603','#fff1e0','#d9a98a','#ff9d42','#120603,#c2410c',t=>{fill('#120603','#2b0c04');glow(W/2,H*1.05,H*.6*(1+.04*Math.sin(t*7)),'#e8590caa');
 for(let i=0;i<110;i++){const p=(R(i)+t*(.04+R(i+2)*.09))%1;g.globalAlpha=1-p;dot(W*R(i+4)+Math.sin(t+i)*25*p,H*(1-p),1+R(i+6)*2.5*(1-p),`hsl(${20+R(i)*30},100%,62%)`)}g.globalAlpha=1}],
Aurora:['#031418','#ecfffa','#97cfc4','#8dffcf','#031418,#14a37f,#6b3fa0',t=>{fill('#020a14','#06232a');g.globalCompositeOperation='lighter';
 for(let k=0;k<3;k++)for(let x=0;x<W;x+=6){const y=H*(.22+k*.09)+Math.sin(x/140+t*.4+k*2)*55+Math.sin(x/53-t*.7)*18,h=H*.3,q=g.createLinearGradient(0,y-h/2,0,y+h/2),c=[155,185,275][k];q.addColorStop(0,'transparent');q.addColorStop(.75,`hsla(${c},90%,55%,${.09+.05*Math.sin(x/31+t+k)})`);q.addColorStop(1,'transparent');g.fillStyle=q;g.fillRect(x,y-h/2,6,h)}g.globalCompositeOperation='source-over'}],
'Noah’s Rainbow':['#18222e','#f4f8fc','#aebccd','#ffe08a','#d94f4f,#e0c341,#3c9d6b,#4a63c4',t=>{fill('#1b2735','#45586c');g.lineWidth=13;[0,30,52,120,205,240,275].forEach((h,i)=>{g.strokeStyle=`hsla(${h},85%,62%,.4)`;g.beginPath();g.arc(W/2,H*.82,Math.min(W*.72,H*.62)-i*13,Math.PI,0);g.stroke()});
 g.lineWidth=1;g.strokeStyle='#cfe4ff55';for(let i=0;i<130;i++){const x=R(i)*W,y=(R(i+1)*H+t*(380+R(i+2)*200))%H;g.beginPath();g.moveTo(x,y);g.lineTo(x-3,y+14);g.stroke()}}],
'Sunrise Glory':['#fff0d6','#2b1a2e','#6d4b62','#a83c12','#ffb36b,#f76f8e,#8f6bd1',t=>{fill('#b9c8f5','#ffd9a8');const x=W/2,y=H*.9;g.fillStyle='#ffffff40';for(let i=0;i<16;i++){const a=i*Math.PI/8+t*.04;g.beginPath();g.moveTo(x,y);g.arc(x,y,H*1.4,a,a+.17);g.fill()}glow(x,y,H*.45,'#fff6c0');wave(H*.92,14,110,0,'#e98c6f');wave(H*.96,10,80,2,'#b9606a')}],
Manuscript:['#ecdcb5','#35210f','#705331','#8e1f12','#d8bd85,#f3e6c4',()=>{fill('#f2e4bf','#e2cb99');for(let i=0;i<900;i++)dot(R(i)*W,R(i+1)*H,R(i+2)*1.6,'#6b4a1f22');glow(0,0,W*.6,'#8a5a1f33');glow(W,H,W*.7,'#8a5a1f44')}]};
let cur=load('look','Genesis');if(!T[cur])cur='Genesis';
function use(n){cur=n;save('look',n);const [bg,ink,soft,hi]=T[n],s=document.documentElement.style;s.setProperty('--bg',bg);s.setProperty('--ink',ink);s.setProperty('--soft',soft);s.setProperty('--hi',hi);document.body.dataset.look=n;T[n][5](performance.now()/1000+2)}
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;let last=0;
(function loop(ms=0){requestAnimationFrame(loop);if(!still&&ms-last>33){last=ms;T[cur][5](ms/1000+2)}})();
addEventListener('resize',()=>T[cur][5](2));
const btn=document.getElementById('theme');btn.textContent='Themes';
btn.onclick=()=>open([el('h2','Choose your world'),...Object.keys(T).map(n=>{const b=el('button',n+(n===cur?' ✓':''));b.className='swatch';b.style.background=`linear-gradient(120deg,${T[n][4]})`;b.onclick=()=>{use(n);document.getElementById('panel').hidden=true};return b})]);
use(cur);
})();
