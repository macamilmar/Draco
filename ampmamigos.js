// AM / PM con amigos. Usa las mismas salas y reglas de Firebase que Tuttos Fructis: el voto de cada uno queda tapado hasta que se cierra la pregunta.
// Los hechos viajan en el estado de la sala, así dos versiones distintas del juego ven siempre lo mismo.
window.crearAmpmAmigos=({ID,NOMBRE,URL,FRASES,CONFIG})=>{
const {anio,lado,remate,elegir}=REGLAS_AMPM,red=window.RED_PRUEBA||redFirebase(CONFIG),TIEMPO=10000,PREVIA=2500,GRACIA=1500,DESEMPATE=20000,MIN=10,PASO=5,MAX=100,LETRAS_COD='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),plural=(n,a,b)=>`${n} ${n===1?a:b}`,azar=l=>l[Math.random()*l.length|0],lista=x=>Array.isArray(x)?x:x?Object.values(x):[];
const juntar=l=>l.length<2?l.join(''):l.slice(0,-1).join(', ')+' y '+l.at(-1);
const caja=()=>/[?&]otra\b/.test(location.search)?sessionStorage:localStorage,memoria=(k,v)=>{try{if(v===undefined)return caja().getItem(k)||'';v?caja().setItem(k,v):caja().removeItem(k)}catch{return''}};
const R=document.createElement('div');R.hidden=true;R.className='pantalla tuttos amigos ampm grupal';
R.innerHTML=`<style>
.grupal .cuerpo{text-align:left;max-width:none}.grupal .juega{max-width:640px;margin:auto;text-align:center}.grupal .juega .par{justify-content:center}
.grupal .estado{gap:12px}.grupal .avance{font-size:18px}
.grupal .lado:disabled{cursor:default}.grupal .lados.votado .lado{opacity:.35}.grupal .lados.votado .lado.mio{opacity:1;outline:5px solid var(--oro);transform:translateY(5px);box-shadow:none}
.grupal .faltan{margin-top:16px;min-height:52px;line-height:1.35}
.grupal .votos{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:18px;text-align:left}
.grupal .votos section{padding:10px 12px;background:#fdf5df;border:2px solid var(--tinta);border-radius:4px;border-top-width:9px}.grupal .votos .am{border-top-color:var(--berm)}.grupal .votos .pm{border-top-color:var(--verde)}
.grupal .votos h3{margin:0;font-size:25px}.grupal .votos ul{list-style:none;margin:4px 0 0;padding:0;line-height:1.3}.grupal .votos li{padding:4px 0;font-weight:700;overflow-wrap:anywhere}.grupal .votos small{display:block;font-weight:400;font-size:15px}
.grupal .votos .nadie{grid-column:1/-1;font-size:17px}.grupal .votos .vacio{font-weight:400}
.grupal .adivina{display:flex;gap:10px;justify-content:center;margin-top:16px}.grupal .adivina .campo{flex:0 1 150px;font-size:28px;text-align:center}
.grupal .cuadro li{display:block}.grupal .cuadro li b{font:400 24px "Pirata One",serif;margin-right:8px;color:var(--berm)}.grupal .cuadro li small{display:block;font-size:16px}
</style>
<div class="barra"><div class="w"><div class="fila"><h1>${NOMBRE}</h1><a class="volver" href="#libro">Volver al libro</a></div>
<div class="fila estado enjuego" hidden><span class="avance"></span><div class="reloj"><span class="segundos"></span></div></div></div></div>
<button type="button" class="globo" hidden>Chat<b></b></button>
<section class="charla" aria-label="Chat de la sala" hidden><header><h2>Chat de la sala</h2><button type="button" class="cerrarchat" aria-label="Cerrar el chat">×</button></header><ol class="dichos" aria-live="polite"></ol><form class="decir"><input class="campo" id="mesa-chat" maxlength="200" autocomplete="off" enterkeyhint="send" aria-label="Escribí un mensaje" placeholder="Escribí un mensaje"><button class="boton">Enviar</button></form></section>
<main class="w"><div class="cuerpo"></div><p class="fallo" role="alert"></p><div class="mando"><div class="dragon"></div><h2 class="frase"></h2></div></main><div class="vina"></div>`;
document.body.append(R);const $=c=>R.querySelector('.'+c);
$('dragon').append(document.querySelector('.tapa .mini').cloneNode(true));const dragon=$('dragon').firstChild;
$('reloj').insertAdjacentHTML('afterbegin',document.querySelector('.ampm:not(.amigos) .reloj svg').outerHTML.replaceAll('-am-pm','-'+ID));

// ---------- estado ----------
// Fases: espera | juego | respuesta | desempate | fin
let yo='',cod='',pedido='',E=null,J={},Ch={},resp={},visto=0,ultimoDicho=0,soltar=[],pidiendo={},conectado=true,ocupado=false,entrado=false,borrador='',codigo='',pintada='',mio=null,dicho='',ultimo=9;
const base=()=>'salas/'+cod+'/',K=(e=E)=>e.fase==='desempate'?`p${e.p}d`:`p${e.p}r${e.r}`,jug=()=>Object.entries(J).map(([u,x])=>({u,...x})).sort((a,b)=>a.t-b.t||(a.u<b.u?-1:1)),vivos=()=>jug().filter(x=>x.c);
const ahora=()=>red.ahora(),fallo=t=>$('fallo').textContent=t||'',nom=u=>(J[u]?.n||'Alguien')+(u===yo?' (vos)':'');
const cambiar=fn=>red.cambiar(base()+'estado',e=>{if(!e)return e;const c=JSON.parse(JSON.stringify(e));return fn(c)===false?undefined:c}).catch(()=>fallo('No se pudo guardar. Fijate si tenés internet.'));
const hecho=k=>lista(E.qs)[k.endsWith('d')?E.n:+k.split('r')[1]-1],corre=()=>E.fase==='juego'||E.fase==='desempate';

// ---------- puntos ----------
const jugadas=()=>Object.keys(E.vistas||{}).filter(k=>k.startsWith(`p${E.p}r`)).sort((a,b)=>+a.split('r')[1]-+b.split('r')[1]);
// 10 por acertar y 5 más para el acierto más rápido
const puntosDe=k=>{const bien=lado(hecho(k)),r={};for(const u in resp[k]||{}){const[l,ms]=lista(resp[k][u]);r[u]={l,ms:+ms,ok:l===bien,p:l===bien?10:0}}
const m=Math.min(...Object.values(r).filter(x=>x.ok).map(x=>x.ms));for(const u in r)if(r[u].ok&&r[u].ms===m){r[u].p=15;r[u].primero=true}return r};
const tabla=()=>{const t={};for(const k of jugadas()){const p=puntosDe(k);for(const u in p){(t[u]??={pts:0,ok:0}).pts+=p[u].p;if(p[u].ok)t[u].ok++}}return jug().filter(x=>x.c||t[x.u]).map(x=>({...x,pts:t[x.u]?.pts||0,ok:t[x.u]?.ok||0})).sort((a,b)=>b.pts-a.pts)};
// Si hubo desempate, quien lo ganó va arriba
const ordenFinal=()=>{const g=ganadores();return tabla().sort((a,b)=>b.pts-a.pts||g.includes(b.u)-g.includes(a.u))};
const punteros=()=>{const t=tabla();return t[0]?.pts?t.filter(x=>x.pts===t[0].pts).map(x=>x.u):[]};
// Desempate: gana quien se acerque más al año; si la distancia es igual, quien contestó antes
const intentos=()=>{const k=`p${E.p}d`;return lista(E.empate).map(u=>{const x=lista(resp[k]?.[u]);return x[0]?{u,a:+x[0],ms:+x[1],d:Math.abs(+x[0]-anio(hecho(k)))}:{u}}).sort((a,b)=>(a.d??1e9)-(b.d??1e9)||a.ms-b.ms)};
const hubo=()=>!!E.vistas?.[`p${E.p}d`],ganadores=()=>{if(!hubo())return punteros();const i=intentos();return i[0]?.a?i.filter(x=>x.d===i[0].d&&x.ms===i[0].ms).map(x=>x.u):lista(E.empate)};
const cargado=()=>Object.keys(E.vistas||{}).filter(deEsta).every(k=>k in resp),deEsta=k=>k.startsWith(`p${E.p}r`)||k===`p${E.p}d`;
const campeones=()=>{const c={};for(const p of Object.values(E.ganadas||{}))for(const u of lista(p))c[u]=(c[u]||0)+1;return Object.entries(c).filter(([u])=>J[u]).map(([u,n])=>({u,n})).sort((a,b)=>b.n-a.n)};
const podio=()=>{const c=campeones();return c.length?`<h3>Campeones de la sala</h3><ol class="tabla podio">${c.map(x=>`<li><span>${esc(nom(x.u))}</span><small>${x.n===1?'partida ganada':'partidas ganadas'}</small><b>${x.n}</b></li>`).join('')}</ol>`:''};

// ---------- pasos de la partida ----------
// Los da el primero que entró; si se quedó sin señal, lo reemplaza el siguiente unos segundos después
const deben=()=>vivos().filter(x=>E.fase!=='desempate'||lista(E.empate).includes(x.u)),faltan=()=>deben().filter(x=>x.voto!==K());
const enCurso=new Set(),paso=(id,fn)=>{if(enCurso.has(id))return;enCurso.add(id);fn().finally(()=>setTimeout(()=>enCurso.delete(id),1500))};
const conducir=()=>{if(!E||!J[yo])return;const p=vivos().findIndex(x=>x.u===yo),k=K();if(p<0)return;
if(corre()&&ahora()>E.empieza&&(!p&&deben().length&&!faltan().length||ahora()-p*4000>E.hasta+GRACIA))paso('cierre'+k,()=>cambiar(e=>{if(K(e)!==k||e.fase!=='juego'&&e.fase!=='desempate')return false;(e.vistas??={})[k]=true;e.fase=e.fase==='juego'?'respuesta':'fin'}));
if(E.fase==='fin'&&!p&&!E.ganadas?.['p'+E.p]&&cargado()){const g=ganadores(),q=E.p;if(g.length)paso('gana'+q,()=>cambiar(e=>{if(e.p!==q||e.ganadas?.['p'+q])return false;(e.ganadas??={})['p'+q]=g}))}};
const arrancar=()=>cambiar(e=>{if(e.fase!=='espera')return false;const ya=lista(e.ya),l=[];
// La dificultad crece igual en una partida de 10 que en una de 50
for(let i=0;i<=e.n;i++)l.push(elegir(i<e.n?Math.round(i/(e.n-1)*27):8,l,ya));
e.qs=l.map(i=>HECHOS[i]);e.ya=[...ya,...l].slice(-300);e.fase='juego';e.r=1;e.desde=ahora();e.empieza=ahora()+PREVIA+1000;e.hasta=e.empieza+TIEMPO});
const siguiente=()=>{if(!cargado())return;const k=K(),g=punteros(),v=vivos().map(x=>x.u);cambiar(e=>{if(e.fase!=='respuesta'||K(e)!==k)return false;e.desde=ahora();if(e.r<e.n){e.r++;e.fase='juego';e.empieza=ahora()+PREVIA;e.hasta=e.empieza+TIEMPO}
else if(g.length>1&&g.filter(u=>v.includes(u)).length>1){e.fase='desempate';e.empate=g;e.empieza=ahora()+PREVIA+1500;e.hasta=e.empieza+DESEMPATE}else e.fase='fin'})};
const otraPartida=()=>{if(!cargado())return;const g=ganadores();cambiar(e=>{if(e.fase!=='fin')return false;if(g.length&&!e.ganadas?.['p'+e.p])(e.ganadas??={})['p'+e.p]=g;e.fase='espera';e.p++;e.r=0;e.qs=null;e.empate=null})};
const yaVote=()=>mio?.k===cod+K()||J[yo]?.voto===K();
const mandar=async v=>{if(!E||!['pregunta','desempate'].includes(sub())||yaVote())return;const k=K(),c=cod,ms=Math.max(0,Math.round(ahora()-E.empieza));mio={k:c+k,v};memoria('draco:mesa-voto',JSON.stringify(mio));vista();
try{await red.poner(base()+`resp/${k}/${yo}`,[v,String(ms)]);await red.poner(`salas/${c}/jugadores/${yo}/voto`,k)}catch{if(E&&corre()&&K()===k){mio=null;memoria('draco:mesa-voto','');vista();fallo('No se guardó tu respuesta, probá de nuevo.')}}};

// ---------- entrar y salir ----------
const soltarTodo=()=>{soltar.forEach(f=>f());soltar=[];pidiendo={}},hash=h=>{if(location.hash!==h)history.replaceState(null,'',h)};
const entrarSala=async(c,n,nueva)=>{if(ocupado)return;ocupado=true;fallo('');memoria('draco:apodo',n);vista(true);
try{yo=await red.entrar();cod=c;const e=await red.leer(base()+'estado');
if(nueva){if(e){ocupado=false;return crear(n)}await red.poner(base()+'estado',{juego:'am-pm',fase:'espera',creada:red.TS,p:1,r:0,n:MIN})}
else if(!e){cod='';ocupado=false;if(memoria('draco:mesa-grupo')===c)memoria('draco:mesa-grupo','');fallo(`No encontré la sala ${c}. Fijate si está bien el código.`);return vista()}
else if(e.juego!=='am-pm'){cod='';ocupado=false;vista();location.hash=rutaSala(e.juego)+c;return}
const antes=(await red.leer(base()+'jugadores'))?.[yo];await red.poner(base()+'jugadores/'+yo,{n,t:antes?.t||red.TS,c:true,voto:antes?.voto||null});
memoria('draco:mesa',c);pedido='';entrado=true;if(!R.hidden)hash('#mirtha-'+c);
soltarTodo();E=null;J={};Ch={};resp={};visto=+memoria('draco:chat-'+c)||0;try{mio=JSON.parse(memoria('draco:mesa-voto'))}catch{mio=null}
const oir=(p,fn)=>soltar.push(red.escuchar(base()+p,v=>{fn(v);vista()},()=>fallo('Se cortó la conexión con la sala.')));
await new Promise(ok=>{let f=2;const una=()=>--f||ok();let a=1,b=1;oir('jugadores',v=>{J=v||{};if(a){a=0;una()}});oir('estado',v=>{if(!v&&E){soltarTodo();E=null;cod='';entrado=false;memoria('draco:mesa','');fallo('La sala se cerró.');return}E=v;revelar();if(b){b=0;una()}})});
soltar.push(red.escuchar(base()+'chat',v=>{Ch=v||{};pintarChat()},()=>{}));
let primera=true;soltar.push(red.conexion(async x=>{conectado=x;if(x){const p=base()+'jugadores/'+yo+'/c';await red.alCaer(p,false);if(!primera)await red.poner(p,true).catch(()=>{})}primera=false;vista()}));
// Si el grupo vuelve después de un rato largo a una partida que quedó por la mitad, arranca una nueva
const vieja=e=>['juego','respuesta','desempate'].includes(e.fase)&&ahora()-(e.desde||0)>3600000;
if(vieja(E)&&vivos().every(x=>x.u===yo))cambiar(e=>{if(!vieja(e))return false;e.fase='espera';e.p++;e.r=0;e.qs=null;e.empate=null});
}catch(e){console.warn(e);cod='';fallo(`No me pude conectar. Fijate si tenés internet y probá de nuevo. (${String(e?.code||e?.message||e).slice(0,140)})`)}ocupado=false;vista()};
const crear=n=>entrarSala(Array.from(crypto.getRandomValues(new Uint8Array(6)),x=>LETRAS_COD[x%LETRAS_COD.length]).join(''),n,true);
const salir=async()=>{const p=base()+'jugadores/'+yo+'/c',solo=vivos().length<=1&&!E.ganadas,b='salas/'+cod;soltarTodo();E=null;cod='';entrado=false;memoria('draco:mesa','');hash('#'+ID);vista();
try{await red.olvidarCaida(p);await(solo?red.poner(b,null):red.poner(p,false))}catch{}};
// Los votos ajenos se piden recién cuando la pregunta está cerrada; antes, la base no los da
const revelar=()=>{if(!E)return;for(const k of Object.keys(E.vistas||{}).filter(deEsta))if(!pidiendo[k]){pidiendo[k]=1;soltar.push(red.escuchar(base()+'resp/'+k,v=>{resp[k]=v||{};vista()},()=>{delete pidiendo[k]}))}};

// ---------- chat ----------
const CON_CHAT=['espera','respuesta','fin'],dichos=()=>Object.values(Ch).filter(x=>x&&typeof x.t==='string').sort((a,b)=>a.f-b.f).slice(-80);
const pintarChat=()=>{const l=dichos(),s=sub(),va=!!E&&CON_CHAT.includes(s);if(!va)$('charla').hidden=true;
if(!$('charla').hidden){visto=l.at(-1)?.f||visto;memoria('draco:chat-'+cod,String(visto));const d=$('dichos'),abajo=d.scrollHeight-d.scrollTop-d.clientHeight<60;
d.innerHTML=l.length?l.map((x,i)=>`<li class="${x.u===yo?'propio-dicho':''}">${x.u!==yo&&l[i-1]?.u!==x.u?`<small>${esc(J[x.u]?.n||'Alguien')}</small>`:''}${esc(x.t)}</li>`).join(''):'<li class="nadie">Todavía nadie dijo nada.</li>';if(abajo||l.at(-1)?.u===yo)d.scrollTop=d.scrollHeight}
const n=l.filter(x=>x.f>visto&&x.u!==yo).length;$('globo').hidden=!va||!$('charla').hidden;$('globo').classList.toggle('alto',s==='espera');$('globo').querySelector('b').textContent=n?(n>9?'9+':n):''};
const acomodar=()=>{const v=window.visualViewport;if(!v)return;$('charla').style.setProperty('--arriba',v.offsetTop+'px');$('charla').style.setProperty('--alto',v.height+'px');const d=$('dichos');d.scrollTop=d.scrollHeight};
visualViewport?.addEventListener('resize',acomodar);visualViewport?.addEventListener('scroll',acomodar);
$('globo').onclick=()=>{$('charla').hidden=false;acomodar();pintarChat();$('dichos').scrollTop=1e6};$('cerrarchat').onclick=()=>{$('charla').hidden=true;pintarChat()};
$('decir').onsubmit=async e=>{e.preventDefault();const i=document.getElementById('mesa-chat'),t=i.value.trim();if(!t||!E||Date.now()-ultimoDicho<600)return;ultimoDicho=Date.now();i.value='';
try{await red.poner(base()+'chat/'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),{u:yo,t,f:red.TS})}catch{if(!i.value)i.value=t;i.placeholder='No se envió, probá de nuevo'}};

