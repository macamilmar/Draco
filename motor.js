// Motor de los juegos de mapa de Draco Ludens. Cada juego le pasa sus datos y sus textos.
window.crearJuego=({ID,CLAVE,DUR,NOMBRE,GRUPOS,MAPA,CENTRO,ZMAX,SMIN,PUNTO,RADIO=3,DERECHA=[],AJUSTE,PLEGAR,FRASES,PISTAS={},FACIL=()=>true,TITULO,INTRO,PIDE,TODOS,NOHAY,COMPLETO,ALT,TINTAS,alCambiar})=>{
const R=document.createElement('div');R.hidden=true;R.className='pantalla'+(PLEGAR?' compacto':'');
R.innerHTML=`<div class="barra"><div class="w"><div class="fila"><h1>${NOMBRE}</h1><a class="volver" href="#libro">Volver al libro</a></div>
<div class="fila"><input class="pais" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" aria-label="${PIDE}" disabled>
<div class="reloj"><svg viewBox="0 0 30 46" aria-hidden="true"><defs><clipPath id="ar-${ID}"><rect class="ar1" x="0" y="10" width="30" height="13"/></clipPath><clipPath id="ab-${ID}"><rect class="ab1" x="0" y="42" width="30" height="0"/></clipPath></defs><path d="M5 5H25C25 16 17 19 17 23S25 30 25 41H5C5 30 13 27 13 23S5 16 5 5z" fill="#cfe0e4"/><g fill="#c23a22"><path clip-path="url(#ar-${ID})" d="M7 8H23C23 16 16 19 15 23C14 19 7 16 7 8z"/><path clip-path="url(#ab-${ID})" d="M6 41C7 30 13 28 15 25C17 28 23 30 24 41z"/></g><path d="M2 4H28M2 42H28" stroke="#e6b63c" stroke-width="5" stroke-linecap="round"/></svg><span class="hora"></span></div></div>
<div class="fila dato"><b class="cuenta"></b><span class="aviso" role="status"></span><button class="pista" type="button"></button></div><p class="dada" role="status" hidden></p></div></div>
<div class="marco"><div class="lienzo"></div><div class="zoom"><button class="mas" aria-label="Acercar">+</button><button class="menos" aria-label="Alejar">−</button></div><div class="velo"></div></div>
<main class="w"><div class="mando"><div class="dragon"></div><div><h2 class="frase"></h2><div class="par botones"></div></div></div><div class="tintas">${TINTAS||''}</div><div class="rollos"></div></main>
<div class="vina"></div>`;
document.body.append(R);const $=c=>R.querySelector('.'+c);


const norm=t=>t.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g,'');
const P={},V={};
// Un artículo, un título o "villa", "puerto" y parecidas adelante son opcionales: "Quiaca", "Roca", "Madryn". Si lo que queda es también el comienzo
// de otro lugar ("Punta" y Punta Alta), espera un instante por si la persona sigue escribiendo.
const OPCIONAL=/^(el|la|los|las|libertador general|general|coronel|comandante|capitán|gobernador|presidente|presidencia de|presidencia|ministro|ingeniero|profesor|maquinista|intendente|doctor|dr\.?|fray|don|(?:villa|puerto|colonia|campo|ciudad)(?: del| de la| de)?) (?=\S{3})/i,firmes=new Set();
GRUPOS.forEach(([c,color,l],i)=>l.forEach(([id,n,x])=>{P[id]={id,n,c:i,color};[n,...(x||'').split(',')].forEach(v=>{if(!v)return;
(V[norm(v)]??=new Set()).add(id);firmes.add(norm(v));for(let q=v;OPCIONAL.test(q);){q=q.replace(OPCIONAL,'');(V[norm(q)]??=new Set()).add(id)}})}));
const TOTAL=Object.keys(P).length,formas=Object.keys(V);

// Estado: fase inicio | juego | pausa | fin
const PISTAS_MAX=5;let S={fase:'inicio',ok:[],resta:DUR,quedan:PISTAS_MAX},rec=null,fin=0,previo='',nuevoRec=false,seguro=false;
const guardar=()=>{try{localStorage.setItem(CLAVE,JSON.stringify({rec,S:foto()}))}catch{}};
const foto=()=>({...S,resta:S.fase==='juego'?Math.max(0,fin-Date.now()):S.resta});
const mmss=ms=>{const s=Math.ceil(ms/1000);return String(s/60|0).padStart(2,'0')+':'+String(s%60).padStart(2,'0')};

