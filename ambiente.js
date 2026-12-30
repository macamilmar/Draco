// Música, efectos, transiciones y menú de toda la página. No toca los juegos: mira qué pantalla está abierta y reacciona.
{
const CLAVE='draco:ajustes',BASE={musica:true,sonidos:true,animaciones:true,volumen:50};
let A={...BASE};try{A={...BASE,...JSON.parse(localStorage.getItem(CLAVE)||'{}')}}catch{}
const guardar=()=>{try{localStorage.setItem(CLAVE,JSON.stringify(A))}catch{}};
const version=(document.currentScript?.src||'').split('?')[1],quieto=()=>!A.animaciones||matchMedia('(prefers-reduced-motion:reduce)').matches;

document.head.insertAdjacentHTML('beforeend',`<style>
.sin-anim *,.sin-anim *::before,.sin-anim *::after{animation:none!important;transition:none!important}
.engranaje{flex:none;display:grid;place-items:center;width:44px;height:44px;padding:0;background:none;border:0;color:var(--oro);cursor:pointer}.engranaje svg{width:28px;height:28px;display:block}
.tapa{position:relative;padding-top:36px!important}.tapa .engranaje{position:absolute;top:2px;right:max(8px,calc(50% - 492px))}
.barra .fila:first-child{gap:8px}
.vuelta{position:fixed;inset:0;z-index:50;pointer-events:none;perspective:1500px;overflow:hidden}
.vuelta i{position:absolute;inset:0;background:linear-gradient(90deg,#d9c08a,var(--perg) 9%,var(--perg) 88%,#e3cd97);box-shadow:0 0 40px #2c1d1288;border:5px solid var(--oro);outline:3px solid var(--tinta);outline-offset:-10px;transform-origin:left;backface-visibility:hidden;animation:pasar .56s cubic-bezier(.45,.05,.6,1) forwards}
.vuelta.atras i{transform-origin:right;animation-name:volver}
@keyframes pasar{to{transform:rotateY(-104deg)}}@keyframes volver{to{transform:rotateY(104deg)}}
.giro.quieta{animation:sello .34s cubic-bezier(.3,1.5,.5,1)}@keyframes sello{from{transform:scale(1.55) rotate(-9deg);opacity:.3}70%{transform:scale(.95) rotate(1deg);opacity:1}}
.velo:not([hidden]) .carta{animation:carta .3s ease-out}@keyframes carta{from{transform:translateY(16px) scale(.97);opacity:0}}
.mini.salto{animation:salto .5s ease-out}@keyframes salto{40%{transform:scale(1.09) rotate(-2deg)}}
.buscador{position:relative;display:flex;align-items:center;margin-bottom:6px}.buscador svg{position:absolute;left:13px;width:26px;height:26px;pointer-events:none}
.buscador input{appearance:none;width:100%;min-height:54px;margin:0;padding:4px 52px 4px 50px;background:#fdf5df;color:var(--tinta);border:2px solid var(--tinta);border-radius:4px;outline-offset:2px;box-shadow:inset 0 0 0 3px #fdf5df,inset 0 0 0 4.5px var(--oro);font:700 20px Almendra,serif}.buscador input::placeholder{color:#6d5638;font-weight:400;opacity:1}.buscador input::-webkit-search-cancel-button{display:none}
.buscador button{position:absolute;right:4px;width:46px;height:46px;background:none;border:0;font:700 28px/1 Alegreya,serif;cursor:pointer}
.caps .cap.primera{border-top:0}.sinjuego{padding-block:22px 26px;text-align:center;font-size:19px}.sinjuego .boton{margin-top:12px}.solo-oir{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
.compartir{display:inline-flex;align-items:center;text-decoration:none}
.menu{width:min(100% - 24px,520px);max-height:calc(100% - 32px);margin:auto;padding:0;background:var(--perg);color:var(--tinta);border:3px solid var(--tinta);outline:5px solid var(--oro);border-radius:2px;overflow:auto;overscroll-behavior:contain}
.menu[open]{animation:carta .26s ease-out}.menu::backdrop{background:#152c57cc}
.menu .hoja{padding:14px 18px 20px}.menu header{display:flex;align-items:center;justify-content:space-between}.menu h2{font-size:36px}.menu h3{font-size:27px;margin-top:20px}
.menu .cerrar{width:44px;height:44px;margin-right:-8px;background:none;border:0;font:700 32px/1 Alegreya,serif;cursor:pointer}
:is(.menu,.amigos) .linea{display:flex;align-items:center;justify-content:space-between;gap:14px;min-height:54px;border-bottom:1px solid #2c1d1255;font-weight:700;cursor:pointer}
:is(.menu,.amigos) input[type=checkbox]{appearance:none;flex:none;position:relative;width:58px;height:32px;margin:0;background:#d8c89f;border:2px solid var(--tinta);border-radius:17px;cursor:pointer;transition:background .15s}
:is(.menu,.amigos) input[type=checkbox]::after{content:"";position:absolute;top:2px;left:2px;width:24px;height:24px;box-sizing:border-box;background:#fdf5df;border:2px solid var(--tinta);border-radius:50%;transition:transform .15s}
:is(.menu,.amigos) input[type=checkbox]:checked{background:var(--verde)}:is(.menu,.amigos) input[type=checkbox]:checked::after{transform:translateX(26px)}
.menu input[type=range]{flex:1;max-width:230px;height:44px;accent-color:var(--berm)}
.menu details{border-bottom:1px solid #2c1d1255}.menu summary{min-height:50px;display:flex;align-items:center;justify-content:space-between;font-weight:700;cursor:pointer;list-style:none}.menu summary::-webkit-details-marker{display:none}
.menu summary::after{content:"";width:9px;height:9px;border:solid var(--tinta);border-width:0 3px 3px 0;transform:rotate(45deg);margin-right:6px}.menu details[open]>summary::after{transform:rotate(225deg)}.menu details p{padding-bottom:12px}
.menu form{display:grid;gap:8px;margin-top:8px}.menu textarea,.menu .firma{width:100%;background:#fffaf0;border:2px solid var(--tinta);border-radius:3px;padding:9px 12px;font:400 17px/1.4 Alegreya,serif;color:var(--tinta)}.menu textarea{min-height:104px;resize:vertical}.menu .firma{min-height:48px}
.menu .boton{justify-self:start;margin-top:4px}.menu .boton:disabled{opacity:.5}.menu .respuesta{font-weight:700}.menu .respuesta:empty{display:none}
</style>`);
const aplicar=()=>document.documentElement.classList.toggle('sin-anim',!A.animaciones);aplicar();

// ---------- sonido ----------
let ctx=null,gM,gF,pista=null,cargaM=null,cargaF=null;const fx={};
const bytes=b=>Uint8Array.from(atob(b),c=>c.charCodeAt(0)).buffer,abrirAudio=b=>new Promise((ok,no)=>ctx.decodeAudioData(b,ok,no));
const volumenes=()=>{if(!ctx)return;const v=(A.volumen/100)**1.4,t=ctx.currentTime;gM.gain.setTargetAtTime(A.musica?v*.75:0,t,.25);gF.gain.setTargetAtTime(A.sonidos?Math.min(1,v*1.9):0,t,.02)};
const traerMusica=()=>cargaM??=new Promise((ok,no)=>{if(window.MUSICA)return ok();const s=document.createElement('script');s.src='musica.js'+(version?'?'+version:'');s.onload=ok;s.onerror=()=>{s.remove();cargaM=null;no(new Error('sin música'))};document.head.append(s)}).then(()=>abrirAudio(bytes(MUSICA.mp3)));
const tocar=async()=>{if(!ctx||!A.musica||pista)return;try{const b=await traerMusica();if(pista||!A.musica)return;pista=ctx.createBufferSource();pista.buffer=b;pista.loop=true;pista.loopStart=.1;pista.loopEnd=.1+MUSICA.dura;pista.connect(gM);pista.start(0,.2)}catch(e){console.warn(e)}};
const callar=()=>{const p=pista;pista=null;if(p)setTimeout(()=>p.stop(),900)};
// Los navegadores solo dejan sonar después del primer toque
const despertar=()=>{if(!ctx){const C=window.AudioContext||window.webkitAudioContext;if(!C)return;ctx=new C();gM=ctx.createGain();gF=ctx.createGain();gM.gain.value=0;gF.gain.value=0;gM.connect(ctx.destination);gF.connect(ctx.destination);
cargaF=Promise.all(Object.entries(window.EFECTOS||{}).map(async([k,b])=>{fx[k]=await abrirAudio(bytes(b))})).catch(e=>console.warn(e));volumenes();tocar()}if(ctx.state==='suspended'&&!document.hidden)ctx.resume()};
for(const e of['pointerup','click','keydown'])document.addEventListener(e,despertar,true);
const suena=async k=>{if(!ctx||!A.sonidos||document.hidden)return;const t=performance.now();if(!fx[k])await cargaF;if(!fx[k]||performance.now()-t>900)return;const s=ctx.createBufferSource();s.buffer=fx[k];s.connect(gF);s.start();(window.AMBIENTE.historia??=[]).push(k)};
document.addEventListener('visibilitychange',()=>{if(!ctx)return;document.hidden?ctx.suspend():ctx.resume()});

// ---------- transiciones ----------
let listo=false;const hoja=atras=>{if(quieto())return;document.querySelector('.vuelta')?.remove();const d=document.createElement('div');d.className='vuelta'+(atras?' atras':'');d.innerHTML='<i></i>';document.body.append(d);d.firstChild.onanimationend=()=>d.remove();setTimeout(()=>d.remove(),900)};
// Los números suben hasta su valor
const contar=l=>{if(quieto())return;for(const e of l){const x=/^(\d+)(.*)$/s.exec(e.textContent);if(!x||+x[1]<2)continue;const t0=performance.now(),fin=+x[1];const p=t=>{if(!e.isConnected)return;const k=Math.min(1,Math.max(0,(t-t0)/800));e.textContent=Math.round(fin*(1-(1-k)**3))+x[2];if(k<1)requestAnimationFrame(p)};p(t0)}};

// ---------- buscador ----------
// Cada capítulo trae sus palabras clave en data-claves; se busca por el comienzo de cada palabra, sin tildes
const llano=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''),partir=t=>llano(t).split(/[^a-z0-9]+/).filter(Boolean),SOBRAN=new Set('el la los las un una de del y o con para por a en que juego juegos jugar'.split(' '));
const buscador=()=>{const caps=[...document.querySelectorAll('.cap')];if(!caps.length)return;const claves=caps.map(c=>partir(c.querySelector('h2').textContent+' '+(c.dataset.claves||'')));
caps[0].insertAdjacentHTML('beforebegin',`<form class="buscador" role="search"><svg viewBox="0 0 26 26" aria-hidden="true"><path d="M16 16 23 23" stroke="#2c1d12" stroke-width="5" stroke-linecap="round"/><path d="M16 16 23 23" stroke="#c23a22" stroke-width="2" stroke-linecap="round"/><circle cx="10.5" cy="10.5" r="7.5" fill="#8fb8c4" stroke="#2c1d12" stroke-width="2.4"/></svg><input type="search" id="buscar-juego" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="search" maxlength="60" aria-label="Buscar un juego" placeholder="Buscar un juego"><button type="button" aria-label="Borrar la búsqueda" hidden>×</button></form><p class="solo-oir" role="status"></p>`);
caps.at(-1).insertAdjacentHTML('afterend','<div class="sinjuego" hidden><p>No hay ningún juego así todavía.</p><button type="button" class="boton">Sugerir este juego</button></div>');
const f=document.querySelector('.buscador'),i=f.querySelector('input'),x=f.querySelector('button'),oir=f.nextElementSibling,no=document.querySelector('.sinjuego');
const filtrar=()=>{const todas=partir(i.value),q=todas.filter(p=>!SOBRAN.has(p));let n=0;caps.forEach((c,k)=>{const va=q.every(p=>claves[k].some(w=>w.startsWith(p)));c.hidden=!va;c.classList.toggle('primera',va&&!n);if(va)n++});
x.hidden=!i.value;no.hidden=!!n;oir.textContent=q.length?n?`${n} ${n===1?'juego':'juegos'}`:'Ningún juego':''};
i.oninput=filtrar;x.onclick=()=>{i.value='';filtrar();i.focus()};f.onsubmit=e=>{e.preventDefault();i.blur()};
no.querySelector('button').onclick=()=>{const t=Q('.buzon textarea');if(t&&!t.value)t.value=`Me gustaría un juego de ${i.value.trim()}`;abrir(true)};filtrar()};

