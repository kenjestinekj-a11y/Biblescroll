const NAMES='Genesis,Exodus,Leviticus,Numbers,Deuteronomy,Joshua,Judges,Ruth,1 Samuel,2 Samuel,1 Kings,2 Kings,1 Chronicles,2 Chronicles,Ezra,Nehemiah,Esther,Job,Psalms,Proverbs,Ecclesiastes,Song of Solomon,Isaiah,Jeremiah,Lamentations,Ezekiel,Daniel,Hosea,Joel,Amos,Obadiah,Jonah,Micah,Nahum,Habakkuk,Zephaniah,Haggai,Zechariah,Malachi,Matthew,Mark,Luke,John,Acts,Romans,1 Corinthians,2 Corinthians,Galatians,Ephesians,Philippians,Colossians,1 Thessalonians,2 Thessalonians,1 Timothy,2 Timothy,Titus,Philemon,Hebrews,James,1 Peter,2 Peter,1 John,2 John,3 John,Jude,Revelation'.split(',');
const POOL={
anxious:'Philippians 4:6;Philippians 4:7;1 Peter 5:7;Matthew 6:34;Isaiah 41:10;John 14:27;Psalms 56:3;Psalms 94:19;2 Timothy 1:7;Psalms 46:1',
grateful:'1 Thessalonians 5:18;Psalms 107:1;Psalms 100:4;James 1:17;Psalms 118:24;Colossians 3:15;Psalms 9:1;Psalms 136:1',
tired:'Matthew 11:28;Isaiah 40:31;Isaiah 40:29;Psalms 23:2;Galatians 6:9;Psalms 73:26;Exodus 33:14;2 Corinthians 12:9',
motivation:'Joshua 1:9;Philippians 4:13;Colossians 3:23;Proverbs 16:3;1 Corinthians 9:24;Hebrews 12:1;Proverbs 13:4;2 Chronicles 15:7;Proverbs 21:5',
temptation:'1 Corinthians 10:13;James 4:7;Matthew 26:41;Psalms 119:11;Galatians 5:16;Hebrews 4:15;James 1:12;Proverbs 4:23',
hope:'Jeremiah 29:11;Romans 15:13;Romans 8:28;Lamentations 3:22;Lamentations 3:23;Psalms 30:5;Hebrews 11:1;Revelation 21:4;John 3:16;Romans 8:38'};
const $=id=>document.getElementById(id),load=(k,d)=>{try{return JSON.parse(localStorage[k])??d}catch{return d}},save=(k,v)=>{try{localStorage[k]=JSON.stringify(v)}catch{}};
let bible,all=[],saved=load('saved',[]),set=load('set',{size:28,light:false,whole:false}),stat=load('stat',{day:'',streak:0,read:0}),deck,n,seen;
const ref=id=>{const[b,c,v]=id.split('.').map(Number);return `${NAMES[b]} ${c+1}:${v+1}`},text=id=>{const[b,c,v]=id.split('.');return bible[b][c][v]};
const toId=r=>{const m=r.match(/^(.*) (\d+):(\d+)$/);return `${NAMES.indexOf(m[1])}.${m[2]-1}.${m[3]-1}`};
function shuffle(a,s){a=[...a];for(let i=a.length-1;i>0;i--){s=(s*48271)%2147483647;const j=s%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
function start(){const mood=$('mood').value,whole=set.whole&&!mood;document.body.dataset.mood=mood;
 const ids=whole?all:(mood?POOL[mood]:Object.values(POOL).join(';')).split(';').map(toId).filter(text);
 const key='deck-'+(mood||(whole?'all':'curated'));let s=load(key,null);
 if(!s||s.pos>=ids.length)s={seed:1+Math.floor(Math.random()*2e9),pos:0};
 deck={ids,key,s,order:shuffle(ids,s.seed)};n=s.pos;seen=new Set();$('feed').innerHTML='';more();$('feed').scrollTop=0}
function more(){for(let k=0;k<5;k++){const i=n%deck.ids.length;if(n&&!i)deck={...deck,s:{seed:deck.s.seed+1,pos:0},order:shuffle(deck.ids,deck.s.seed+1)};
 card(deck.order[i],i,deck.s);n++}}
function card(id,i,s){const a=document.createElement('article');a.dataset.id=id;
 a.innerHTML=`<div class="text"><p></p></div><h2>${ref(id)}</h2><div class="row"><button data-a="ctx">Read in context</button><button data-a="save" aria-pressed="${saved.includes(id)}">${saved.includes(id)?'Saved':'Save'}</button><button data-a="copy">Copy</button><button data-a="share">Share</button></div>`;
 a.querySelector('p').textContent=text(id);a.info={i,s,key:deck.key};$('feed').append(a);io.observe(a)}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const a=e.target,{i,s,key}=a.info;a.classList.add('in');
 if(!seen.has(a)){seen.add(a);save(key,{seed:s.seed,pos:i+1});visit();stat.read++;save('stat',stat);show()}
 if(!a.nextElementSibling?.nextElementSibling)more()}),{threshold:.6});