// ---------- mapa ----------
const {W,H,ALTO}=MAPA,L=$('lienzo'),olas=[];
for(let y=14;y<H;y+=26)for(let x=(y%52?10:36);x<W;x+=52)olas.push(`M${x} ${y}q5-5 10 0t10 0`);
const punto=Object.fromEntries(MAPA.puntos.map(([id,x,y])=>[id,[x,y]])),caribe=DERECHA;
const pos={};MAPA.paises.forEach(([id,,x,y,w])=>pos[id]={x,y,w});MAPA.puntos.forEach(([id,x,y])=>pos[id]={x,y,w:1.5,p:1});
for(const id in P){const o=pos[id];o.s=o.p?PUNTO:Math.max(o.p?1.5:SMIN,Math.min(20,o.w/P[id].n.length*1.55));o.lx=o.x;AJUSTE?.(id,o)}
L.innerHTML=`<svg class="m" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${ALT}"><defs><pattern id="rayas-${ID}" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45) scale(.5)"><rect width="5" height="5" fill="#fbf1d8"/><rect width="2" height="5" fill="#d9543c"/></pattern></defs>
<path d="${olas.join('')}" fill="none" stroke="#5f8abf" stroke-width="1"/>
${MAPA.fondo||''}<g stroke="#2c1d12" stroke-width=".8" stroke-linejoin="round">${MAPA.paises.map(([id,d])=>`<path data-i="${id}" d="${d}" fill="${P[id]?'#fbf1d8':'#c9b27c'}"/>`).join('')}</g>${MAPA.encima||''}
<g stroke="#2c1d12" stroke-width="1">${MAPA.puntos.map(([id,x,y])=>`<circle data-i="${id}" cx="${x}" cy="${y}" r="1.7" fill="#fbf1d8"/>`).join('')}</g><g class="nombres"></g><circle class="anillo" r="0" fill="none" stroke="#2c1d12" stroke-width="7"/><circle class="anillo" r="0" fill="none" stroke="#ffd23f" stroke-width="4"/></svg>`;
const m=$('m'),nombres=$('nombres'),rayas=m.querySelector('pattern'),formasMapa={};m.querySelectorAll('[data-i]').forEach(e=>(formasMapa[e.dataset.i]??=[]).push(e));
const anillos=[...m.querySelectorAll('.anillo')],circ=[...m.querySelectorAll('circle[data-i]')],et={};
let v={...CENTRO,z:1},cw=1,ch=1,anim=0,zEt=-1;
const zmin=()=>Math.min(cw/W,ch/ALTO);
const cerca=(a,lo,hi)=>lo>hi?(lo+hi)/2:Math.max(lo,Math.min(hi,a));
const etiqueta=(t)=>{const o=pos[t.dataset.n],a=o.s*v.z,f=Math.min(a,19)/v.z;t.style.display=a<9.5?'none':'';if(a<9.5)return;
t.setAttribute('font-size',f);t.setAttribute('stroke-width',f*.2);const c=caribe.includes(t.dataset.n);
t.setAttribute('x',c?o.x+7/v.z:o.lx);t.style.textAnchor=c?'start':'';t.setAttribute('y',o.p&&!c?o.y-14/v.z:o.y)};
const ponerAnillo=()=>{const o=S.fase==='juego'&&S.pista&&pos[S.pista];anillos.forEach(a=>{a.setAttribute('r',o?15/v.z:0);if(o){a.setAttribute('cx',o.x);a.setAttribute('cy',o.y)}})};
let pend=0;const pintar=()=>{if(pend)return;pend=requestAnimationFrame(()=>{pend=0;
v.z=Math.max(zmin(),Math.min(ZMAX,v.z));const w=cw/v.z,h=ch/v.z;v.x=cerca(v.x,w/2,W-w/2);v.y=cerca(v.y,h/2,ALTO+20-h/2);
m.setAttribute('viewBox',`${v.x-w/2} ${v.y-h/2} ${w} ${h}`);
if(zEt!==v.z){zEt=v.z;const r=Math.min(RADIO,4/v.z);rayas.setAttribute('patternTransform',`rotate(45) scale(${1.1/v.z})`);circ.forEach(c=>c.setAttribute('r',r));ponerAnillo();Object.values(et).forEach(etiqueta)}})};
const volar=(x,y,z)=>{cancelAnimationFrame(anim);const a={...v},t0=performance.now(),D=matchMedia('(prefers-reduced-motion:reduce)').matches?1:550;
const paso=t=>{const k=Math.min(1,Math.max(0,(t-t0)/D)),e=1-(1-k)**3;v.z=a.z*(z/a.z)**e;v.x=a.x+(x-a.x)*e;v.y=a.y+(y-a.y)*e;pintar();if(k<1)anim=requestAnimationFrame(paso)};anim=requestAnimationFrame(paso)};
const irA=ids=>{if(ids.length>1){const q=ids.map(i=>pos[i]),x0=Math.min(...q.map(o=>o.x-o.w/2)),x1=Math.max(...q.map(o=>o.x+o.w/2)),y0=Math.min(...q.map(o=>o.y-o.w/2)),y1=Math.max(...q.map(o=>o.y+o.w/2));
return volar((x0+x1)/2,(y0+y1)/2,Math.max(zmin(),Math.min(ZMAX,.8*Math.min(cw/(x1-x0),ch/(y1-y0)))))}
const o=pos[ids[0]],lo=Math.max(zmin(),11/o.s),hi=Math.max(lo,.75*cw/o.w);volar(o.x,o.y,Math.min(ZMAX,Math.max(lo,Math.min(hi,v.z))))};
const medir=()=>{if(L.clientWidth){cw=L.clientWidth;ch=L.clientHeight;pintar()}};
const roM=new ResizeObserver(medir);roM.observe(L);
const zoomEn=(k,px=cw/2,py=ch/2)=>{const z=Math.max(zmin(),Math.min(ZMAX,v.z*k)),d=1/v.z-1/z;v.x+=(px-cw/2)*d;v.y+=(py-ch/2)*d;v.z=z;pintar()};
const dedos=new Map();
L.onpointerdown=e=>{cancelAnimationFrame(anim);dedos.set(e.pointerId,[e.clientX,e.clientY]);try{L.setPointerCapture(e.pointerId)}catch{}};
L.onpointermove=e=>{const p=dedos.get(e.pointerId);if(!p)return;const n=[e.clientX,e.clientY];
if(dedos.size===1){v.x-=(n[0]-p[0])/v.z;v.y-=(n[1]-p[1])/v.z;dedos.set(e.pointerId,n);pintar()}
else{const o=[...dedos].find(([i])=>i!==e.pointerId)[1],b=L.getBoundingClientRect(),d=q=>Math.hypot(q[0]-o[0],q[1]-o[1])||1;
v.x-=(n[0]-p[0])/2/v.z;v.y-=(n[1]-p[1])/2/v.z;dedos.set(e.pointerId,n);zoomEn(d(n)/d(p),(n[0]+o[0])/2-b.left,(n[1]+o[1])/2-b.top)}};
L.onpointerup=L.onpointercancel=e=>dedos.delete(e.pointerId);
L.addEventListener('wheel',e=>{e.preventDefault();cancelAnimationFrame(anim);const b=L.getBoundingClientRect();zoomEn(Math.exp(-e.deltaY*.0018),e.clientX-b.left,e.clientY-b.top)},{passive:false});
// Tocar el mapa o los botones no cierra el teclado (si se cerrara, la página se movería bajo el dedo)
R.querySelectorAll('.marco,.mando,.pista').forEach(x=>x.addEventListener('mousedown',e=>{if(S.fase==='juego')e.preventDefault()}));
$('mas').onclick=()=>volar(v.x,v.y,Math.min(ZMAX,v.z*1.7));$('menos').onclick=()=>volar(v.x,v.y,Math.max(zmin(),v.z/1.7));