// ---------- mirar los juegos ----------
const mirar=()=>{const libro=document.getElementById('libro'),pantallas=[...document.querySelectorAll('.pantalla')];let abierta=!libro.hidden?null:pantallas.find(p=>!p.hidden);
new MutationObserver(()=>{const a=libro.hidden?pantallas.find(p=>!p.hidden)||null:null;if(a===abierta)return;const antes=abierta;abierta=a;if(!listo)return;
if(menu.open&&a)menu.close();if(antes&&a){hoja(false);return}hoja(!a);suena(a?'burbuja':'hoja')}).observe(document.body,{attributes:true,attributeFilter:['hidden'],subtree:true});
for(const p of pantallas){const h=p.querySelector('.hora');let ult='';if(h)new MutationObserver(()=>{const t=h.textContent;if(t===ult)return;const antes=ult;ult=t;const m=/^00:(\d\d)$/.exec(t),s=m&&+m[1];if(!p.hidden&&s>0&&s<=10&&antes&&antes>t)suena('tic')}).observe(h,{childList:true,characterData:true,subtree:true});
// En los mapas, el botón de compartir se suma a la tarjeta del final
const velo=p.querySelector('.velo');if(velo){const sumar=()=>{const par=velo.querySelector('.par');if(par&&par.querySelector('.otra')&&!par.querySelector('.compartir'))par.insertAdjacentHTML('beforeend',compartir(`🐉 Hice ${p.querySelector('.cuenta').textContent} en ${p.querySelector('h1').textContent}, de Draco Ludens.`))};new MutationObserver(sumar).observe(velo,{childList:true});sumar()}
for(const c of p.querySelectorAll('.velo,.cuerpo')){let habia=false;new MutationObserver(()=>{const hay=/nuevo récord/i.test(c.textContent);if(hay&&!habia&&!p.hidden)suena('dragon');habia=hay}).observe(c,{childList:true})}
const d=p.querySelector('.dragon .mini');if(d)new MutationObserver(l=>{if(p.hidden||l[0].oldValue===d.dataset.d||+l[0].oldValue>=+d.dataset.d)return;d.classList.remove('salto');void d.getBoundingClientRect();d.classList.add('salto')}).observe(d,{attributes:true,attributeFilter:['data-d'],attributeOldValue:true})}
const eng=`<svg viewBox="0 0 28 28" aria-hidden="true"><path d="M12 2h4l.7 3.3 2.2.9 2.9-1.8 2.8 2.8-1.8 2.9.9 2.2L27 13v3l-3.3.7-.9 2.2 1.8 2.9-2.8 2.8-2.9-1.8-2.2.9L16 27h-4l-.7-3.3-2.2-.9-2.9 1.8-2.8-2.8 1.8-2.9-.9-2.2L1 16v-3l3.3-.7.9-2.2-1.8-2.9 2.8-2.8 2.9 1.8 2.2-.9z" fill="currentColor" stroke="#2c1d12" stroke-width="1.4" stroke-linejoin="round"/><circle cx="14" cy="14.5" r="4.6" fill="#1f3f7a" stroke="#2c1d12" stroke-width="1.4"/></svg>`;
for(const x of[document.querySelector('.tapa'),...pantallas.map(p=>p.querySelector('.barra .fila'))]){const b=document.createElement('button');b.type='button';b.className='engranaje';b.setAttribute('aria-label','Menú y ajustes');b.innerHTML=eng;b.onclick=abrir;x.append(b)}
if(location.hash==='#comentarios')abrir(true);setTimeout(()=>listo=true,400)};

