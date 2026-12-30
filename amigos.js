// Tuttos Fructis con amigos. Todos ven el mismo "estado" en Firebase; las respuestas de cada uno quedan tapadas hasta que se cierra la letra.
// Las reglas de la base están en firebase-reglas.json (raíz del repositorio).
{
const {norm,sinArticulo,valeLetra,puntuar}=REGLAS_TUTTOS;

// Con ?otra en la dirección, esta pestaña entra como otra persona: sirve para probar una sala en un solo navegador
const OTRA=/[?&]otra\b/.test(location.search),caja=()=>OTRA?sessionStorage:localStorage;

// ---------- conexión ----------
const redFirebase=config=>{let db,ref,desfase=0;const cargar=s=>new Promise((ok,no)=>{const e=document.createElement('script');e.src='firebase/'+s;e.onload=ok;e.onerror=()=>{e.remove();no(new Error('sin biblioteca'))};document.head.append(e)});
return{TS:null,async entrar(){for(const s of['app','auth','database'])if(s==='app'?!window.firebase:!firebase[s])await cargar(`firebase-${s}-compat.js`);
const app=firebase.apps[0]||firebase.initializeApp(config,OTRA?'otra'+(/[?&]otra=(\w+)/.exec(location.search)?.[1]||''):undefined),a=app.auth();await a.authStateReady?.();const u=a.currentUser||(await a.signInAnonymously()).user;
if(!db){db=app.database();ref=p=>db.ref(p);this.TS=firebase.database.ServerValue.TIMESTAMP;ref('.info/serverTimeOffset').on('value',s=>desfase=s.val()||0)}return u.uid},
ahora:()=>Date.now()+desfase,escuchar(p,fn,mal){const r=ref(p),f=r.on('value',s=>fn(s.val()),e=>mal?.(e));return()=>r.off('value',f)},
leer:p=>ref(p).get().then(s=>s.val()),poner:(p,v)=>ref(p).set(v),cambiar:(p,fn)=>ref(p).transaction(fn,undefined,false).then(r=>r.committed),
alCaer:(p,v)=>ref(p).onDisconnect().set(v),olvidarCaida:p=>ref(p).onDisconnect().cancel(),conexion:fn=>{const r=ref('.info/connected'),f=r.on('value',s=>fn(!!s.val()));return()=>r.off('value',f)}}};

window.redFirebase=redFirebase;
// Cada juego con amigos tiene su propio link; si el código es de otro, se va para allá
window.rutaSala=j=>({"am-pm":"#mirtha-",impostor:"#impostor-"})[j]||"#sala-";
window.crearAmigos=({ID,NOMBRE,URL,FRASES,CONFIG,partida})=>{
const red=window.RED_PRUEBA||redFirebase(CONFIG),MIN=5,VOTO=20000,PREVIA=3500,GRACIA=2500,LETRAS_COD='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),plural=(n,a,b)=>`${n} ${n===1?a:b}`,suma=l=>l.reduce((a,b)=>a+b,0);
const mezclar=l=>{const a=[...l];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const lista=x=>Array.isArray(x)?x:x?Object.values(x):[],clave=t=>norm(sinArticulo(t)),nota='* Vale cualquier cosa, mientras empiece con la letra.';
const memoria=(k,v)=>{try{if(v===undefined)return caja().getItem(k)||'';v?caja().setItem(k,v):caja().removeItem(k)}catch{return''}};
const R=document.createElement('div');R.hidden=true;R.className='pantalla tuttos amigos';
R.innerHTML=`<style>
.amigos .gente{list-style:none;margin:12px 0 0;padding:0;display:flex;flex-wrap:wrap;gap:8px}
.amigos .gente li{padding:6px 13px;background:#fdf5df;border:2px solid var(--tinta);border-radius:4px;font-weight:700;overflow-wrap:anywhere}.amigos .gente .ido{opacity:.5}
.amigos .codigo{font:700 44px/1.1 Almendra,serif;letter-spacing:.12em;margin:4px 0 12px}
.amigos .entrada{display:grid;gap:6px;max-width:420px;margin-top:18px}.amigos .entrada label{font-weight:700}.amigos .entrada .boton{margin-top:8px;justify-self:start}
.amigos .fallo{color:#a3200c;font-weight:700;margin-top:12px}.amigos .fallo:empty{display:none}
.amigos .cuadro{margin-top:18px;background:#fdf5df;border:2px solid var(--tinta);border-radius:4px;padding:12px 14px}.amigos .cuadro h3{margin:0;font-size:25px}
.amigos .cuadro ul{list-style:none;margin:4px 0 0;padding:0}
.amigos .cuadro li{display:grid;grid-template-columns:1fr auto auto;gap:4px 12px;align-items:center;min-height:52px;padding:5px 0;border-top:1px solid #2c1d1244;line-height:1.25}
.amigos .cuadro li span{display:block;font-size:16px}.amigos .cuadro li strong{font:700 20px/1.2 Almendra,serif;overflow-wrap:anywhere}.amigos .cuadro li em{font-style:normal;color:#a3200c}.amigos .cuadro li b{font-size:22px;min-width:30px;text-align:right}
.amigos .nula strong{text-decoration:line-through;opacity:.65}
.amigos .juicio{position:sticky;top:64px;z-index:3;margin-top:14px;padding:12px 14px;background:var(--berm);color:#fff6e0;border:2px solid var(--tinta);border-radius:4px;line-height:1.35}
.amigos .juicio .par{margin-top:10px}.amigos .juicio .sec{color:var(--tinta)}
.amigos .tabla{list-style:none;margin:14px 0 0;padding:0}.amigos .tabla li{display:flex;align-items:center;gap:12px;padding:9px 0;border-bottom:1px solid #2c1d1255;font-size:20px;font-weight:700}.amigos .tabla span{flex:1;overflow-wrap:anywhere}.amigos .tabla b{font:400 32px/1 "Pirata One",serif;color:var(--berm)}
.amigos details.cuadro>summary{margin:0}
.amigos .reac{grid-column:1/-1;display:flex;flex-wrap:wrap;align-items:center;gap:6px}.amigos .reac:empty{display:none}
.amigos .reac button,.amigos .reac span.chapa{display:inline-flex;align-items:center;gap:5px;min-height:36px;padding:0 10px;background:var(--perg);border:1.5px solid var(--tinta);border-radius:18px;font:700 16px/1 Alegreya,serif;cursor:pointer}.amigos .reac span.chapa{cursor:default}
.amigos .reac .mia{background:var(--oro)}.amigos .reac .elegir{font-size:20px;min-width:44px;min-height:44px;border-radius:22px;justify-content:center}.amigos .reac .mas{background:none;border-style:dashed;font-weight:400}
.amigos .podio small{font:400 16px Alegreya,serif}
.amigos .premio{margin-top:18px;padding:14px 16px;background:var(--verde);color:#fff9e8;border:2px solid var(--tinta);outline:3px solid var(--oro);outline-offset:-7px;border-radius:3px;text-align:center;line-height:1.35}.amigos .premio strong{display:block;font:700 26px/1.2 Almendra,serif;overflow-wrap:anywhere}
.amigos .globo{position:fixed;right:14px;bottom:18px;z-index:6;min-height:50px;padding:0 18px;background:var(--lapis);color:var(--perg);border:2px solid var(--tinta);outline:3px solid var(--oro);outline-offset:-6px;border-radius:26px;font-weight:700;box-shadow:0 3px 0 var(--tinta);cursor:pointer}.amigos .globo.alto{position:relative;right:auto;bottom:auto;z-index:1;display:block;margin:12px max(18px,calc(50% - 482px)) -62px auto}
.amigos .globo b{display:inline-block;min-width:24px;margin-left:8px;padding:2px 6px;background:var(--berm);border-radius:12px;font-size:15px}.amigos .globo b:empty{display:none}
.amigos .charla{position:fixed;left:0;right:0;top:var(--arriba,0);height:var(--alto,100%);z-index:20;display:flex;flex-direction:column;max-width:620px;margin:auto;background:var(--perg);border:3px solid var(--tinta);outline:4px solid var(--oro);outline-offset:-7px;padding:12px 16px 14px}
.amigos .charla header{display:flex;align-items:center;justify-content:space-between}.amigos .charla h2{font-size:30px}.amigos .cerrarchat{width:44px;height:44px;background:none;border:0;font:700 32px/1 Alegreya,serif;cursor:pointer}
.amigos .dichos{flex:1;list-style:none;margin:6px 0 10px;padding:0;overflow-y:auto;overscroll-behavior:contain;display:flex;flex-direction:column;gap:7px}.amigos .dichos li{max-width:85%;align-self:flex-start;padding:6px 12px 7px;background:#fdf5df;border:1.5px solid var(--tinta);border-radius:4px 14px 14px 14px;line-height:1.3;overflow-wrap:anywhere}.amigos .dichos li:first-child{margin-top:auto}
.amigos .dichos small{display:block;font-size:14px;font-weight:700;color:#8a2a16}.amigos .dichos .propio-dicho{align-self:flex-end;background:#dcebd9;border-radius:14px 4px 14px 14px}.amigos .dichos .nadie{align-self:center;background:none;border:0;text-align:center}
.amigos main{padding-bottom:76px}
.amigos .decir{display:flex;gap:10px}.amigos .decir .boton{padding-inline:16px}
</style>
<div class="barra"><div class="w"><div class="fila"><h1>${NOMBRE}</h1><a class="volver" href="#libro">Volver al libro</a></div>
<div class="fila enjuego" hidden><span class="capital"></span><span class="avance"></span><div class="reloj"><span class="hora"></span></div></div></div></div>
<button type="button" class="globo" hidden>Chat<b></b></button>
<section class="charla" aria-label="Chat de la sala" hidden><header><h2>Chat de la sala</h2><button type="button" class="cerrarchat" aria-label="Cerrar el chat">×</button></header><ol class="dichos" aria-live="polite"></ol><form class="decir"><input class="campo" id="amigos-chat" maxlength="200" autocomplete="off" enterkeyhint="send" aria-label="Escribí un mensaje" placeholder="Escribí un mensaje"><button class="boton">Enviar</button></form></section>
<main class="w"><div class="cuerpo"></div><p class="fallo" role="alert"></p><div class="mando"><div class="dragon"></div><h2 class="frase"></h2></div></main><div class="vina"></div>`;
document.body.append(R);const $=c=>R.querySelector('.'+c);
$('dragon').append(document.querySelector('.tapa .mini').cloneNode(true));const dragon=$('dragon').firstChild;
$('reloj').insertAdjacentHTML('afterbegin',document.querySelector('.tuttos:not(.amigos) .reloj svg').outerHTML.replaceAll('-tuttos-fructis','-'+ID));

// ---------- estado ----------
let yo='',cod='',pedido='',E=null,J={},B={},O={},Rx={},Ch={},visto=0,eligiendo='',avisada='',ultimoDicho=0,resp={},mias=[],miClave='',soltar=[],pidiendo={},conectado=true,ocupado=false,borrador='',codigo='',pintada='',enviar=0,giro=0,entrado=false;
const base=()=>'salas/'+cod+'/',K=(e=E)=>`p${e.p}r${e.r}`,jug=()=>Object.entries(J).map(([u,x])=>({u,...x})).sort((a,b)=>a.t-b.t||(a.u<b.u?-1:1)),vivos=()=>jug().filter(x=>x.c);
const nombre=u=>u===yo?'vos':J[u]?.n||'alguien',ahora=()=>red.ahora(),fallo=t=>$('fallo').textContent=t||'';
const cambiar=fn=>red.cambiar(base()+'estado',e=>{if(!e)return e;const c=JSON.parse(JSON.stringify(e));return fn(c)===false?undefined:c}).catch(()=>fallo('No se pudo guardar. Fijate si tenés internet.'));
const temas=()=>lista(E?.temas);

// ---------- puntos ----------
const de=(k,u)=>{const x=resp[k]?.[u]||{};return temas().map((_,i)=>String(x[i]||''))};
const participantes=k=>jug().filter(x=>x.c||resp[k]?.[x.u]);
const autores=(k,o)=>{const p=o.lastIndexOf('_'),u=o.slice(0,p),i=+o.slice(p+1),c=clave(de(k,u)[i]);return{u,i,todos:participantes(k).map(x=>x.u).filter(x=>x===u||c&&clave(de(k,x)[i])===c)}};
const nulas=k=>{const s=new Set();for(const[o,v]of Object.entries(E.anul?.[k]||{}))if(v){const a=autores(k,o);a.todos.forEach(u=>s.add(u+'_'+a.i))}return s};
const puntosDe=k=>{const T=temas(),l=E.ls?.[k],s=nulas(k),g=participantes(k).map(x=>x.u),r={};for(const u of g){const otras=T.map((t,i)=>g.filter(v=>v!==u&&!s.has(v+'_'+i)).map(v=>de(k,v)[i]).filter(x=>valeLetra(x,l,t.art)));
r[u]=puntuar(T,l,de(k,u),T.map((_,i)=>i).filter(i=>s.has(u+'_'+i)),otras)}
// Regla opcional: si una sola persona puso algo válido en ese tema, vale 20
if(E.veinte&&g.length>1)T.forEach((_,i)=>{const q=g.filter(u=>r[u][i]>0);if(q.length===1&&r[q[0]][i]===10)r[q[0]][i]=20});return r};
const jugadas=()=>Object.keys(E.vistas||{}).filter(k=>k.startsWith('p'+E.p+'r')).sort((a,b)=>+a.split('r')[1]-+b.split('r')[1]);
const tabla=()=>{const t={};jugadas().forEach(k=>{const p=puntosDe(k);for(const u in p)t[u]=(t[u]||0)+suma(p[u])});return jug().filter(x=>x.c||x.u in t).map(x=>({...x,pts:t[x.u]||0})).sort((a,b)=>b.pts-a.pts)};

// Partidas ganadas en esta sala; si hay empate, suman todos los que empataron
const campeones=()=>{const c={};for(const p of Object.values(E.ganadas||{}))for(const u of lista(p))c[u]=(c[u]||0)+1;return Object.entries(c).filter(([u])=>J[u]).map(([u,n])=>({u,n})).sort((a,b)=>b.n-a.n)};
const podio=()=>{const c=campeones();return c.length?`<h3>Campeones de la sala</h3><ol class="tabla podio">${c.map(x=>`<li><span>${esc(J[x.u].n)}${x.u===yo?' (vos)':''}</span><small>${x.n===1?'partida ganada':'partidas ganadas'}</small><b>${x.n}</b></li>`).join('')}</ol>`:''};

// ---------- votación ----------
// No votan quien escribió la respuesta ni quien objetó (ya cuenta como voto a favor). Si no queda nadie más, decide quien la escribió.
const votantes=(k,o,x)=>{const a=autores(k,o).todos,v=vivos().map(j=>j.u).filter(u=>u!==x.por),l=v.filter(u=>!a.includes(u));return l.length?l:v};
const veredicto=(k,o,x)=>{const l=votantes(k,o,x),v=l.map(u=>x.v?.[u]).filter(b=>b!==undefined);if(v.includes(false))return false;if(l.length&&v.length===l.length)return true;return ahora()>x.t+VOTO?v.length>0:null};
const pendientes=k=>Object.entries(O[k]||{}).filter(([o])=>E.anul?.[k]?.[o]===undefined).sort((a,b)=>a[1].t-b[1].t);

// ---------- pasos de la partida ----------
// Los da el primero que entró; si se quedó sin señal, lo reemplaza el siguiente unos segundos después.
const conducir=()=>{if(!E||!J[yo])return;const p=vivos().findIndex(x=>x.u===yo),t=ahora()-Math.max(0,p)*4000,k=K();if(p<0)return;
if(E.fase==='juego'){const b=B[k];if(t>(b?b.t:E.hasta)+GRACIA)paso('cierre'+k,()=>cambiar(e=>{if(e.fase!=='juego'||K(e)!==k)return false;e.fase='ronda';e.basta=b?.u||'';(e.vistas??={})[k]=true}))}
if(E.fase==='ronda')for(const[o,x]of pendientes(k)){const v=veredicto(k,o,x);if(v!==null&&(p===0||t>x.t+VOTO))paso('voto'+k+o,()=>cambiar(e=>{if(e.anul?.[k]?.[o]!==undefined)return false;((e.anul??={})[k]??={})[o]=v}))}};
const enCurso=new Set(),paso=(id,fn)=>{if(enCurso.has(id))return;enCurso.add(id);fn().finally(()=>setTimeout(()=>enCurso.delete(id),1500))};
const turnoDe=n=>{const v=vivos();return v.length?v[n%v.length].u:yo};
const arrancar=()=>cambiar(e=>{if(e.fase!=='espera'||lista(e.temas).length<MIN)return false;e.fase='letra';e.r=1;e.usadas='';e.turno=turnoDe(e.p-1);e.desde=ahora()});
const siguiente=()=>{const k=K();if(pendientes(k).length)return;const t=tabla(),gana=t[0]?.pts?t.filter(x=>x.pts===t[0].pts).map(x=>x.u):[];cambiar(e=>{if(e.fase!=='ronda'||K(e)!==k)return false;if(e.r>=e.letras){e.fase='fin';if(gana.length)(e.ganadas??={})['p'+e.p]=gana;return}e.fase='letra';e.r++;e.turno=turnoDe(e.p+e.r-2);e.desde=ahora()})};
const frenar=l=>{const k=K();cambiar(e=>{if(e.fase!=='letra'||K(e)!==k)return false;e.fase='juego';e.l=l;e.usadas=(e.usadas||'')+l;(e.ls??={})[k]=l;e.empieza=ahora()+PREVIA;e.hasta=e.empieza+e.dur})};
const otraPartida=()=>cambiar(e=>{if(e.fase!=='fin')return false;e.fase='espera';e.p++;e.r=0});
const puedeFrenar=()=>E.turno===yo||!J[E.turno]?.c||ahora()>E.desde+15000;

// ---------- entrar y salir ----------
const soltarTodo=()=>{soltar.forEach(f=>f());soltar=[];pidiendo={}};
const hash=h=>{if(location.hash!==h)history.replaceState(null,'',h)};
const entrarSala=async(c,n,nueva)=>{if(ocupado)return;ocupado=true;fallo('');memoria('draco:apodo',n);vista(true);
try{yo=await red.entrar();cod=c;const e=await red.leer(base()+'estado');
if(nueva){if(e){ocupado=false;return crear(n)}await red.poner(base()+'estado',{fase:'espera',creada:red.TS,p:1,r:0,...nueva})}else if(!e){cod='';ocupado=false;if(memoria('draco:grupo')===c)memoria('draco:grupo','');fallo(`No encontré la sala ${c}. Fijate si está bien el código.`);return vista(true)}else if(e.juego){cod='';ocupado=false;vista(true);location.hash=rutaSala(e.juego)+c;return}
const antes=(await red.leer(base()+'jugadores'))?.[yo];await red.poner(base()+'jugadores/'+yo,{n,t:antes?.t||red.TS,c:true});
memoria('draco:sala',c);pedido='';entrado=true;if(!R.hidden)hash('#sala-'+c);
soltarTodo();E=null;J={};B={};O={};Rx={};Ch={};visto=+memoria('draco:chat-'+c)||0;eligiendo='';resp={};const oir=(p,fn)=>soltar.push(red.escuchar(base()+p,v=>{fn(v);vista()},()=>fallo('Se cortó la conexión con la sala.')));
await new Promise(ok=>{let f=2;const una=()=>--f||ok();let a=1,b=1;oir('jugadores',v=>{J=v||{};if(a){a=0;una()}});oir('estado',v=>{if(!v&&E){soltarTodo();E=null;cod='';entrado=false;memoria('draco:sala','');fallo('La sala se cerró.');return}E=v;revelar();if(b){b=0;una()}})});
oir('basta',v=>{B=v||{};const k=E&&K();if(k&&B[k]&&E.fase==='juego')mandar()});oir('objeciones',v=>O=v||{});oir('reacciones',v=>Rx=v||{});soltar.push(red.escuchar(base()+'chat',v=>{Ch=v||{};pintarChat()},()=>{}));
let primera=true;soltar.push(red.conexion(async x=>{conectado=x;if(x){const p=base()+'jugadores/'+yo+'/c';await red.alCaer(p,false);if(!primera)await red.poner(p,true).catch(()=>{})}primera=false;vista()}));
// Si el grupo vuelve después de un rato largo a una partida que quedó por la mitad, arranca una nueva
if(['letra','juego','ronda'].includes(E.fase)&&vivos().every(x=>x.u===yo)&&ahora()-(E.desde||0)>3600000)cambiar(e=>{if(!['letra','juego','ronda'].includes(e.fase)||ahora()-(e.desde||0)<=3600000)return false;e.fase='espera';e.p++;e.r=0});
}catch(e){console.warn(e);cod='';fallo(`No me pude conectar. Fijate si tenés internet y probá de nuevo. (${String(e?.code||e?.message||e).slice(0,140)})`)}ocupado=false;vista(true)};
const crear=n=>{const c=Array.from(crypto.getRandomValues(new Uint8Array(6)),x=>LETRAS_COD[x%LETRAS_COD.length]).join('');return entrarSala(c,n,partida())};
const salir=async()=>{const p=base()+'jugadores/'+yo+'/c',solo=vivos().length<=1&&!E.ganadas,b='salas/'+cod;soltarTodo();E=null;cod='';entrado=false;memoria('draco:sala','');hash('#'+ID);vista(true);
try{await red.olvidarCaida(p);await(solo?red.poner(b,null):red.poner(p,false))}catch{}};
// Las respuestas ajenas se piden recién cuando la letra está cerrada; antes, la base no las da
const revelar=()=>{if(!E)return;for(const k of jugadas())if(!pidiendo[k]){pidiendo[k]=1;soltar.push(red.escuchar(base()+'resp/'+k,v=>{resp[k]=v||{};vista()},()=>{delete pidiendo[k]}))}};
const mandar=()=>{clearTimeout(enviar);enviar=0;if(!E||E.fase!=='juego'||miClave!==cod+K())return;red.poner(base()+'resp/'+K()+'/'+yo,mias.map(x=>x.trim().slice(0,80))).catch(()=>{})};
const anotar=()=>memoria('draco:borrador',JSON.stringify([miClave,mias]));
addEventListener('pagehide',mandar);document.addEventListener('visibilitychange',()=>{if(document.hidden)mandar()});

// ---------- reacciones ----------
const CARAS=['😂','🔥','🤨','👏'],reaccion=(k,o)=>{const c={};for(const u in Rx[k]?.[o]||{}){const e=Rx[k][o][u];if(CARAS.includes(e))(c[e]??=[]).push(u)}return c};
const chapas=(k,o,puedo)=>{const c=reaccion(k,o),hay=CARAS.filter(e=>c[e]);if(!puedo)return`<div class="reac">${hay.map(e=>`<span class="chapa">${e} ${c[e].length}</span>`).join('')}</div>`;
return`<div class="reac">${eligiendo===o?CARAS.map(e=>`<button type="button" class="elegir${c[e]?.includes(yo)?' mia':''}" data-a="cara" data-o="${o}" data-e="${e}" aria-label="Reaccionar con ${e}">${e}</button>`).join(''):hay.map(e=>`<button type="button" class="${c[e].includes(yo)?'mia':''}" data-a="cara" data-o="${o}" data-e="${e}" aria-label="${e}, ${c[e].length}">${e} ${c[e].length}</button>`).join('')+`<button type="button" class="mas" data-a="elegir" data-o="${o}">${hay.length?'+':'Reaccionar'}</button>`}</div>`};
// La respuesta que más 😂 juntó en la partida
const graciosa=()=>{let m=null;for(const k of jugadas())for(const o in Rx[k]||{}){const n=reaccion(k,o)['😂']?.length||0,p=o.lastIndexOf('_'),u=o.slice(0,p),i=+o.slice(p+1),t=de(k,u)[i];if(n&&t&&J[u]&&temas()[i]&&(!m||n>m.n))m={n,t,quien:J[u].n,tema:temas()[i].n}}return m};

// ---------- chat ----------
const CON_CHAT=['espera','ronda','fin'],dichos=()=>Object.values(Ch).filter(x=>x&&typeof x.t==='string').sort((a,b)=>a.f-b.f).slice(-80);
const pintarChat=()=>{const l=dichos(),abierto=!$('charla').hidden,s=sub(),va=!!E&&CON_CHAT.includes(s);if(abierto&&!va)$('charla').hidden=true;
if(abierto&&va){visto=l.at(-1)?.f||visto;memoria('draco:chat-'+cod,String(visto));const d=$('dichos'),abajo=d.scrollHeight-d.scrollTop-d.clientHeight<60;
d.innerHTML=l.length?l.map((x,i)=>`<li class="${x.u===yo?'propio-dicho':''}">${x.u!==yo&&l[i-1]?.u!==x.u?`<small>${esc(J[x.u]?.n||'Alguien')}</small>`:''}${esc(x.t)}</li>`).join(''):'<li class="nadie">Todavía nadie dijo nada.</li>';if(abajo||l.at(-1)?.u===yo)d.scrollTop=d.scrollHeight}
const n=l.filter(x=>x.f>visto&&x.u!==yo).length;$('globo').hidden=!va||!$('charla').hidden;$('globo').classList.toggle('alto',s==='espera');$('globo').querySelector('b').textContent=n?(n>9?'9+':n):''};
// El chat ocupa solo lo que deja libre el teclado
const acomodar=()=>{const v=window.visualViewport;if(!v)return;$('charla').style.setProperty('--arriba',v.offsetTop+'px');$('charla').style.setProperty('--alto',v.height+'px');const d=$('dichos');d.scrollTop=d.scrollHeight};
visualViewport?.addEventListener('resize',acomodar);visualViewport?.addEventListener('scroll',acomodar);
$('globo').onclick=()=>{$('charla').hidden=false;acomodar();pintarChat();$('dichos').scrollTop=1e6};$('cerrarchat').onclick=()=>{$('charla').hidden=true;pintarChat()};
const decir=async e=>{e.preventDefault();const i=document.getElementById('amigos-chat'),t=i.value.trim();if(!t||!E||Date.now()-ultimoDicho<600)return;ultimoDicho=Date.now();i.value='';
try{await red.poner(base()+'chat/'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),{u:yo,t,f:red.TS})}catch{if(!i.value)i.value=t;i.placeholder='No se envió, probá de nuevo'}};
$('decir').onsubmit=decir;

// ---------- pantallas ----------
const LINK=()=>URL+'#sala-'+cod;
const puerta=()=>{const a=memoria('draco:apodo');return ocupado?'<div class="centro"><h2>Conectando…</h2></div>':`<h2>${pedido?'Te invitaron a jugar':'Jugar con amigos'}</h2><p>${pedido?`Es la sala <b>${pedido}</b>. Poné tu apodo y entrás, no hace falta cuenta.`:'Creá una sala, mandá el link y juegan todos con la misma letra.'}</p>
<form class="entrada"><label for="amigos-apodo">Tu apodo</label><input class="campo apodo" id="amigos-apodo" maxlength="20" autocomplete="off" value="${esc(borrador||a)}">
<button class="boton">${pedido?'Entrar':'Crear la sala'}</button></form>${pedido?'':`${memoria('draco:grupo')?`<div class="entrada"><b>Tu última sala</b><button type="button" class="sec volveralgrupo" style="justify-self:start">Volver a ${esc(memoria('draco:grupo'))}</button></div>`:''}<form class="entrada concodigo"><label for="amigos-codigo">¿Tenés un código?</label><input class="campo cualcodigo" id="amigos-codigo" maxlength="6" autocomplete="off" autocapitalize="characters" spellcheck="false" value="${esc(codigo)}"><button class="sec" style="justify-self:start">Entrar con código</button></form>`}`};
const espera=()=>{const T=temas(),v=vivos().length;return`<h2>Sala de espera</h2><p>Código de la sala:</p><p class="codigo">${cod}</p><div class="par" style="margin-top:0"><a class="boton" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(`¡Vení a jugar al Tuttos Fructis! Entrá acá: ${LINK()}`)}">Invitar por WhatsApp</a><button type="button" class="sec" data-a="copiar">Copiar el link</button></div>
<h3>Jugadores</h3>${gente()}<h3>${plural(T.length,'casillero','casilleros')} por letra</h3><p>${plural(E.letras,'letra','letras')}, ${plural(E.dur/60000,'minuto','minutos')} cada una. Cualquiera puede sumar o sacar temas (mínimo ${MIN}).</p>
<div class="temas">${T.map((t,i)=>`<span class="propio"><span class="tema" style="cursor:default">${esc(t.n)}</span><button type="button" class="quitar" data-a="sacar" data-id="${esc(t.id)}" aria-label="Sacar ${esc(t.n)}" ${T.length<=MIN?'disabled':''}>×</button></span>`).join('')}</div>
<form class="sumar"><input class="campo nuevo" id="amigos-tema" maxlength="60" autocomplete="off" placeholder="Escribí un tema" aria-label="Escribí un tema nuevo" value="${esc(borrador)}"><button class="sec">Agregar</button></form><div class="par" style="margin-top:12px"><button type="button" class="sec" data-a="azar">Sumar uno al azar</button></div>
<label class="linea" style="margin-top:16px"><span>Regla de los 20 puntos<small style="display:block;font-weight:400">Si una sola persona llenó un casillero, vale 20.</small></span><input type="checkbox" role="switch" id="amigos-veinte" data-a="veinte" ${E.veinte?'checked':''}></label>${podio()}
<div class="salida"><p>${v<2?'Falta que entre alguien más.':`Son ${v}. ¿Están todos?`}</p><div class="par" style="margin:0"><button type="button" class="${v<2?'sec':'boton'}" data-a="arrancar" ${v<2?'disabled style="opacity:.5"':''}>Empezar</button><button type="button" class="sec" data-a="salir">Salir de la sala</button></div></div>`};
const gente=()=>`<ul class="gente">${jug().filter(x=>x.c||E.fase!=='espera').map(x=>`<li class="${x.c?'':'ido'}">${esc(x.n)}${x.u===yo?' (vos)':''}${x.c?'':' (sin señal)'}</li>`).join('')}</ul>`;
const letra=()=>{const p=puedeFrenar();return`<div class="centro"><h2>Letra ${E.r} de ${E.letras}</h2><div class="giro" aria-hidden="true">?</div><p role="status">${E.turno===yo?'¡Te toca a vos!':p?`${esc(J[E.turno]?.n||'Quien frenaba')} no aparece. Frenala vos.`:`Frena ${esc(nombre(E.turno))}.`}</p><div class="par">${p?'<button type="button" class="boton" data-a="frenar">¡Frená!</button>':''}</div></div>`};
const previa=()=>`<div class="centro"><h2>¡Salió la letra!</h2><div class="giro quieta">${E.l}</div><p class="cuentaatras" role="status"></p></div>`;
const jugar=()=>`<div class="casilleros">${temas().map((t,i)=>`<div class="casillero" data-i="${i}"><label for="amigos-${i}">${esc(t.n)}</label><input class="campo" id="amigos-${i}" maxlength="80" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="${i<temas().length-1?'next':'done'}" placeholder="${E.l}…" value="${esc(mias[i]||'')}"><small class="ojo"></small></div>`).join('')}</div>${temas().some(t=>t.id==='comodin')?`<p class="nota">${nota}</p>`:''}<div class="par"><button type="button" class="sec basta" data-a="basta">¡Basta para mí!</button></div><p class="nota">Cuando llenes todos los casilleros podés gritar ¡Basta! y se corta para todos.</p>`;
const cerrando=()=>{const b=B[K()];return`<div class="centro"><h2>${b?b.u===yo?'¡Basta! Lo gritaste vos':`¡Basta! Lo gritó ${esc(J[b.u]?.n||'alguien')}`:'Se vació el reloj'}</h2><p>Juntando las respuestas de todos…</p></div>`};
const ronda=()=>{const k=K(),l=E.ls[k],pts=puntosDe(k),s=nulas(k),g=participantes(k),pen=pendientes(k),T=temas(),juicio=pen[0];
let h=`<h2>Letra <span class="ele">${l}</span>: a ver qué pusieron</h2><p>${E.basta?E.basta===yo?'Cortaste vos.':`Cortó ${esc(J[E.basta]?.n||'alguien')}.`:'Se vació el reloj.'} Tocá "Objetar" si algo no va. Se anula si los demás están de acuerdo.</p>`;
if(juicio){const[o,x]=juicio,a=autores(k,o),voto=votantes(k,o,x).includes(yo),ya=x.v?.[yo]!==undefined;if(voto&&!ya&&avisada!==k+o){avisada=k+o;$('charla').hidden=true}h+=`<div class="juicio" role="status"><b>${esc(x.por===yo?'Objetaste':(J[x.por]?.n||'Alguien')+' objeta')} "${esc(de(k,a.u)[a.i])}"</b>${a.u===yo?', que pusiste vos,':` de ${esc(nombre(a.u))}`} en ${esc(T[a.i].n)}. <span class="falta-voto"></span>${voto&&!ya?`<div class="par"><button type="button" class="sec" data-a="votar" data-o="${o}" data-v="1">Se anula</button><button type="button" class="sec" data-a="votar" data-o="${o}" data-v="0">Vale</button></div>`:`<br>${ya?'Ya votaste.':'Votan los demás.'}`}${pen.length>1?`<br>Después hay ${plural(pen.length-1,'objeción','objeciones')} más.`:''}</div>`}
h+=T.map((t,i)=>`<section class="cuadro"><h3>${esc(t.n)}</h3><ul>${g.map(x=>{const r=de(k,x.u)[i],v=valeLetra(r,l,t.art),an=s.has(x.u+'_'+i),p=pts[x.u][i],o=x.u+'_'+i,vista=Object.keys(O[k]||{}).find(q=>{const a=autores(k,q);return a.i===i&&a.todos.includes(x.u)});
return`<li class="${an?'nula':''}"><div><span>${esc(x.n)}${x.u===yo?' (vos)':''}</span>${r?`<strong>${esc(r)}</strong>`:'<em>Vacío</em>'}${r&&!v?`<em> No va con ${l}</em>`:an?'<em> Anulada</em>':vista&&E.anul?.[k]?.[vista]===false?' La salvaron':p===5?' Repetida':p===20?' ¡La única!':''}</div>${v&&!vista&&x.u!==yo&&g.length>1?`<button type="button" class="anular" data-a="objetar" data-o="${o}" aria-label="Objetar ${esc(r)}">Objetar</button>`:'<i></i>'}<b>${p}</b>${r?chapas(k,o,x.u!==yo):''}</li>`}).join('')}</ul></section>`).join('');
return h+`<h3>Cómo van</h3>${posiciones()}<div class="par"><button type="button" class="boton" data-a="siguiente" ${pen.length?'disabled style="opacity:.5"':''}>${pen.length?'Falta terminar de votar':E.r>=E.letras?'Ver el final':'Siguiente letra'}</button><button type="button" class="sec" data-a="salir">Salir de la sala</button></div>`};
const posiciones=()=>`<ol class="tabla">${tabla().map(x=>`<li><span>${esc(x.n)}${x.u===yo?' (vos)':''}</span><b>${x.pts}</b></li>`).join('')}</ol>`;
const premio=()=>{const g=graciosa();return g?`<div class="premio">La más graciosa 😂<strong>${esc(g.t)}</strong>de ${esc(g.quien)}, en ${esc(g.tema)}</div>`:''};
const resultado=()=>{const t=tabla(),g=graciosa();return`🐉 Tuttos Fructis\n${t.map((x,i)=>`${i+1}. ${x.n}: ${x.pts}`).join('\n')}${g?`\nLa más graciosa 😂: "${g.t}", de ${g.quien} (${g.tema})`:''}`};
const final=()=>{const t=tabla(),m=t[0]?.pts||0,g=t.filter(x=>x.pts===m),T=temas();return`<div class="centro"><h2>${!m?'Nadie sumó nada':g.length>1?'¡Empate!':g[0].u===yo?'¡Ganaste!':`Ganó ${esc(g[0].n)}`}</h2></div>${posiciones()}${premio()}${podio()}<div class="par"><button type="button" class="boton" data-a="otra">Jugar otra</button>${window.AMBIENTE?.compartir(resultado())||''}<button type="button" class="sec" data-a="salir">Salir de la sala</button></div><h3>Todo lo que pusieron</h3>
${jugadas().map(k=>{const p=puntosDe(k),s=nulas(k),l=E.ls[k];return`<details class="cuadro"><summary>Letra&nbsp;<span class="ele">${l}</span></summary>${T.map((t,i)=>`<ul><li style="display:block"><b style="font-size:17px">${esc(t.n)}</b></li>${participantes(k).map(x=>{const r=de(k,x.u)[i];return`<li class="${s.has(x.u+'_'+i)?'nula':''}"><div><span>${esc(x.n)}</span>${r?`<strong>${esc(r)}</strong>`:'<em>Vacío</em>'}</div><i></i><b>${p[x.u][i]}</b>${r?chapas(k,x.u+'_'+i,false):''}</li>`}).join('')}</ul>`).join('')}</details>`}).join('')}`};

const bien=()=>temas().filter((t,i)=>valeLetra(mias[i],E.l,t.art)).length;
const revisar=(i,duro)=>{const c=R.querySelector(`.casillero[data-i="${i}"]`),x=(mias[i]||'').trim(),ok=valeLetra(x,E.l,temas()[i].art),mal=!!x&&!ok&&(duro||c.classList.contains('mal'));c.classList.toggle('bien',ok);c.classList.toggle('mal',mal);c.querySelector('.ojo').textContent=mal?(norm(x).length<2?'Muy cortita':`Tiene que empezar con ${E.l}`):''};
const avance=()=>{const n=bien(),t=temas().length,b=$('basta');$('avance').textContent=`${n} de ${t}`;if(b){b.disabled=n<t;b.className=(n<t?'sec':'boton')+' basta';b.style.opacity=n<t?.5:''}};
const conectarCampos=()=>{const l=[...R.querySelectorAll('.casillero input')];l.forEach((x,i)=>{x.oninput=()=>{mias[i]=x.value;anotar();revisar(i);avance();if(!enviar)enviar=setTimeout(mandar,700)};x.onblur=()=>{if(x.isConnected&&E?.fase==='juego')revisar(i,true)};
x.onkeydown=e=>{if(e.key!=='Enter')return;e.preventDefault();const s=[...l.slice(i+1),...l.slice(0,i)].find(y=>!y.value.trim());if(s)s.focus();else x.blur()};if(mias[i])revisar(i,true)});avance()};
const sub=()=>!E?'puerta':E.fase!=='juego'?E.fase:B[K()]||ahora()>=E.hasta?'cerrando':ahora()<E.empieza?'previa':'jugar';
const vista=()=>{const s=sub(),id=s+(E?K():''),nueva=id!==pintada;
if(s==='jugar'&&miClave!==cod+K()){miClave=cod+K();mias=temas().map(()=>'');try{const g=JSON.parse(memoria('draco:borrador'));if(g[0]===miClave)mias=g[1]}catch{}}
R.querySelectorAll('.enjuego').forEach(x=>x.hidden=s!=='jugar');
if(!(s==='jugar'&&!nueva)&&!(s==='letra'&&!nueva&&!!R.querySelector('[data-a=frenar]')===puedeFrenar())){
const f=document.activeElement,fid=R.contains(f)&&f.id,cur=fid&&f.selectionStart,ab=[...R.querySelectorAll('details')].map(d=>d.open);
$('cuerpo').innerHTML=({puerta,espera,letra,previa,jugar,cerrando,ronda,fin:final})[s]();
if(!nueva){R.querySelectorAll('details').forEach((d,i)=>d.open=!!ab[i]);const g=fid&&document.getElementById(fid);if(g){g.focus({preventScroll:true});try{g.setSelectionRange(cur,cur)}catch{}}}
if(s==='jugar'){$('capital').textContent=E.l;conectarCampos();if(!R.hidden)R.querySelector('.casillero input').focus({preventScroll:true})}
if(s==='letra')girar();else{clearInterval(giro);giro=0}
$('cuerpo').querySelectorAll('form').forEach(f=>f.onsubmit=enviarForm);const vg=$('volveralgrupo');if(vg)vg.onclick=()=>{const n=$('apodo').value.trim().slice(0,20);if(!n){fallo('Primero poné tu apodo.');$('apodo').focus();return}entrarSala(memoria('draco:grupo'),n)};const n=$('nuevo')||$('apodo');if(n)n.oninput=()=>borrador=n.value;const c=$('cualcodigo');if(c)c.oninput=()=>codigo=c.value}
if(nueva){pintada=id;eligiendo='';if(!R.hidden){scrollTo(0,0);const S=window.AMBIENTE;if(s==='previa')S?.suena('sello');if(s==='cerrando'&&B[K()])S?.suena('campana');if(s==='fin'){memoria('draco:grupo',cod);S?.suena('dragon');S?.contar(R.querySelectorAll('.tabla:not(.podio) b'))}}if(s!=='puerta'&&s!=='espera')fallo('')}
const m=E?jugadas().length*temas().length*10:0,mio=m?tabla().find(x=>x.u===yo)?.pts||0:0,d=m?[.1,.3,.5,.7,.9].filter(x=>mio/m>=x).length:0;dragon.dataset.d=d;$('frase').textContent=FRASES[d];
pintarChat();if(E&&!conectado)fallo('Sin señal. Se reconecta solo.');else if($('fallo').textContent.startsWith('Sin señal'))fallo('');latir()};
const girar=()=>{const l=mezclar(LETRAS_TUTTOS.filter(x=>!(E.usadas||'').includes(x)));let i=0;clearInterval(giro);giro=setInterval(()=>{const g=$('giro');if(g&&!R.hidden)g.textContent=l[i=(i+1)%l.length]},matchMedia('(prefers-reduced-motion:reduce)').matches?220:65);$('giro').textContent=l[0]};

const latir=()=>{if(!E)return;const s=$('cuentaatras');if(s)s.textContent=`Empieza en ${Math.max(1,Math.ceil((E.empieza-ahora())/1000))}…`;
if(E.fase==='juego'){const r=Math.max(0,Math.min(E.dur,E.hasta-ahora())),c=Math.ceil(r/1000);$('hora').textContent=String(c/60|0).padStart(2,'0')+':'+String(c%60).padStart(2,'0');$('reloj').classList.toggle('poco',r<=20000);
const q=r/E.dur;$('ar1').setAttribute('y',8+15*(1-q));$('ar1').setAttribute('height',15*q);$('ab1').setAttribute('y',41-16*(1-q));$('ab1').setAttribute('height',16*(1-q))}
const v=$('falta-voto'),p=v&&pendientes(K())[0];if(p)v.textContent=`Quedan ${Math.max(0,Math.ceil((p[1].t+VOTO-ahora())/1000))} segundos.`};
setInterval(()=>{if(!E)return;const s=sub();if(s+K()!==pintada){if(s==='cerrando')mandar();vista()}else if(s==='letra'&&!R.querySelector('[data-a=frenar]')&&puedeFrenar())vista();else latir();conducir()},250);

// ---------- botones ----------
const enviarForm=e=>{e.preventDefault();const f=e.target;if(f.classList.contains('sumar')){const n=$('nuevo').value.trim().replace(/\s+/g,' ');if(norm(n).length<2)return;borrador='';$('nuevo').value='';agregar({id:'x-'+norm(n).slice(0,60),n,art:1});return}
const n=$('apodo').value.trim().replace(/\s+/g,' ').slice(0,20);if(!n){fallo('Primero poné tu apodo.');$('apodo').focus();return}
if(f.classList.contains('concodigo')){const c=$('cualcodigo').value.trim().toUpperCase();if(!/^[A-Z2-9]{6}$/.test(c)){fallo('El código tiene 6 letras o números.');return}borrador='';entrarSala(c,n)}else{borrador='';pedido?entrarSala(pedido,n):crear(n)}};
const agregar=t=>cambiar(e=>{const l=lista(e.temas);if(e.fase!=='espera'||l.length>=60||l.some(x=>norm(x.n)===norm(t.n)))return false;const i=l.findIndex(x=>x.id==='comodin');i<0?l.push(t):l.splice(i,0,t);e.temas=l});
const copiar=async b=>{let ok=false;try{await navigator.clipboard.writeText(LINK());ok=true}catch{const t=document.createElement('textarea');t.value=LINK();document.body.append(t);t.select();try{ok=document.execCommand('copy')}catch{}t.remove()}b.textContent=ok?'¡Copiado!':LINK()};
R.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled||!E)return;const k=K(),d=b.dataset;
({copiar:()=>copiar(b),salir,arrancar,siguiente,otra:otraPartida,frenar:()=>{const l=$('giro').textContent;clearInterval(giro);b.disabled=true;frenar(l)},
sacar:()=>cambiar(e=>{const l=lista(e.temas);if(e.fase!=='espera'||l.length<=MIN)return false;e.temas=l.filter(t=>t.id!==d.id)}),
veinte:()=>cambiar(e=>{if(e.fase!=='espera')return false;e.veinte=!e.veinte}),
azar:()=>{const ya=temas().map(t=>t.id),t=mezclar([...TEMAS_CASA,...TEMAS_CLASICOS].filter(t=>!ya.includes(t[0])))[0];if(t)agregar({id:t[0],n:t[1],art:t[3]?.art?1:0})},
basta:()=>{if(bien()<temas().length)return;mandar();red.poner(base()+'basta/'+k,{u:yo,t:red.TS}).catch(()=>{})},
objetar:()=>{b.disabled=true;red.poner(base()+`objeciones/${k}/${d.o}`,{por:yo,t:red.TS}).catch(()=>{})},
elegir:()=>{eligiendo=eligiendo===d.o?'':d.o;vista()},cara:()=>{const p=`reacciones/${k}/${d.o}/${yo}`,ya=Rx[k]?.[d.o]?.[yo]===d.e;eligiendo='';vista();red.poner(base()+p,ya?null:d.e).catch(()=>fallo('No se pudo guardar la reacción.'))},
votar:()=>red.poner(base()+`objeciones/${k}/${d.o}/v/${yo}`,d.v==='1').catch(()=>{})})[d.a]?.()});

// Llega desde el link (#sala-CODIGO) o desde el botón "Jugar con amigos"
const mostrar=c=>{R.hidden=false;if(entrado&&(!c||c===cod)){hash('#sala-'+cod);vista();return}
if(c&&c!==cod){if(entrado)salir();pedido=c;const a=memoria('draco:apodo');if(a&&memoria('draco:sala')===c){entrarSala(c,a);return}}else pedido='';vista()};
return{R,mostrar,ocultar:()=>{R.hidden=true;$('charla').hidden=true},cargar(){vista()},estado:()=>null,
comentar:async(t,n)=>{const u=await red.entrar();await red.poner(`comentarios/${u}/${Date.now().toString(36)}`,{t,n:n||'',f:red.TS})}};
};
}