const pintaPais=(id,clase)=>{(formasMapa[id]||[]).forEach(e=>e.setAttribute('fill',clase==='ok'?P[id].color:clase==='no'?(e.tagName==='circle'?'#d9543c':`url(#rayas-${ID})`):'#fbf1d8'));
et[id]?.remove();delete et[id];if(!clase)return;
const t=document.createElementNS('http://www.w3.org/2000/svg','text');t.dataset.n=id;t.textContent=P[id].n;if(clase==='no')t.setAttribute('class','no');nombres.append(t);et[id]=t;etiqueta(t)};

// ---------- pantalla ----------
$('dragon').append(document.querySelector('.tapa .mini').cloneNode(true));
const nivel=n=>5-FRASES.findIndex(f=>n>=f[0]),ponerDragon=(el,n)=>el.dataset.d=nivel(n);
const dJuego=$('dragon').firstChild;
const orden=(a,b)=>P[a].n.localeCompare(P[b].n,'es');
const lacre=`<svg class="lacre" viewBox="0 0 80 80" aria-hidden="true"><path d="M40 4C52 0 60 10 68 16C78 24 74 36 77 46C78 60 64 64 56 72C44 80 34 74 24 72C10 68 8 56 4 46C0 32 10 26 14 16C20 6 30 8 40 4z" fill="#a82a18" stroke="#2c1d12" stroke-width="2"/><circle cx="40" cy="40" r="25" fill="#c23a22" stroke="#7d1c0e" stroke-width="3"/><text x="40" y="54" text-anchor="middle" font-family="Pirata One" font-size="42" fill="#7d1c0e">D</text></svg>`;
const rs=[];const rollo=i=>{const [n,c,l]=GRUPOS[i],si=new Set(S.ok),ids=l.map(p=>p[0]).sort(orden),ok=ids.filter(x=>si.has(x)),no=ids.filter(x=>!si.has(x)),ll=!no.length,f=S.fase==='fin';
rs[i].className='rollo'+(ll?' lleno':'');m.querySelector(`[data-g='${i}']`)?.setAttribute('fill',ll?c:'#fbf1d8');
const ab=rs[i].querySelector('details')?.open;rs[i].innerHTML=`${PLEGAR?`<details ${ab?'open':''}><summary>`:'<header>'}<svg viewBox="0 0 34 40" aria-hidden="true"><path d="M2 2H32V20C32 30 24 36 17 39C10 36 2 30 2 20z" fill="${c}" stroke="#2c1d12" stroke-width="3"/><path d="M17 3V37M3 17H31" stroke="#fdf5df" stroke-width="4"/></svg><h3>${n}</h3><b>${ok.length} / ${l.length}</b>${PLEGAR?'</summary>':'</header>'}<ul>${ok.map(x=>`<li>${P[x].n}</li>`).join('')}</ul>${ll?`<p class="falta">${COMPLETO}</p>${PLEGAR?'':lacre}`:`<p class="falta">${f?'Te faltaron:':(no.length===1?'Falta 1':'Faltan '+no.length)}</p>${f?`<ul>${no.map(x=>`<li class="no">${P[x].n}</li>`).join('')}</ul>`:''}`}${PLEGAR?`</details>${ll?lacre:''}`:''}`};
$('rollos').innerHTML=GRUPOS.map((c,i)=>`<section style="--c:${c[1]}"></section>`).join('');rs.push(...$('rollos').children);