// ---------- menú ----------
let op={url:'https://macamilmar.github.io/Draco/'};const menu=document.createElement('dialog');menu.className='menu';menu.setAttribute('aria-label','Menú y ajustes');
const linea=(k,t)=>`<label class="linea"><span>${t}</span><input type="checkbox" role="switch" id="ajuste-${k}" data-k="${k}"></label>`;
menu.innerHTML=`<div class="hoja"><header><h2>Menú</h2><button type="button" class="cerrar" aria-label="Cerrar">×</button></header>
${linea('musica','Música')}${linea('sonidos','Sonidos')}<label class="linea"><span>Volumen</span><input type="range" id="ajuste-volumen" min="5" max="100" step="5"></label>${linea('animaciones','Animaciones')}
<h3>Cómo se juega</h3>
<details><summary>Mappa Mundi y Terra Argentea</summary><p>Escribí todos los lugares que sepas antes de que se vacíe el reloj. Se marcan solos en el mapa. No importan las tildes ni las mayúsculas, y tenés 5 pistas.</p></details>
<details><summary>Tuttos Fructis</summary><p>Elegí los temas, frená la letra y llená los casilleros. La palabra única vale 10, la repetida 5 y la vacía 0. Al cerrar cada letra podés anular las muy truchas.</p></details>
<details><summary>Tuttos Fructis con amigos</summary><p>Creá una sala y mandá el link. El primero que llena todo grita ¡Basta! y corta para todos. Después se ven las respuestas: si objetás una y los demás están de acuerdo, se anula. En la sala de espera se puede prender la regla de los 20 puntos. La sala guarda quién ganó cada partida: vuelvan con el mismo link.</p></details>
<details><summary>AM / PM</summary><p>Mirtha Legrand nació el 23 de febrero de 1927. Si el hecho pasó antes, tocá AM. Si pasó después, PM. Tenés 10 segundos por hecho y tres rosas: cada error te marchita una. Los hechos se acercan cada vez más a 1927.</p></details>
<details><summary>AM / PM con amigos</summary><p>Creá una sala, elegí cuántas preguntas y mandá el link. Todos ven el mismo hecho y votan en secreto. Acertar vale 10 puntos y el acierto más rápido suma 5 más. Si hay empate, gana quien se acerque más al año de un último hecho.</p></details>
<details><summary>Falsus Frater, El impostor</summary><p>De 3 a 12 personas. Todos reciben la misma palabra, menos el impostor, que solo sabe la categoría. Se dan dos vueltas de pistas de una o dos palabras, se discute y se vota en secreto. Votar bien vale 10 puntos. Si el impostor zafa o hay empate, suma 20; si lo descubren y adivina la palabra, 10. Pueden jugar a distancia o en la misma mesa.</p></details>
<details><summary>Verbum Diei, La palabra del día</summary><p>Una palabra argentina de cinco letras por día, la misma para todos, que cambia a la medianoche. Tenés seis intentos. Verde: la letra está en su lugar. Dorado: está, pero en otro lado. Gris: no está. Las tildes no importan y la Ñ cuenta como otra letra. En Practicar podés jugar las que quieras sin tocar tu racha.</p></details>
<h3>Comentarios y sugerencias</h3><div class="buzon"></div></div>`;
document.body.append(menu);const Q=s=>menu.querySelector(s);
menu.querySelectorAll('[data-k]').forEach(c=>c.onchange=()=>{const k=c.dataset.k;A[k]=c.checked;guardar();aplicar();despertar();volumenes();if(k==='musica')c.checked?tocar():callar();if(k==='sonidos'&&c.checked)suena('burbuja')});
Q('#ajuste-volumen').oninput=e=>{A.volumen=+e.target.value;volumenes()};Q('#ajuste-volumen').onchange=()=>{guardar();suena('burbuja')};
Q('.cerrar').onclick=()=>menu.close();menu.onclick=e=>{if(e.target===menu)menu.close()};
menu.onclose=()=>{if(location.hash==='#comentarios')history.replaceState(null,'','#libro')};
const abrir=buzon=>{if(menu.open)return;op.pausar?.();menu.querySelectorAll('[data-k]').forEach(c=>c.checked=A[c.dataset.k]);Q('#ajuste-volumen').value=A.volumen;menu.showModal();if(buzon===true)Q('.buzon').scrollIntoView();else menu.scrollTop=0};
const buzon=()=>{const b=Q('.buzon');if(!op.comentar){b.innerHTML=`<p>Se escriben desde la página pública.</p><p style="margin-top:10px"><a class="boton" target="_blank" rel="noopener" href="${op.url}#comentarios">Dejar un comentario</a></p>`;return}
b.innerHTML=`<p>¿Qué le cambiarías? ¿Qué juego sumarías? Le llega solo a quien hizo la página.</p><form><textarea id="buzon-texto" maxlength="500" aria-label="Tu comentario" placeholder="Escribí tu comentario"></textarea><input class="firma" id="buzon-firma" maxlength="20" autocomplete="off" aria-label="Tu nombre, si querés" placeholder="Tu nombre, si querés"><button class="boton">Enviar</button><p class="respuesta" role="status"></p></form>`;
const f=Q('form'),t=Q('textarea'),r=Q('.respuesta'),e=f.querySelector('button');f.onsubmit=async ev=>{ev.preventDefault();const x=t.value.trim();if(x.length<3){r.textContent='Escribí algo primero.';t.focus();return}
e.disabled=true;r.textContent='Enviando…';try{await Promise.race([op.comentar(x,Q('.firma').value.trim()),new Promise((_,no)=>setTimeout(()=>no(new Error('tardó demasiado')),12000))]);t.value='';r.textContent='¡Gracias! Ya llegó.';suena('burbuja')}catch(z){console.warn(z);r.textContent=`No se pudo enviar. Tu texto sigue acá, probá en un rato. (${String(z?.code||z?.message||z).slice(0,80)})`}e.disabled=false}};
// Botón para mandar un resultado por WhatsApp
const seguro=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),compartir=t=>`<a class="sec compartir" target="_blank" rel="noopener" href="${seguro('https://wa.me/?text='+encodeURIComponent(t+'\n¿Te animás? '+op.url))}">Compartir</a>`;
window.AMBIENTE={suena,contar,compartir,iniciar:o=>{op={...op,...o};buzon();buscador();mirar()},audio:()=>({estado:ctx?.state,suena:!!pista,musica:gM?.gain.value,efectos:Object.keys(fx).length,pista:pista?.buffer?.duration})};
}