// ---------- pantallas ----------
const LINK=()=>URL+'#mirtha-'+cod,NACIO='<p class="nacio">Mirtha Legrand nació el <b>23 de febrero de 1927</b> en Villa Cañás, Santa Fe.</p>';
const puerta=()=>{const a=memoria('draco:apodo'),g=memoria('draco:mesa-grupo');return ocupado?'<div class="centro"><h2>Conectando…</h2></div>':`<h2>${pedido?'Te invitaron a la mesa':'AM / PM con amigos'}</h2><p>${pedido?`Es la sala <b>${pedido}</b>. Poné tu apodo y entrás, no hace falta cuenta.`:'Creá una sala y mandá el link. Todos ven el mismo hecho y votan en secreto si fue antes o después de Mirtha.'}</p>
<form class="entrada"><label for="mesa-apodo">Tu apodo</label><input class="campo apodo" id="mesa-apodo" maxlength="20" autocomplete="off" value="${esc(borrador||a)}"><button class="boton">${pedido?'Entrar':'Crear la sala'}</button></form>${pedido?'':`${g?`<div class="entrada"><b>Tu última sala</b><button type="button" class="sec volveralgrupo" style="justify-self:start">Volver a ${esc(g)}</button></div>`:''}<form class="entrada concodigo"><label for="mesa-codigo">¿Tenés un código?</label><input class="campo cualcodigo" id="mesa-codigo" maxlength="6" autocomplete="off" autocapitalize="characters" spellcheck="false" value="${esc(codigo)}"><button class="sec" style="justify-self:start">Entrar con código</button></form>`}`};
const gente=()=>`<ul class="gente">${vivos().map(x=>`<li>${esc(nom(x.u))}</li>`).join('')}</ul>`;
const espera=()=>{const v=vivos().length;return`<h2>Sala de espera</h2><p>Código de la sala:</p><p class="codigo">${cod}</p><div class="par" style="margin-top:0"><a class="boton" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(`¡Vení a jugar a AM / PM: antes de Mirtha, post Mirtha! Entrá acá: ${LINK()}`)}">Invitar por WhatsApp</a><button type="button" class="sec" data-a="copiar">Copiar el link</button></div>
<h3>En la mesa</h3>${gente()}<h3>La partida</h3><div class="ajuste"><span>Cantidad de preguntas<small style="display:block;font-weight:400">La puede cambiar cualquiera.</small></span><span class="paso"><button type="button" data-a="menos" aria-label="Menos preguntas" ${E.n<=MIN?'disabled':''}>−</button><b class="cuantas">${E.n}</b><button type="button" data-a="mas" aria-label="Más preguntas" ${E.n>=MAX?'disabled':''}>+</button></span></div>
<p class="nota">Tienen 10 segundos por pregunta. Acertar vale 10 puntos y el acierto más rápido suma 5 más. Si hay empate, gana quien se acerque más al año de un último hecho.</p>${podio()}
<div class="salida"><p>${v<2?'Falta que entre alguien más.':`Son ${v}. ¿Están todos?`}</p><div class="par" style="margin:0"><button type="button" class="${v<2?'sec':'boton'}" data-a="arrancar" ${v<2?'disabled style="opacity:.5"':''}>Empezar</button><button type="button" class="sec" data-a="salir">Salir de la sala</button></div></div>`};
const previa=()=>{const d=E.fase==='desempate',e=lista(E.empate);return`<div class="juega">${d?`<h2>¡Hay empate!</h2><p>Definen ${esc(juntar(e.map(nom)))}. Sale un último hecho: gana quien se acerque más al año.</p>`:`${E.r===1?MESA_AMPM:''}<h2>Pregunta ${E.r} de ${E.n}</h2>${E.r===E.n?'<p>¡La última!</p>':''}${NACIO}`}<p class="cuentaatras" role="status" style="margin-top:12px;font-weight:700"></p></div>`};
const pregunta=()=>`<div class="juega">${NACIO}<div class="hecho"><p>${esc(hecho(K())[1])}…</p></div><div class="lados"><button type="button" class="lado am" data-a="votar" data-l="AM">AM<small>antes de Mirtha</small></button><button type="button" class="lado pm" data-a="votar" data-l="PM">PM<small>post Mirtha</small></button></div><p class="faltan" role="status"></p></div>`;
const desempate=()=>`<div class="juega"><h2>¿En qué año fue?</h2><div class="hecho"><p>${esc(hecho(K())[1])}</p></div>${lista(E.empate).includes(yo)?'<form class="adivina"><input class="campo elanio" id="mesa-anio" inputmode="numeric" pattern="[0-9]*" maxlength="4" autocomplete="off" aria-label="Año" placeholder="19…"><button class="boton">Mandar</button></form>':''}<p class="faltan" role="status"></p></div>`;
const juntando=()=>`<div class="juega"><h2>¡Tiempo!</h2><p>${E.fase==='desempate'?'A ver quién estuvo más cerca…':'A ver qué votó cada uno…'}</p></div>`;
const caja_=(h)=>`<div class="hecho"><div><p>${esc(h[1])}</p><p class="anio">${anio(h)}</p><p class="remate"><b>${lado(h)==='AM'?'Antes de Mirtha':'Post Mirtha'}.</b> ${remate(h)}</p></div></div>`;
const posiciones=(t=tabla())=>`<ol class="tabla">${t.map(x=>`<li><span>${esc(nom(x.u))}</span><b>${x.pts}</b></li>`).join('')}</ol>`;
const respuesta=()=>{const k=K(),h=hecho(k),p=puntosDe(k),m=p[yo],b=lado(h),seg=x=>(x.ms/1000).toFixed(1).replace('.',',')+' s',no=vivos().filter(x=>!p[x.u]).map(x=>nom(x.u));
const col=l=>{const q=Object.entries(p).filter(([,x])=>x.l===l).sort((a,c)=>a[1].ms-c[1].ms);return`<section class="${l.toLowerCase()}"><h3>${l}</h3><ul>${q.length?q.map(([u,x])=>`<li>${esc(nom(u))}<small>${x.ok?`${x.primero?'+10 y +5 por rapidez':'+10'} · `:''}${seg(x)}</small></li>`).join(''):'<li class="vacio">Nadie</li>'}</ul></section>`};
return`<div class="juega"><p class="veredicto ${m?.ok?'si':'no'}" role="status">${k in resp?m?m.ok?m.primero?'¡Bien y rapidísimo!':dicho:'Uy, era '+b+'.':'No llegaste a votar.':'…'}</p>${caja_(h)}<div class="par"><button type="button" class="boton" data-a="siguiente">${E.r<E.n?'Siguiente':'Ver el final'}</button></div><div class="votos">${col('AM')}${col('PM')}${no.length?`<p class="nadie">No ${no.length>1?'llegaron':'llegó'} a votar: ${esc(juntar(no))}.</p>`:''}</div></div>
<h3>Cómo van</h3><p>Pregunta ${E.r} de ${E.n}.</p>${posiciones()}<div class="par"><button type="button" class="sec" data-a="salir">Salir de la sala</button></div>`};
const final=()=>{if(!cargado())return'<div class="juega"><h2>Contando los puntos…</h2></div>';const g=ganadores(),h=hubo()&&hecho(`p${E.p}d`);
return`<div class="juega">${MESA_AMPM}<h2>${!g.length?'Nadie sumó nada':g.length>1?`¡Empate entre ${esc(juntar(g.map(nom)))}!`:g[0]===yo?'¡Ganaste!':`Ganó ${esc(J[g[0]]?.n||'alguien')}`}</h2></div>
${h?`<section class="cuadro"><h3>El desempate</h3><p>${esc(h[1])}: <b>${anio(h)}</b>.</p><ul>${intentos().map(x=>`<li>${esc(nom(x.u))}: ${x.a?`dijo ${x.a}${x.d?`, le erró por ${plural(x.d,'año','años')}`:', ¡justo!'}`:'no contestó'}</li>`).join('')}</ul></section>`:''}
${posiciones(ordenFinal())}${podio()}<div class="par"><button type="button" class="boton" data-a="otra">Jugar otra</button>${window.AMBIENTE?.compartir(`🐉 AM / PM: antes de Mirtha, post Mirtha\n${ordenFinal().map((x,i)=>`${i+1}. ${x.n}: ${x.pts}`).join('\n')}${h&&g.length===1?`\nEn el desempate ganó ${J[g[0]]?.n}`:''}`)||''}<button type="button" class="sec" data-a="salir">Salir de la sala</button></div>
<details class="cuadro"><summary>Todos los hechos</summary><ul>${jugadas().map(k=>{const p=puntosDe(k),q=Object.keys(p).filter(u=>p[u].ok).map(nom);return`<li><b>${anio(hecho(k))}</b>${esc(hecho(k)[1])}<small>${q.length?`${q.length>1?'Acertaron':'Acertó'} ${esc(juntar(q))}`:'No acertó nadie'}</small></li>`}).join('')}</ul></details>`};