const reloj=()=>{const r=foto().resta,k=r/DUR;$('hora').textContent=mmss(r);$('reloj').classList.toggle('poco',r<=60000&&S.fase!=='fin');
$('ar1').setAttribute('y',8+15*(1-k));$('ar1').setAttribute('height',15*k);$('ab1').setAttribute('y',41-16*(1-k));$('ab1').setAttribute('height',16*(1-k))};
const cuenta=()=>{const n=S.ok.length;$('cuenta').textContent=`${n} de ${TOTAL}`;ponerDragon(dJuego,n);$('frase').textContent=FRASES.find(f=>n>=f[0])[1]};
const b=(id,t,c='sec')=>`<button class="${c} ${id}">${t}</button>`;
const textoRec=()=>`${rec.n} de ${TOTAL}${rec.n===TOTAL?' en '+mmss(rec.t):''}`;
const vista=()=>{const f=S.fase,n=S.ok.length,inp=$('pais');inp.disabled=f!=='juego';
inp.placeholder=f==='juego'?PIDE:f==='pausa'?'En pausa':f==='fin'?'Partida terminada':'Tocá Empezar';if(f!=='juego'){inp.value='';previo=''}
const V0=$('velo');V0.hidden=f==='juego'||f==='fin'&&S.verMapa;V0.className='velo'+(f==='pausa'?' tapa-todo':'');
V0.innerHTML=f==='inicio'?`<div class="carta"><h2>${TITULO}</h2><p>${INTRO}${rec?`<br><b>Tu récord: ${textoRec()}</b>`:''}</p>${b('empezar','Empezar','boton')}</div>`
:f==='pausa'?`<div class="carta"><h2>En pausa</h2><p>Llevás ${n} de ${TOTAL} y te quedan ${mmss(S.resta)}.</p>${b('seguir','Seguir jugando','boton')}</div>`
:f==='fin'?`<div class="carta"><h2>${n===TOTAL?TODOS:S.resta<=0?'Se vació el reloj':'Fin de la partida'}</h2><p>Adivinaste <b>${n} de ${TOTAL}</b> (${Math.floor(n/TOTAL*100)} %) en ${mmss(DUR-S.resta)}${S.quedan<PISTAS_MAX?`, con ${PISTAS_MAX-S.quedan} ${PISTAS_MAX-S.quedan===1?'pista':'pistas'}`:''}.<br>${S.nr?'<b>¡Es tu nuevo récord!</b>':rec?'Tu récord: '+textoRec():''}</p><div class="par">${b('otra','Jugar de nuevo','boton')}${b('vermapa','Ver el mapa')}</div></div>`:'';
$('rollos').style.visibility=f==='pausa'?'hidden':'';
$('botones').innerHTML=f==='juego'?(seguro?b('rendirsi','Sí, rendirme')+b('rendirno','Seguir'):b('pausa','Pausar')+b('rendir','Rendirse')):f==='fin'?b('otra2','Jugar de nuevo'):'';
const on=(i,fn)=>{if($(i))$(i).onclick=fn};
on('empezar',empezar);on('otra',empezar);on('otra2',empezar);on('seguir',seguir);on('pausa',pausar);on('vermapa',()=>{S.verMapa=true;guardar();vista()});
on('rendir',()=>{seguro=true;vista()});on('rendirno',()=>{seguro=false;vista()});on('rendirsi',()=>terminar());
cuenta();reloj();verPista()};
const todo=()=>{const si=new Set(S.ok);for(const id in P)pintaPais(id,si.has(id)?'ok':S.fase==='fin'?'no':'');GRUPOS.forEach((c,i)=>rollo(i));vista()};