function visit(){const d=new Date(),t=d.toDateString();if(stat.day===t)return;d.setDate(d.getDate()-1);stat.streak=stat.day===d.toDateString()?stat.streak+1:1;stat.day=t}
function show(){$('stats').textContent=`${stat.streak}d streak, ${stat.read} read`}
function toggle(a){const id=a.dataset.id;saved=saved.includes(id)?saved.filter(x=>x!==id):[id,...saved];save('saved',saved);const q=a.querySelector('[data-a=save]');q.textContent=saved.includes(id)?'Saved':'Save';q.setAttribute('aria-pressed',saved.includes(id))}
function open(nodes){$('body').replaceChildren(...nodes);$('panel').hidden=false;$('panel').scrollTop=0}
const el=(t,x)=>Object.assign(document.createElement(t),{textContent:x});
let last=0,lastA;
$('feed').onclick=async e=>{const a=e.target.closest('article');if(!a)return;const id=a.dataset.id,act=e.target.dataset.a,msg=`“${text(id)}” ${ref(id)} (WEB)`;
 if(!act){if(a===lastA&&Date.now()-last<350){if(!saved.includes(id))toggle(a);last=0}else{last=Date.now();lastA=a}return}
 if(act==='save')toggle(a);
 if(act==='copy'||(act==='share'&&!navigator.share)){try{await navigator.clipboard.writeText(msg);e.target.textContent='Copied'}catch{}}
 else if(act==='share')navigator.share({text:msg}).catch(()=>{});
 if(act==='ctx'){const[b,c,v]=id.split('.').map(Number);const ps=bible[b][c].map((t,j)=>{const p=el('p','');p.append(el('sup',j+1+' '),t);if(j===v)p.className='mark';return p});open([el('h2',`${NAMES[b]} ${c+1}`),...ps]);ps[v].scrollIntoView({block:'center'})}};
$('savedTab').onclick=()=>open([el('h2','Saved verses'),...(saved.length?saved.map(id=>{const d=el('div','');const x=el('button','Remove');x.onclick=()=>{saved=saved.filter(y=>y!==id);save('saved',saved);d.remove();document.querySelectorAll(`[data-id="${id}"] [data-a=save]`).forEach(b=>{b.textContent='Save';b.setAttribute('aria-pressed','false')})};d.append(el('p',text(id)),el('h2',ref(id)),x);return d}):[el('p','Double-tap a verse to save it.')])]);
$('close').onclick=$('home').onclick=()=>$('panel').hidden=true;
function look(){const r=document.documentElement;r.classList.toggle('light',set.light);r.style.setProperty('--size',set.size+'px');$('theme').textContent=set.light?'Dark':'Light';$('whole').textContent=set.whole?'Whole Bible':'Curated';save('set',set)}
$('theme').onclick=()=>{set.light=!set.light;look()};
$('big').onclick=()=>{set.size=Math.min(44,set.size+2);look()};$('small').onclick=()=>{set.size=Math.max(18,set.size-2);look()};
$('whole').onclick=()=>{set.whole=!set.whole;$('mood').value='';look();start()};$('mood').onchange=start;
look();show();
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js');
const db=()=>new Promise((y,no)=>{const q=indexedDB.open('vs',1);q.onupgradeneeded=()=>q.result.createObjectStore('s');q.onsuccess=()=>y(q.result);q.onerror=no});
const store=async v=>{const d=await db();return new Promise((y,no)=>{const t=d.transaction('s','readwrite'),s=t.objectStore('s'),q=v?s.put(v,'b'):s.get('b');t.oncomplete=()=>y(q.result);t.onerror=no})};
function ready(j){bible=j;all=[];j.forEach((b,i)=>b.forEach((c,x)=>c.forEach((t,v)=>t&&all.push(`${i}.${x}.${v}`))));start()}
async function unzip(f){const buf=await f.arrayBuffer(),d=new DataView(buf),u=new Uint8Array(buf);let e=buf.byteLength-22;while(d.getUint32(e,true)!==0x06054b50)e--;
let p=d.getUint32(e+16,true);for(let k=d.getUint16(e+10,true);k--;){const len=d.getUint16(p+28,true),name=new TextDecoder().decode(u.slice(p+46,p+46+len));
if(name.endsWith('_vpl.txt')){const o=d.getUint32(p+42,true),from=o+30+d.getUint16(o+26,true)+d.getUint16(o+28,true),data=new Blob([u.slice(from,from+d.getUint32(p+20,true))]);
return new Response(d.getUint16(p+10,true)?data.stream().pipeThrough(new DecompressionStream('deflate-raw')):data).text()}
p+=46+len+d.getUint16(p+30,true)+d.getUint16(p+32,true)}throw 0}
function parse(s){const books=new Map;for(const line of s.split('\n')){const x=line.replace(/^\uFEFF/,'').trim().match(/^(\S+) (\d+):(\d+) ?(.*)$/);if(!x)continue;const[,b,c,v,t]=x;if(!books.has(b))books.set(b,[]);((books.get(b))[c-1]??=[])[v-1]=t.replace(/¶/g,'').trim()}
const out=[...books.values()].map(b=>Array.from(b,c=>Array.from(c||[],v=>v||'')));if(out.length!==66||out.flat(2).filter(Boolean).length<31000)throw 0;return out}
function ask(msg){const f=el('input','');f.type='file';f.accept='.zip,.txt';const m=el('p',msg);$('feed').replaceChildren(el('h2','Add your Bible file'),m,f);
f.onchange=async()=>{try{m.textContent='Loading…';const x=f.files[0],j=parse(x.name.endsWith('.zip')?await unzip(x):await x.text());await store(j);navigator.storage?.persist?.();ready(j)}catch{m.textContent='That file did not load. Choose engwebp_vpl.zip.'}}}
store().then(j=>j?ready(j):ask('Choose engwebp_vpl.zip from your downloads.')).catch(()=>ask('Choose engwebp_vpl.zip from your downloads.'));