const sub=()=>!E?'puerta':!corre()?E.fase:ahora()<E.empieza?'previa':ahora()>=E.hasta?'juntando':E.fase==='juego'?'pregunta':'desempate';
// Mientras corre el reloj solo cambia lo mínimo: si se redibujaran los botones, se podría perder el toque
const marcar=()=>{const v=yaVote(),d=E.fase==='desempate',f=faltan().filter(x=>x.u!==yo).map(x=>J[x.u].n),t=$('faltan');if(!t)return;$('lados')?.classList.toggle('votado',v);R.querySelectorAll('.lado').forEach(b=>{b.disabled=v;b.classList.toggle('mio',v&&mio?.k===cod+K()&&mio.v===b.dataset.l)});
const a=$('adivina');if(a&&v)a.hidden=true;const e=f.length?`${f.length>1?'Faltan':'Falta'} ${juntar(f)}.`:'';
t.textContent=d&&!lista(E.empate).includes(yo)?`Definen ${juntar(lista(E.empate).map(nom))}.`:v?(d&&mio?.v?`Dijiste ${mio.v}. `:'¡Votaste! ')+e:!d&&f.length<deben().length-1?`Ya ${deben().length-1-f.length===1?'votó una persona':`votaron ${deben().length-1-f.length}`}.`:''};
const vista=()=>{const s=sub(),id=s+(E?E.p+K():''),nueva=id!==pintada;R.querySelector('.enjuego').hidden=s!=='pregunta'&&s!=='desempate';
if(nueva&&s==='respuesta')dicho=azar(['¡Esa!','¡Qué memoria!','¡Te ganaste el postre!','¡A la mesa!','¡Brindis!','¡Bien ahí!']);
if(nueva||!['pregunta','desempate','previa','juntando'].includes(s)){const f=document.activeElement,fid=R.contains(f)&&f.id,cur=fid&&f.selectionStart,ab=[...R.querySelectorAll('details')].map(d=>d.open);
$('cuerpo').innerHTML=({puerta,espera,previa,pregunta,desempate,juntando,respuesta,fin:final})[s]();
if(!nueva){R.querySelectorAll('details').forEach((d,i)=>d.open=!!ab[i]);const g=fid&&document.getElementById(fid);if(g){g.focus({preventScroll:true});try{g.setSelectionRange(cur,cur)}catch{}}}
$('cuerpo').querySelectorAll('form').forEach(f=>f.onsubmit=enviarForm);const vg=$('volveralgrupo');if(vg)vg.onclick=()=>{const n=apodo();if(n)entrarSala(memoria('draco:mesa-grupo'),n)};const n=$('apodo');if(n)n.oninput=()=>borrador=n.value;const c=$('cualcodigo');if(c)c.oninput=()=>codigo=c.value}
if(nueva){pintada=id;ultimo=9;if(s==='pregunta'||s==='desempate')$('avance').textContent=s==='desempate'?'Desempate':`Pregunta ${E.r} de ${E.n}`;
if(!R.hidden){scrollTo(0,0);const S=window.AMBIENTE;if(s==='desempate')$('elanio')?.focus({preventScroll:true});if(s==='previa'&&(E.r===1||E.fase==='desempate'))S?.suena('campana');if(s==='fin'){memoria('draco:mesa-grupo',cod);S?.suena('dragon')}}if(s!=='puerta'&&s!=='espera')fallo('')}
if(s==='respuesta'&&K()in resp&&oido!==cod+K()){oido=cod+K();if(!R.hidden&&!puntosDe(K())[yo]?.ok)window.AMBIENTE?.suena('sello')}
if(s==='pregunta'||s==='desempate')marcar();
const m=E?jugadas().length*10:0,pts=m?tabla().find(x=>x.u===yo)?.pts||0:0,d=m?[.1,.3,.5,.7,.9].filter(x=>pts/m>=x).length:0;dragon.dataset.d=d;$('frase').textContent=FRASES[d];
pintarChat();if(E&&!conectado)fallo('Sin señal. Se reconecta solo.');else if($('fallo').textContent.startsWith('Sin señal'))fallo('');latir()};
let oido='';
const latir=()=>{if(!E||!corre())return;const c=$('cuentaatras');if(c)c.textContent=`Empieza en ${Math.max(1,Math.ceil((E.empieza-ahora())/1000))}…`;
const T=E.hasta-E.empieza,r=Math.max(0,Math.min(T,E.hasta-ahora())),q=r/T,s=Math.ceil(r/1000);$('segundos').textContent=s;$('reloj').classList.toggle('poco',s<=3);$('ar1').setAttribute('y',8+15*(1-q));$('ar1').setAttribute('height',15*q);$('ab1').setAttribute('y',41-16*(1-q));$('ab1').setAttribute('height',16*(1-q));
if(r<T&&s<ultimo){ultimo=s;if(s<=3&&s>0&&!R.hidden&&!yaVote())window.AMBIENTE?.suena('tic')}};
setInterval(()=>{if(!E)return;if(sub()+E.p+K()!==pintada)vista();else latir();conducir()},100);