// ---------- pistas ----------
// Muestra la primera mitad de cada palabra, y enteras las cortas: "San Mart·· de los And··"
const molde=n=>n.split(' ').map(p=>{const l=[...p];return l.length<4?p:l.map((c,i)=>i<Math.ceil(l.length/2)?c:'·').join('')}).join(' ');
const verPista=()=>{const j=S.fase==='juego',b=$('pista');b.hidden=!j;b.disabled=!S.quedan;b.textContent=S.quedan?`Pista (${S.quedan})`:'Sin pistas';
const p=j&&P[S.pista];$('dada').hidden=!p;if(p)$('dada').innerHTML=`<b>${molde(p.n)}</b> <span>${GRUPOS[p.c][0]}, ${p.n.replace(/[^\p{L}\d]/gu,'').length} letras</span>`;ponerAnillo()};
// Primero los lugares conocidos y, entre esos, los que se están viendo en el mapa
$('pista').onclick=()=>{if(S.fase!=='juego'||!S.quedan)return;const si=new Set(S.ok),dadas=S.dadas||[],f=Object.keys(P).filter(i=>!si.has(i)&&!dadas.includes(i));if(!f.length)return;
const w=cw/v.z/2,h=ch/v.z/2,o=g=>g.length?g:null,seVe=i=>Math.abs(pos[i].x-v.x)<w&&Math.abs(pos[i].y-v.y)<h,con=f.filter(i=>FACIL(i)),l=o(con.filter(seVe))||o(con)||o(f.filter(seVe))||f;
S.pista=l[Math.random()*l.length|0];S.dadas=[...dadas,S.pista];S.quedan--;$('aviso').textContent='';verPista();irA([S.pista]);guardar()};