// ---------- botones ----------
const apodo=()=>{const n=$('apodo').value.trim().replace(/\s+/g,' ').slice(0,20);if(!n){fallo('Primero poné tu apodo.');$('apodo').focus()}return n};
const enviarForm=e=>{e.preventDefault();const f=e.target;if(f.classList.contains('adivina')){const a=$('elanio').value.trim();if(/^\d{4}$/.test(a))mandar(a);else fallo('Escribí un año de cuatro números.');return}
const n=apodo();if(!n)return;if(f.classList.contains('concodigo')){const c=$('cualcodigo').value.trim().toUpperCase();if(!/^[A-Z2-9]{6}$/.test(c)){fallo('El código tiene 6 letras o números.');return}borrador='';entrarSala(c,n)}else{borrador='';pedido?entrarSala(pedido,n):crear(n)}};
const copiar=async b=>{let ok=false;try{await navigator.clipboard.writeText(LINK());ok=true}catch{const t=document.createElement('textarea');t.value=LINK();document.body.append(t);t.select();try{ok=document.execCommand('copy')}catch{}t.remove()}b.textContent=ok?'¡Copiado!':LINK()};
const cuantas=d=>cambiar(e=>{const n=e.n+d*PASO;if(e.fase!=='espera'||n<MIN||n>MAX)return false;e.n=n});
R.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled||!E)return;({copiar:()=>copiar(b),salir,arrancar,siguiente,otra:otraPartida,menos:()=>cuantas(-1),mas:()=>cuantas(1),votar:()=>mandar(b.dataset.l)})[b.dataset.a]?.()});

// Llega desde el link (#mirtha-CODIGO) o desde el botón "Jugar con amigos"
const mostrar=c=>{R.hidden=false;if(entrado&&(!c||c===cod)){hash('#mirtha-'+cod);vista();return}
if(c&&c!==cod){if(entrado)salir();pedido=c;hash('#mirtha-'+c);const a=memoria('draco:apodo');if(a&&memoria('draco:mesa')===c){entrarSala(c,a);return}}else pedido='';vista()};
return{R,mostrar,ocultar:()=>{R.hidden=true;$('charla').hidden=true},cargar(){vista()},estado:()=>null};
};