// ---------- partida ----------
const correr=()=>{fin=Date.now()+S.resta;S.fase='juego';seguro=false};
const empezar=()=>{S={fase:'juego',ok:[],resta:DUR,quedan:PISTAS_MAX};correr();$('aviso').textContent='';todo();guardar();scrollTo(0,0);$('pais').focus({preventScroll:true});medir();volar(CENTRO.x,CENTRO.y,zmin())};
const pausar=()=>{if(S.fase!=='juego')return;S.resta=foto().resta;S.fase='pausa';$('pais').blur();vista();guardar()};
const seguir=()=>{correr();vista();$('pais').focus({preventScroll:true});guardar()};
const terminar=()=>{S.resta=foto().resta;S.fase='fin';const n=S.ok.length,t=DUR-S.resta;S.nr=n>0&&(!rec||n>rec.n||n===rec.n&&n===TOTAL&&t<rec.t);if(S.nr)rec={n,t};
$('pais').blur();$('aviso').textContent='';guardar();todo();libro();scrollTo(0,0);volar(CENTRO.x,CENTRO.y,zmin())};
const libro=()=>alCambiar({rec,fase:S.fase,texto:rec?`Tu récord: ${textoRec()}`:'',d:nivel(rec?rec.n:0)});
const acierto=ids=>{S.ok.push(...ids);ids.forEach(id=>pintaPais(id,'ok'));if(ids.includes(S.pista))S.pista=null;verPista();const gs=[...new Set(ids.map(id=>P[id].c))];gs.forEach(rollo);irA(ids);cuenta();
const si=new Set(S.ok),llenos=gs.filter(g=>GRUPOS[g][2].every(p=>si.has(p[0])));
$('aviso').textContent=llenos.length?`¡${llenos.map(g=>GRUPOS[g][0]).join(' y ')}: completo!`:`¡${P[ids[0]].n}!${ids.length>1?` (${ids.length} en total)`:''}`;
guardar();if(S.ok.length===TOTAL)terminar()};
const faltan=k=>[...(V[k]||[])].filter(i=>!S.ok.includes(i)).sort((a,b)=>(norm(P[b].n)===k)-(norm(P[a].n)===k));
let espera=0;const largo=k=>formas.some(f=>f!==k&&f.startsWith(k));
$('pais').addEventListener('input',e=>{clearTimeout(espera);if(S.fase!=='juego')return;const i=e.target,t=norm(i.value);if(!t)return;
// "previo" recuerda Guinea para completar Guinea-Bisáu aunque el casillero se haya vaciado
let k=t;
// Si lo que se marcó recién era el comienzo de un nombre más largo (Guinea → Guinea-Bisáu), espera a que se complete
if(previo&&formas.some(f=>f.startsWith(previo+t))){k=previo+t;if(!V[k])return;if(!faltan(k).length){i.value='';if(!largo(k))previo='';return}}
if(!V[k]){if(PISTAS[t])$('aviso').textContent=PISTAS[t];return}
const ids=faltan(k);
if(!ids.length){if(!largo(k)){$('aviso').textContent=`${P[[...V[k]][0]].n} ya estaba`;i.value='';previo=''}return}
const tomar=()=>{previo=largo(k)?k:'';i.value='';acierto(ids)};
if(firmes.has(k)||!formas.some(f=>f!==k&&f.startsWith(k)&&[...V[f]].some(x=>!V[k].has(x))))tomar();else espera=setTimeout(()=>{if(S.fase==='juego'&&norm(i.value)===t)tomar()},900)});
$('pais').addEventListener('keydown',e=>{if(e.key!=='Enter')return;e.preventDefault();clearTimeout(espera);const t=norm(e.target.value);if(!t)return;if(V[t]&&faltan(t).length){const ids=faltan(t);e.target.value='';previo='';acierto(ids);return}$('aviso').textContent=V[t]&&!faltan(t).length?`${P[[...V[t]][0]].n} ya estaba`:PISTAS[t]||NOHAY;if(V[t])e.target.value=''});
$('pais').onfocus=()=>document.body.classList.add('escribe');$('pais').onblur=()=>document.body.classList.remove('escribe');
setInterval(()=>{if(S.fase==='juego'){reloj();if(fin<=Date.now())terminar()}},250);
document.addEventListener('visibilitychange',()=>{if(document.hidden)pausar()});addEventListener('pagehide',pausar);

const mostrar=()=>{R.hidden=false;medir();if(S.fase!=='juego'){v={...CENTRO,z:zmin()};pintar()}};
const cargar=d=>{let g=null;try{g=JSON.parse(localStorage.getItem(CLAVE))}catch{}
if(g?.rec)rec=g.rec;if(d?.rec&&(!rec||d.rec.n>rec.n))rec=d.rec;const s=d?.S||g?.S;if(s&&Array.isArray(s.ok)){S={...s,ok:s.ok.filter(i=>P[i]),resta:Math.min(s.resta,DUR),quedan:s.quedan??PISTAS_MAX,pista:P[s.pista]?s.pista:null};if(S.fase==='juego')S.fase='pausa'}todo();libro()};
return{R,mostrar,ocultar:()=>{pausar();R.hidden=true;libro()},cargar,estado:()=>({rec,S:foto()})};
};
