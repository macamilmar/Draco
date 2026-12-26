// Tuttos Fructis (tutti fruti). No usa motor.js, que es solo para los juegos de mapa.
// Temas: [código, nombre, ideas para las pistas separadas por "|", opciones]. Opción art: el artículo también puede dar la letra ("La Plata" vale para la L y para la P).
{
const A={art:1};
const paises=()=>CONTINENTES.flatMap(c=>c[2].map(p=>p[1])),ciudades=()=>CIUDADES.flatMap(c=>c[2].map(p=>p[1]));
window.TEMAS_CASA=[
['mundo','Mapa mundi',()=>[...paises(),...ciudades()],A],
['viejos','Nombres de viejos','Adalberto|Beba|Coco|Delia|Elvira|Francisca|Gumersindo|Haydée|Irma|Juan Carlos|Lidia|Mirta|Norma|Osvaldo|Porota|Quique|Raúl|Susana|Tito|Ubaldo|Víctor Hugo|Zulema'],
['hippies','Nombres de hippies','Amapola|Brisa|Cielo|Duna|Estrella|Fénix|Gaia|Hoja|Indio|Jade|Luna|Mar|Nube|Océano|Paz|Quimey|Río|Sol|Tierra|Uma|Violeta|Zafiro'],
['famosos-sexo','Famosos con los que tendrías sexo','',{empuje:['un actor argentino','alguien que canta','alguien que juega al fútbol','alguien de una serie que viste hace poco','alguien de la tele de los 90','alguien que conduce un programa','tu amor imposible de la adolescencia']}],
['argentino','Típico argentino','Asado|Bidet|Chimichurri|Dulce de leche|Empanadas|Fernet|Gauchito Gil|Hacer cola|Inflación|Juntada|Llegar tarde|Mate|Ñoquis del 29|Obelisco|Putear al árbitro|Quejarse|Ruta 2|Sobremesa|Truco|Uvasal|Viveza criolla|Zapatillas colgadas del cable'],
['dedo','Lo que gritarías si te chocás el dedo chiquito','¡Ay!|¡Boludo!|¡Carajo!|¡Dios mío!|¡Esta mesa de mierda!|¡Fuck!|¡Guacho!|¡Hijo de mil!|¡Imbécil!|¡Justo ahí!|¡La puta madre!|¡Me muero!|¡No!|¡Otra vez!|¡Pero la puta!|¡Quién puso esto!|¡Reventé!|¡Sillón del orto!|¡Te odio, mueble!|¡Uh, la madre!|¡Voy a llorar!|¡Zarpado dolor!',A],
['tachero','Cosas que dice un tachero','Acá antes era todo campo|Bajo por Corrientes|Cómo está el tránsito|Dónde la llevo|Este país no tiene arreglo|Fútbol era el de antes|Gente loca hay en la calle|Hoy no se puede circular|Imposible por Libertador|Justo me agarró el semáforo|Le conviene por la autopista|Mire ese cómo maneja|No tengo cambio|Otro piquete|Por dónde quiere que vaya|Qué calor, ¿no?|Recién llevé a un famoso|Subió todo|Tengo una hija de su edad|Usted qué opina|Voy para el otro lado|Zona fea esta',A],
['tia','Frases de tía en Navidad','Ay, qué flaca estás|Brindemos ahora|Comé un poco más|Dejá, yo lavo|El vitel toné me salió seco|Falta el hielo|Guarda con los corchos|Hay más ensalada rusa|Igual a tu madre|Justo son las doce|Llevate un táper|Mirá cómo creciste|No me quiero poner a llorar|Otra copita y basta|Para cuándo el novio|Quién quiere pan dulce|Rico todo, ¿no?|Sacate una foto con el abuelo|Te acordás de mí|Un turroncito más|Vengan a la mesa|Ziploc no tenés, ¿no?',A],
['subte','Cosas que se venden en el subte','Auriculares|Biromes|Chocolates|Destornilladores|Estampitas|Fundas para la SUBE|Garrapiñadas|Hilo y aguja|Imanes|Juguitos|Linternas|Medias|Naipes|Origami|Pañuelitos|Quitamanchas|Resaltadores|Sahumerios|Turrones|Útiles escolares|Vinchas|Zoquetes'],
['indie','Nombre de banda indie','Ansiedad Tropical|Bicis Rotas|Club del Desvelo|Domingo Eléctrico|El Verano Pasado|Fantasmas del Oeste|Gatos en la Terraza|Helado de Pomelo|Invierno Digital|Jardín Mental|Los Primos Lejanos|Microondas|Niños Astronauta|Otoño en Boedo|Perros Azules|Quiosco Lunar|Refugio Antisocial|Siesta Violenta|Tía Marta|Un Planeta Chiquito|Viaje a Ningún Lado|Zapatos Mojados',A],
['chacagiales','Cosas de Chacagiales','Alquiler imposible|Bar de vermú|Cementerio|Diseñador gráfico|Estación Lacroze|Flat white|Galería de arte|Huerta en el balcón|Infusiones raras|Jazz en vinilo|Local a la calle con plantas|Masa madre|Natural wine|Ollas de barro|Perro con pañuelo|Queso de autor|Ropa vintage|Sifón de diseño|Taller de cerámica|Una lista de espera para cenar|Vino naranja|Zapatillas blancas'],
['regalo','Peor regalo de cumpleaños','Agenda del año pasado|Balanza|Calzón tres talles más chico|Desodorante|Escobilla del baño|Foto enmarcada de tu ex|Gillette|Hilo dental|Imán de una pizzería|Jabón de hotel|Libro de autoayuda|Medias usadas|Nada|Osito que canta|Plancha|Quitaesmalte|Rallador de queso|Set de repasadores|Taza de otra empresa|Un abrazo|Vela sin olor|Zapallo'],
['verano','Cosas de verano','Aire acondicionado|Bikini|Churros|Damajuana de clericó|Escote quemado|Factor 50|Granizado|Helado|Insolación|Jarra de tereré|Lona|Mosquitos|Noches largas|Ojotas|Pileta|Quincho|Reposera|Sandía|Transpiración|Uvas frías|Ventilador|Zancudos'],
['invierno','Cosas de invierno','Abrigo|Bufanda|Chocolate caliente|Días cortos|Estufa|Frazada|Guantes|Humedad|Ibuprofeno|Jengibre|Locro|Mocos|Nieve|Olla de guiso|Polera|Quinotos|Resfrío|Sopa|Té|Una serie en la cama|Vapor en el vidrio|Zapatillas mojadas'],
['amiga','Objetos que encontrás en la casa de tu amiga','Almohadones|Bombilla|Cargador roto|Difusor|Espejo gigante|Fernet abierto|Gomitas de pelo|Hornito de esencias|Imanes en la heladera|Jarrón sin flores|Labiales|Mazo de tarot|Notebook vieja|Ovillo de lana|Planta medio muerta|Quitapelusas|Ropa en la silla|Satisfyer|Tupper ajeno|Un gato|Velas|Zapatos que son tuyos'],
['palermo','Cosas de Palermo','Avocado toast|Brunch|Coworking|DJ en una vinería|Estacionar imposible|Food truck|Gin tonic de autor|Hamburguesa de quince lucas|Instagramers|Jogging carísimo|Local de velas|Matcha|Nómades digitales|Outlet|Perros con ropa|Quedarse sin mesa|Rooftop|Speakeasy|Turistas|Un yanqui pidiendo indicaciones|Vermutería|Zapaterías'],
['conurbano','Cosas de conurbano','Asado en la vereda|Bondi que tarda una hora|Calle de tierra|Domingo de pileta de lona|Esquina con kiosco|Feria|Gomería abierta 24 horas|Heladera en el patio|Inflable de cumpleaños|Juntada en la puerta|Losa sin terminar|Moto|Nafta fiada|Olor a choripán|Parlante al palo|Quinta|Remisería|Sociedad de fomento|Terreno al fondo|Un perro en el techo|Vecina que sabe todo|Zanja'],
['chino','Cosas que vende un chino','Aceite|Bizcochitos|Caramelos de vuelto|Detergente|Encendedor|Fideos|Galletitas|Huevos|Insecticida|Jabón en polvo|Leche|Mayonesa|Nesquik|Oreos|Papel higiénico|Queso cremoso|Rollo de cocina|Sal fina|Tomate en lata|Uvas|Vino en cajita|Zanahorias'],
['redflags','Red flags','Aplaude cuando aterriza el avión|Bardea a los mozos|Comparte cuenta con la ex|Dice que no cree en la terapia|Es influencer de cripto|Fuma en la cama|Ghostea|Habla mal de todas sus ex|Interrumpe todo el tiempo|Juega a la Play en tu cumpleaños|Llega siempre tarde|Miente en la edad|No tiene amigos|Odia a los perros|Pide volver a dividir la cuenta|Quiere conocer a tu vieja el primer día|Revisa tu celular|Se corta las uñas en la mesa|Tiene el colchón en el piso|Usa crocs en una cita|Vive en lo de la ex|Zapatea cuando se enoja',A],
['echar','Lo que decís para que se vaya de tu casa','Ahora viene mi vieja|Bueno, che|Cerró el portero, apurate|Debés estar cansado|Entro temprano mañana|Fue un gusto|Gracias por venir|Hay paro de colectivos en un rato|Imaginate que madrugo|Justo me iba a bañar|Llamo un Uber para vos|Me duele la cabeza|No hay más birra|Olvidé que tenía médico|Pasame tu campera, te la busco|Qué tarde se hizo|Recién me avisan que cortan el agua|Se largan a fumigar|Tengo que lavar el pelo|Uh, mirá la hora|Vamos yendo|Zafaste de lavar los platos, andá',A],
['quini','Lo que harías si te ganás el Quini','Abrir un bar|Bloquear a todos|Comprar una casa|Dejar el laburo|Esconder la guita|Festejar un mes|Gritar|Hacerme el boludo|Irme a la mierda|Jubilar a mi vieja|Llorar|Mudarme|No contarle a nadie|Operarme|Pagar la tarjeta|Quemar el uniforme|Renunciar por mail|Salir a comer todas las noches|Tomar champán en la bañera|Usar taxi siempre|Viajar por el mundo|Zarpar en un crucero',A],
['quince','Cosas de cumpleaños de 15','Album de firmas|Barra de tragos sin alcohol|Carnaval carioca|Disc jockey|Entrada triunfal|Fotos con vestido en Puerto Madero|Globos|Humo en la pista|Invitaciones|Jopo con gel|Lentejuelas|Mesa dulce|Novio de la prima|Ojeras|Primo borracho|Quince velas|Remeras del egreso|Souvenirs|Tacos en la mano|Un video con fotos de bebé|Vals|Zapatos nuevos'],
['telo','Cosas que hay en un telo','Acrílico rojo|Bata|Cama redonda|Ducha doble|Espejo en el techo|Forros|Gaseosa carísima|Hidromasaje|Iluminación azul|Jabón chiquito|Luces de neón|Minibar|Número de habitación|Olor a desodorante de ambiente|Pantuflas descartables|Queja del vecino|Radio que no se apaga|Sillón raro|Teléfono con conserje|Un turno de tres horas|Ventana que no abre|Zócalo con luz'],
['remiseria','Nombre de remisería','Avenida|Bonanza|Camino Real|Don Tito|El Rayo|Flash|Gran Oeste|Hermanos Pérez|Imperial|JR|La Estrella|Mi Barrio|Nuevo Milenio|Oasis|Punto y Coma|Quilmes Car|Rápido y Seguro|San Cayetano|Tu Destino|Unión|Vía Libre|Zona Sur',A],
['astrologa','Cosas que dice una astróloga','Ascendente en Escorpio, claro|Bajá un cambio, hay luna llena|Cuidado con Mercurio|Dejá fluir|Es muy de Géminis lo tuyo|Fijate tu carta natal|Géminis no te conviene|Hora exacta de nacimiento|Integrá tu sombra|Júpiter te acompaña|Luna en Cáncer, por eso llorás|Mercurio está retrógrado|No firmes nada hasta el martes|Oportunidades en casa diez|Plutón vino a transformar|Quirón es tu herida|Retorno de Saturno|Sos muy agua|Todo es energía|Urano te sacude|Venus te sonríe|Zodíaco no es destino',A],
['costa','Cosas de la Costa en enero','Alfajores|Barrenador|Cola para el churro|Dos horas de peaje|Edificio sin ascensor|Fichines|Guardavidas|Havanna|Impuesto a la carpa|Juego de paleta|Lobos marinos|Medusas|Nublado toda la quincena|Obras de teatro de revista|Peatonal|Quemaduras|Rabas|Sombrilla que se vuela|Tejo|Una semana de lluvia|Viento|Zapatillas con arena'],
['comodin','Poné lo que se te cante el orto*','Ananá|Bombacha|Culo|Dragón|Escobillón|Flan|Garrapata|Hamaca|Iguana|Jeringoso|Lagaña|Milanesa|Napoleón|Ornitorrinco|Pantufla|Quilombo|Rinoceronte|Sobaco|Tortuga|Urraca|Verruga|Zapallo',{art:1,nota:'* Vale cualquier cosa, mientras empiece con la letra.'}]];
window.TEMAS_CLASICOS=[
['nombres','Nombres','Ana|Bruno|Carla|Diego|Elena|Federico|Gabriela|Hugo|Inés|Julia|Laura|Martín|Natalia|Olivia|Pablo|Quimey|Rocío|Sofía|Tomás|Úrsula|Valentina|Zoe'],
['paises','Países',paises],
['ciudades','Ciudades',ciudades,A],
['animales','Animales','Araña|Ballena|Caballo|Delfín|Elefante|Foca|Gato|Hipopótamo|Iguana|Jirafa|León|Mono|Nutria|Oso|Perro|Quirquincho|Rana|Serpiente|Tigre|Urraca|Vaca|Zorro'],
['comidas','Comidas','Arroz con pollo|Budín|Canelones|Dulce de batata|Empanadas|Flan|Guiso|Hamburguesa|Integral de avena|Jamón|Lasaña|Milanesa|Ñoquis|Omelette|Pizza|Queso y dulce|Ravioles|Sopa|Tarta|Untable de palta|Vitel toné|Zapallitos rellenos'],
['frutas','Frutas y verduras','Ananá|Banana|Cebolla|Durazno|Espinaca|Frutilla|Granada|Higo|Hinojo|Jengibre|Limón|Manzana|Naranja|Olivas|Pera|Quinoto|Rúcula|Sandía|Tomate|Uva|Verdeo|Zanahoria'],
['colores','Colores','Azul|Blanco|Celeste|Dorado|Esmeralda|Fucsia|Gris|Hueso|Índigo|Jade|Lila|Marrón|Negro|Ocre|Púrpura|Rojo|Salmón|Turquesa|Uva|Verde|Zafiro'],
['objetos','Objetos','Anillo|Botella|Cuchara|Dado|Escoba|Florero|Goma|Hamaca|Imán|Jarra|Lámpara|Mesa|Navaja|Olla|Paraguas|Quitamanchas|Reloj|Silla|Tijera|Uniforme|Vaso|Zapato'],
['profesiones','Profesiones','Abogada|Bombero|Carpintera|Dentista|Electricista|Fotógrafa|Gasista|Herrero|Ingeniera|Jardinero|Locutora|Médica|Notaria|Oftalmólogo|Plomero|Química|Repostera|Sastre|Traductora|Urólogo|Veterinaria|Zapatero'],
['marcas','Marcas','Adidas|Bagley|Coca-Cola|Danone|Exquisita|Ford|Gillette|Havanna|Ibupirac|Jorgito|La Serenísima|Manaos|Nike|Oreo|Pepsi|Quilmes|Renault|Sancor|Topper|Ultracomb|Villavicencio|Zara',A],
['pelis','Películas y series','Avatar|Barbie|Casablanca|Duna|El secreto de sus ojos|Friends|Gladiador|Hechizada|Interestelar|Jurassic Park|Los simuladores|Matrix|Nueve reinas|Okupas|Psicosis|Querido Frankenstein|Relatos salvajes|Shrek|Titanic|Up|Volver al futuro|Zoolander',A],
['famosos','Famosos','Araceli González|Batistuta|Charly García|Darín|Einstein|Fito Páez|Gardel|Homero Manzi|Isabel Allende|Julio Bocca|Lali Espósito|Messi|Natalia Oreiro|Olmedo|Picasso|Quino|Riquelme|Susana Giménez|Tini|Usain Bolt|Van Gogh|Zidane'],
['deportes','Deportes','Atletismo|Básquet|Ciclismo|Dardos|Esgrima|Fútbol|Golf|Hockey|Ironman|Judo|Lucha|Maratón|Natación|Optimist|Patín|Quidditch|Rugby|Surf|Tenis|Ultramaratón|Vóley|Zambullida'],
['cuerpo','Partes del cuerpo','Antebrazo|Boca|Codo|Dedo|Espalda|Frente|Garganta|Hombro|Intestino|Juanete|Lengua|Mano|Nariz|Oreja|Pierna|Quijada|Rodilla|Sien|Tobillo|Uña|Vientre|Zona lumbar'],
['ropa','Ropa','Abrigo|Buzo|Campera|Delantal|Enterito|Falda|Gorro|Hawaiana|Impermeable|Jean|Lencería|Medias|Náuticos|Overol|Pantalón|Quimono|Remera|Saco|Tapado|Uniforme|Vestido|Zapatillas']];
window.LETRAS_TUTTOS=[...'ABCDEFGHIJLMNOPQRSTUVZ'];

// ---------- reglas ----------
const norm=t=>String(t||'').toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g,'');
const sinArticulo=t=>{const p=String(t||'').replace(/^[^\p{L}\d]+/u,'');return p.replace(/^(el|la|los|las|un|una|unos|unas)\s+(?=[^\p{L}\d]*[\p{L}\d])/iu,'')};
const valeLetra=(t,l,art)=>{const k=norm(sinArticulo(t)),c=l.toLowerCase();return norm(t).length>1&&(k[0]===c||!!art&&norm(t)[0]===c)};
// 0 si está vacía, no empieza con la letra o se anuló; 5 si se repite; 10 si es única. "otras" son las respuestas de los demás jugadores a cada tema.
const puntuar=(temas,l,resp,anul=[],otras=[])=>{const ok=temas.map((t,i)=>!anul.includes(i)&&valeLetra(resp[i],l,t.art)),k=resp.map(x=>norm(sinArticulo(x)));
return temas.map((t,i)=>!ok[i]?0:temas.some((_,j)=>j!==i&&ok[j]&&k[j]===k[i])||(otras[i]||[]).some(x=>norm(sinArticulo(x))===k[i])?5:10)};
window.REGLAS_TUTTOS={norm,sinArticulo,valeLetra,puntuar};

window.crearTuttos=({ID,CLAVE,NOMBRE,FRASES,AMIGOS,alCambiar})=>{
const PISTAS_MAX=5,MIN=5,esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const R=document.createElement('div');R.hidden=true;R.className='pantalla tuttos';
R.innerHTML=`<style>
.tuttos .barra .fila+.fila{padding-top:4px}
.tuttos .capital{flex:none;display:grid;place-items:center;width:56px;height:56px;background:var(--verde);border:2px solid var(--tinta);outline:3px solid var(--oro);outline-offset:-6px;color:#fdf5df;font:700 38px/1 Almendra,serif}
.tuttos .avance{flex:1;font-size:19px;font-weight:700}
.tuttos .cuerpo{padding-top:20px}
.tuttos .cuerpo h2{font-size:34px}.tuttos .cuerpo h3{font-size:27px;margin-top:24px}
.tuttos .ajustes{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,270px),1fr));gap:4px 28px;margin-top:12px}
.tuttos .ajuste{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:60px;border-bottom:1px solid #2c1d1255;font-weight:700}
.tuttos .paso{display:flex;align-items:center;gap:8px}.tuttos .paso b{min-width:52px;text-align:center;font-size:21px;white-space:nowrap}
.tuttos .paso button{width:46px;height:46px;font:700 25px/1 Alegreya,serif;background:#fdf5df;border:2px solid var(--tinta);border-radius:50%;cursor:pointer}.tuttos .paso button:disabled{opacity:.35;cursor:default}
.tuttos .temas{display:flex;flex-wrap:wrap;gap:9px;margin-top:12px}
.tuttos .tema{min-height:44px;padding:6px 14px;text-align:left;line-height:1.2;background:#fdf5df;border:2px solid var(--tinta);border-radius:4px;font:700 18px/1.2 Almendra,serif;cursor:pointer}
.tuttos .tema[aria-pressed=true]{background:var(--verde);color:#fff9e8;box-shadow:inset 0 0 0 2px var(--oro)}
.tuttos .propio{display:inline-flex}.tuttos .propio .tema{border-radius:4px 0 0 4px}.tuttos .propio .quitar{width:44px;border:2px solid var(--tinta);border-left:0;border-radius:0 4px 4px 0;background:var(--perg2);font-size:22px;cursor:pointer}
.tuttos details>summary{display:flex;align-items:center;min-height:48px;margin-top:16px;font:400 27px/1.05 "Pirata One",serif;cursor:pointer}
.tuttos .sumar{display:flex;gap:10px;margin-top:12px;max-width:520px}
.tuttos .campo{flex:1;width:100%;min-height:50px;background:#fffaf0;color:var(--tinta);border:2px solid var(--tinta);border-radius:3px;padding:4px 14px;font:700 19px Almendra,serif}
.tuttos .campo::placeholder{color:#6d5638;font-weight:400;opacity:1}
.tuttos .salida{position:sticky;bottom:0;z-index:4;margin-top:24px;padding:10px 0 14px;background:var(--perg);border-top:3px solid var(--oro)}
.tuttos .salida p{margin-bottom:8px;line-height:1.3}
.tuttos .amigar{display:inline-flex;align-items:center;text-decoration:none}
.tuttos .centro{max-width:440px;margin:10px auto 0;text-align:center}
.tuttos .giro{display:grid;place-items:center;width:min(68vw,260px);aspect-ratio:1;margin:18px auto 22px;background:var(--verde);border:4px solid var(--tinta);outline:5px solid var(--oro);outline-offset:-14px;color:#fdf5df;font:700 min(42vw,160px)/1 Almendra,serif}
.tuttos .ele{font-family:Almendra,serif;font-weight:700}
.tuttos .giro.quieta{background:var(--berm)}
.tuttos .casilleros{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,330px),1fr));gap:16px 24px}
.tuttos .casillero label{display:block;margin-bottom:4px;font-weight:700;line-height:1.25}
.tuttos .casillero .campo{display:block;scroll-margin:190px 0 90px}
.tuttos .casillero.bien .campo{border-color:var(--verde);box-shadow:inset 0 0 0 1px var(--verde)}
.tuttos .casillero.mal .campo{border-color:var(--berm);box-shadow:inset 0 0 0 1px var(--berm)}
.tuttos .casillero small{display:block;font-size:15px;line-height:1.3;margin-top:3px}.tuttos .casillero small:empty{display:none}.tuttos .casillero .ojo{color:#a3200c}
.tuttos .nota{margin-top:14px;font-size:16px}
.tuttos .par{justify-content:flex-start;margin-top:20px}.tuttos .centro .par{justify-content:center}
.tuttos .planilla{list-style:none;margin:14px 0 0;padding:0}
.tuttos .planilla li{display:grid;grid-template-columns:1fr auto auto;gap:4px 12px;align-items:center;padding:9px 0;border-bottom:1px solid #2c1d1255;line-height:1.25}
.tuttos .planilla span{display:block;font-size:16px}.tuttos .planilla strong{font:700 20px/1.2 Almendra,serif;overflow-wrap:anywhere}
.tuttos .planilla em{font-style:normal;color:#a3200c}.tuttos .planilla b{font-size:23px;min-width:32px;text-align:right}
.tuttos .anular{min-width:82px;min-height:44px;background:none;border:2px solid var(--tinta);border-radius:4px;cursor:pointer}
.tuttos .anulada strong{text-decoration:line-through;opacity:.65}
.tuttos .total{font:400 60px/1 "Pirata One",serif;color:var(--berm);margin:8px 0}
.tuttos .rollo li{flex:1 1 100%;overflow-wrap:anywhere}.tuttos .rollo li small{font:400 15px Alegreya,serif;display:block}
</style>
<div class="barra"><div class="w"><div class="fila"><h1>${NOMBRE}</h1><a class="volver" href="#libro">Volver al libro</a></div>
<div class="fila enjuego" hidden><span class="capital"></span><span class="avance"></span>
<div class="reloj"><svg viewBox="0 0 30 46" aria-hidden="true"><defs><clipPath id="ar-${ID}"><rect class="ar1" x="0" y="10" width="30" height="13"/></clipPath><clipPath id="ab-${ID}"><rect class="ab1" x="0" y="42" width="30" height="0"/></clipPath></defs><path d="M5 5H25C25 16 17 19 17 23S25 30 25 41H5C5 30 13 27 13 23S5 16 5 5z" fill="#cfe0e4"/><g fill="#c23a22"><path clip-path="url(#ar-${ID})" d="M7 8H23C23 16 16 19 15 23C14 19 7 16 7 8z"/><path clip-path="url(#ab-${ID})" d="M6 41C7 30 13 28 15 25C17 28 23 30 24 41z"/></g><path d="M2 4H28M2 42H28" stroke="#e6b63c" stroke-width="5" stroke-linecap="round"/></svg><span class="hora"></span></div></div>
<div class="fila dato enjuego" hidden><span class="aviso" role="status" style="text-align:left"></span><button class="pista" type="button"></button></div></div></div>
<main class="w"><div class="cuerpo"></div><div class="mando"><div class="dragon"></div><h2 class="frase"></h2></div><div class="rollos" hidden></div></main><div class="vina"></div>`;
document.body.append(R);const $=c=>R.querySelector('.'+c);
$('dragon').append(document.querySelector('.tapa .mini').cloneNode(true));const dragon=$('dragon').firstChild;

// ---------- estado ----------
// Fases: inicio (armado) | letra | juego | pausa | ronda | fin
const FABRICA=[...TEMAS_CASA,...TEMAS_CLASICOS],azar=l=>l[Math.random()*l.length|0];
const mezclar=l=>{const a=[...l];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
let cfg={n:7,letras:5,min:3,elegidos:[],propios:[]},recs={},S={fase:'inicio'},fin=0,giro=0,seguro=false,borrador='';
const tema=id=>{const f=FABRICA.find(t=>t[0]===id);if(f)return{id,n:f[1],art:f[3]?.art?1:0};const p=cfg.propios.find(t=>t.id===id);return p&&{id,n:p.n,art:1}};
const foto=()=>({...S,resta:S.fase==='juego'?Math.max(0,fin-Date.now()):S.resta});
const guardar=()=>{try{localStorage.setItem(CLAVE,JSON.stringify({cfg,recs,S:foto()}))}catch{}};
const mmss=ms=>{const s=Math.ceil(ms/1000);return String(s/60|0).padStart(2,'0')+':'+String(s%60).padStart(2,'0')};
const plural=(n,a,b)=>`${n} ${n===1?a:b}`,suma=l=>l.reduce((a,b)=>a+b,0);
const pts=h=>puntuar(S.temas,h.l,h.resp,h.anul),hecho=()=>suma((S.hechas||[]).map(h=>suma(pts(h)))),maximo=()=>S.temas.length*S.letras*10;
const nivel=k=>[.1,.3,.5,.7,.9].filter(x=>k>=x).length;
const pintarDragon=()=>{const k=S.temas?(hecho()+(S.fase==='juego'?suma(puntuar(S.temas,S.l,S.resp)):0))/maximo():0,d=nivel(k);dragon.dataset.d=d;$('frase').textContent=FRASES[d]};
const mejor=()=>Object.values(recs).sort((a,b)=>b.p-a.p)[0];
const libro=()=>{const m=mejor();alCambiar({fase:S.fase==='letra'||S.fase==='ronda'?'juego':S.fase,texto:m?`Tu récord: ${m.p} puntos (${m.n} casilleros, ${plural(m.letras,'letra','letras')})`:'',d:m?[50,120,200,300,450].filter(x=>m.p>=x).length:0})};

// ---------- armado ----------
const todos=()=>[...FABRICA.map(t=>t[0]),...cfg.propios.map(t=>t.id)];
const ficha=(id,n)=>`<button type="button" class="tema" data-t="${esc(id)}" aria-pressed="${cfg.elegidos.includes(id)}">${esc(n)}</button>`;
const paso=(k,t,v,lo,hi)=>`<div class="ajuste"><span>${t}</span><span class="paso"><button type="button" data-k="${k}" data-d="-1" aria-label="${t}: menos" ${lo?'disabled':''}>−</button><b>${v}</b><button type="button" data-k="${k}" data-d="1" aria-label="${t}: más" ${hi?'disabled':''}>+</button></span></div>`;
const TIEMPOS=[1,2,3,5,8];
const ajustes=()=>paso('n','Casilleros por letra',cfg.n,cfg.n<=Math.max(MIN,cfg.elegidos.length),cfg.n>=todos().length)+paso('letras','Letras en la partida',cfg.letras,cfg.letras<=1,cfg.letras>=LETRAS_TUTTOS.length)+paso('min','Tiempo por letra',cfg.min+' min',cfg.min<=TIEMPOS[0],cfg.min>=TIEMPOS.at(-1));
const resumen=()=>{const e=cfg.elegidos.length,f=cfg.n-e;return !e?`No elegiste temas: los ${cfg.n} salen al azar.`:f?`Elegiste ${plural(e,'tema','temas')}. ${f===1?'El que falta sale':`Los ${f} que faltan salen`} al azar.`:`Elegiste los ${e} temas.`};
const fichas=()=>{$('dacasa').innerHTML=TEMAS_CASA.map(t=>ficha(t[0],t[1])).join('');$('clasicos').innerHTML=TEMAS_CLASICOS.map(t=>ficha(t[0],t[1])).join('');
$('propios').innerHTML=cfg.propios.map(t=>`<span class="propio">${ficha(t.id,t.n)}<button type="button" class="quitar" data-q="${esc(t.id)}" aria-label="Borrar ${esc(t.n)}">×</button></span>`).join('')};
const refrescar=()=>{$('ajustes').innerHTML=ajustes();$('resumen').textContent=resumen();R.querySelectorAll('[data-t]').forEach(b=>b.setAttribute('aria-pressed',cfg.elegidos.includes(b.dataset.t)));guardar()};
const armado=()=>{const m=mejor();$('cuerpo').innerHTML=`<h2>Armá tu partida</h2><p>Frená la letra y llená todos los casilleros antes de que se vacíe el reloj. Cada palabra única suma 10, las repetidas 5 y las vacías 0.${m?` <b>Tu récord: ${m.p} puntos.</b>`:''}</p>
<div class="ajustes"></div><h3>Temas de la casa</h3><div class="temas dacasa"></div><p class="nota">* Vale cualquier cosa, mientras empiece con la letra.</p>
<details><summary>Los clásicos de siempre</summary><div class="temas clasicos"></div></details>
<h3>Los tuyos</h3><div class="temas propios"></div><form class="sumar"><input class="campo nuevo" id="tuttos-tema" maxlength="60" autocomplete="off" aria-label="Escribí un tema nuevo" placeholder="Escribí un tema"><button class="sec">Agregar</button></form><p class="nota avisotema" role="status"></p>
<div class="salida"><p class="resumen" role="status"></p><div class="par" style="margin:0"><button type="button" class="boton empezar">Empezar</button><button type="button" class="sec sorpresa">Sorprendeme</button><a class="sec amigar" ${window.crearAmigos?'href="#tuttos-amigos"':`href="${AMIGOS}#tuttos-amigos" target="_blank" rel="noopener"`}>Jugar con amigos</a></div></div>`;
fichas();refrescar();$('nuevo').value=borrador;$('nuevo').oninput=e=>borrador=e.target.value;
$('sumar').onsubmit=e=>{e.preventDefault();const n=$('nuevo').value.trim().replace(/\s+/g,' ');if(norm(n).length<2)return;
const ya=todos().map(tema).find(t=>norm(t.n)===norm(n));if(!ya)cfg.propios.push({id:'x-'+norm(n),n});const id=ya?ya.id:'x-'+norm(n);
if(!cfg.elegidos.includes(id))cfg.elegidos.push(id);cfg.n=Math.max(cfg.n,cfg.elegidos.length);borrador='';$('nuevo').value='';$('avisotema').textContent=ya?`"${ya.n}" ya estaba, lo dejé elegido.`:`Agregaste "${n}".`;fichas();refrescar()};
$('sorpresa').onclick=()=>{cfg.elegidos=mezclar(todos()).slice(0,cfg.n);refrescar()};
$('empezar').onclick=empezar};
R.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||S.fase!=='inicio')return;
if(b.dataset.t){const i=cfg.elegidos.indexOf(b.dataset.t);i<0?cfg.elegidos.push(b.dataset.t):cfg.elegidos.splice(i,1);cfg.n=Math.max(cfg.n,cfg.elegidos.length);refrescar()}
else if(b.dataset.q){cfg.propios=cfg.propios.filter(t=>t.id!==b.dataset.q);cfg.elegidos=cfg.elegidos.filter(t=>t!==b.dataset.q);cfg.n=Math.min(cfg.n,todos().length);fichas();refrescar()}
else if(b.dataset.k){const k=b.dataset.k,d=+b.dataset.d;cfg[k]=k==='min'?TIEMPOS[TIEMPOS.indexOf(cfg.min)+d]??cfg.min:cfg[k]+d;refrescar();R.querySelector(`[data-k=${k}][data-d="${d}"]`)?.focus({preventScroll:true})}});

// ---------- partida ----------
const sorteo=()=>{const e=cfg.elegidos,resto=mezclar(todos().filter(t=>!e.includes(t))).slice(0,cfg.n-e.length),ids=[...e,...resto],orden=todos().filter(t=>ids.includes(t)&&t!=='comodin');if(ids.includes('comodin'))orden.push('comodin');return orden.map(tema)};
const empezar=()=>{S={fase:'letra',temas:sorteo(),letras:cfg.letras,dur:cfg.min*60000,hechas:[],quedan:PISTAS_MAX};vista();guardar();scrollTo(0,0)};
const pedirLetra=()=>{S={...S,fase:'letra',l:null};vista();guardar();scrollTo(0,0)};
const girar=()=>{const usadas=S.hechas.map(h=>h.l),l=mezclar(LETRAS_TUTTOS.filter(x=>!usadas.includes(x)));let i=0;
$('cuerpo').innerHTML=`<div class="centro"><h2>${S.letras>1?`Letra ${S.hechas.length+1} de ${S.letras}`:'La letra'}</h2><div class="giro" aria-hidden="true">${l[0]}</div><p class="dicho" role="status">El abecedario está girando.</p><div class="par"><button type="button" class="boton frenar">¡Frená!</button></div></div>`;
const g=$('giro'),b=$('frenar');clearInterval(giro);giro=setInterval(()=>{if(!R.hidden)g.textContent=l[i=(i+1)%l.length]},matchMedia('(prefers-reduced-motion:reduce)').matches?220:65);
b.onclick=()=>{if(giro){clearInterval(giro);giro=0;S.l=g.textContent;g.classList.add('quieta');window.AMBIENTE?.suena('sello');$('dicho').textContent=`Salió la ${S.l}. Tenés ${plural(S.dur/60000,'minuto','minutos')} para ${S.temas.length} casilleros.`;b.textContent=`Jugar con la ${S.l}`;guardar()}
else{S={...S,resp:S.temas.map(()=>''),ideas:{},resta:S.dur};correr();vista();guardar();scrollTo(0,0);$('casilleros').querySelector('input').focus({preventScroll:true})}}};
const correr=()=>{fin=Date.now()+S.resta;S.fase='juego';seguro=false;ultimo=0};
const pausar=()=>{if(S.fase!=='juego')return;S.resta=foto().resta;S.fase='pausa';seguro=false;vista();guardar()};
const seguir=()=>{correr();vista();guardar();scrollTo(0,0);(campos().find(x=>!x.value)||campos()[0]).focus({preventScroll:true})};
const cerrar=()=>{const r=foto().resta;S.hechas.push({l:S.l,resp:S.resp.map(x=>x.trim()),anul:[],resta:r});S.resta=r;S.motivo=r<=0?'tiempo':bien()===S.temas.length?'basta':'planto'};
const cerrarLetra=()=>{if(S.fase!=='juego')return;cerrar();seguro=false;S.fase='ronda';if(S.motivo==='basta')window.AMBIENTE?.suena('campana');document.activeElement?.blur?.();vista();guardar();libro();scrollTo(0,0)};
const terminar=()=>{S.fase='fin';const p=hecho(),k=[S.temas.length,S.letras,S.dur/60000].join('x'),entera=S.hechas.length===S.letras;S.entera=entera;S.nr=entera&&p>0&&(!recs[k]||p>recs[k].p);
if(S.nr)recs[k]={p,n:S.temas.length,letras:S.letras,min:S.dur/60000};S.recPrevio=recs[k]?.p||0;vista();window.AMBIENTE?.contar(R.querySelectorAll('.total'));guardar();libro();scrollTo(0,0)};

// ---------- casilleros ----------
let ultimo=0;const campos=()=>[...R.querySelectorAll('.casillero input')],bien=()=>S.resp.filter((x,i)=>valeLetra(x,S.l,S.temas[i].art)).length;
const revisar=(i,duro)=>{const c=R.querySelector(`.casillero[data-i="${i}"]`),x=S.resp[i].trim(),ok=valeLetra(x,S.l,S.temas[i].art),ya=c.classList.contains('mal');c.classList.toggle('bien',ok);
// Avisa recién al salir del casillero, para no retar a nadie mientras escribe "La..."
const mal=!!x&&!ok&&(duro||ya);c.classList.toggle('mal',mal);c.querySelector('.ojo').textContent=mal?(norm(x).length<2?'Muy cortita':`Tiene que empezar con ${S.l}`):''};
const avance=()=>{const n=bien(),t=S.temas.length;$('avance').textContent=`${n} de ${t}`;const b=$('basta');if(b){b.className=(n===t?'boton':'sec')+' basta';b.textContent=n===t?'¡Basta para mí!':seguro?'Sí, me planto':'Me planto'}pintarDragon()};
const jugar=()=>{const nota=S.temas.some(t=>t.id==='comodin');
$('cuerpo').innerHTML=`<div class="casilleros">${S.temas.map((t,i)=>`<div class="casillero" data-i="${i}"><label for="tuttos-${i}">${esc(t.n)}</label><input class="campo" id="tuttos-${i}" maxlength="80" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="${i<S.temas.length-1?'next':'done'}" placeholder="${S.l}…" value="${esc(S.resp[i])}"><small class="ojo"></small><small class="idea">${S.ideas[i]?`<b>Pista:</b> ${esc(S.ideas[i])}`:''}</small></div>`).join('')}</div>${nota?'<p class="nota">* Vale cualquier cosa, mientras empiece con la letra.</p>':''}<div class="par"><button type="button" class="sec basta"></button><button type="button" class="sec pausa">Pausar</button></div>`;
campos().forEach((x,i)=>{x.oninput=()=>{S.resp[i]=x.value;seguro=false;$('aviso').textContent='';revisar(i);avance();guardar()};x.onfocus=()=>ultimo=i;x.onblur=()=>{if(S.fase==='juego'&&x.isConnected)revisar(i,true)};
x.onkeydown=e=>{if(e.key!=='Enter')return;e.preventDefault();const l=campos(),s=[...l.slice(i+1),...l.slice(0,i)].find(y=>!y.value.trim());if(s)s.focus();else{revisar(i,true);x.blur();if(bien()===S.temas.length)$('basta').scrollIntoView({block:'center'})}};if(S.resp[i])revisar(i,true)});
$('basta').onclick=()=>{if(bien()<S.temas.length&&!seguro){seguro=true;$('aviso').textContent='Los vacíos valen 0. Tocá de nuevo para cerrar.';avance();return}cerrarLetra()};$('pausa').onclick=pausar;avance()};

// ---------- pistas ----------
// Igual que en los mapas: la primera mitad de cada palabra, y enteras las cortas
const molde=n=>n.split(' ').map(p=>{const l=[...p];return l.length<4?p:l.map((c,i)=>i<Math.ceil(l.length/2)?c:'·').join('')}).join(' ');
const idea=i=>{const f=FABRICA.find(t=>t[0]===S.temas[i].id);if(!f)return'';if(f[3]?.empuje)return`pensá en ${azar(f[3].empuje)}`;const l=(typeof f[2]==='function'?f[2]():f[2].split('|')).filter(x=>valeLetra(x,S.l,S.temas[i].art));return l.length?molde(azar(l)):''};
$('pista').addEventListener('mousedown',e=>e.preventDefault());
$('pista').onclick=()=>{if(S.fase!=='juego'||!S.quedan)return;const falta=i=>!S.ideas[i]&&!valeLetra(S.resp[i],S.l,S.temas[i].art),orden=[ultimo,...S.temas.map((_,i)=>i)];
let t='';const i=orden.find(i=>falta(i)&&(t=idea(i)));if(i==null){$('aviso').textContent='No tengo pistas para lo que te falta';return}
S.ideas[i]=t;S.quedan--;const c=R.querySelector(`.casillero[data-i="${i}"]`);c.querySelector('.idea').innerHTML=`<b>Pista:</b> ${esc(t)}`;$('aviso').textContent=i===ultimo?'':`Pista en "${S.temas[i].n}"`;if(i!==ultimo)c.querySelector('input').focus();botonPista();guardar()};
const botonPista=()=>{$('pista').disabled=!S.quedan;$('pista').textContent=S.quedan?`Pista (${S.quedan})`:'Sin pistas'};

// ---------- resultados ----------
const ronda=()=>{const h=S.hechas.at(-1),p=pts(h),ult=S.hechas.length===S.letras;
$('cuerpo').innerHTML=`<h2>${S.motivo==='tiempo'?'Se vació el reloj':S.motivo==='basta'?'¡Basta!':'Te plantaste'}: letra <span class="ele">${h.l}</span></h2><p>Sumaste <b>${suma(p)} de ${p.length*10}</b> puntos${S.letras>1?` y llevás ${hecho()} en total`:''}. Si una respuesta es muy trucha, anulala.</p>
<ul class="planilla">${S.temas.map((t,i)=>{const x=h.resp[i],an=h.anul.includes(i),v=valeLetra(x,h.l,t.art);return`<li class="${an?'anulada':''}"><div><span>${esc(t.n)}</span>${x?`<strong>${esc(x)}</strong>`:'<em>Vacío</em>'}${x&&!v?`<em> No empieza con ${h.l}</em>`:p[i]===5?'<em style="color:inherit"> Repetida</em>':''}</div><button type="button" class="anular" data-a="${i}" ${x&&v?'':'style="visibility:hidden"'} aria-label="${an?'Dar por buena':'Anular'}: ${esc(x)}">${an?'Vale':'Anular'}</button><b>${p[i]}</b></li>`}).join('')}</ul>
<div class="par"><button type="button" class="boton otra">${ult?'Ver el final':'Siguiente letra'}</button>${ult?'':`<button type="button" class="sec corta">${seguro?'Sí, terminar acá':'Terminar la partida'}</button>`}</div>`;
R.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const i=+b.dataset.a;h.anul=h.anul.includes(i)?h.anul.filter(x=>x!==i):[...h.anul,i];seguro=false;vista();guardar();R.querySelector(`[data-a="${i}"]`).focus({preventScroll:true})});
$('otra').onclick=()=>ult?terminar():pedirLetra();if($('corta'))$('corta').onclick=()=>{if(seguro){seguro=false;terminar()}else{seguro=true;vista()}}};
const lacre=`<svg class="lacre" viewBox="0 0 80 80" aria-hidden="true"><path d="M40 4C52 0 60 10 68 16C78 24 74 36 77 46C78 60 64 64 56 72C44 80 34 74 24 72C10 68 8 56 4 46C0 32 10 26 14 16C20 6 30 8 40 4z" fill="#a82a18" stroke="#2c1d12" stroke-width="2"/><circle cx="40" cy="40" r="25" fill="#c23a22" stroke="#7d1c0e" stroke-width="3"/><text x="40" y="54" text-anchor="middle" font-family="Pirata One" font-size="42" fill="#7d1c0e">D</text></svg>`;
const COLORES=['#74b583','#e8b548','#e57f60','#ad92cc','#66bdb6','#dd98a8'];
const final=()=>{const p=hecho(),g=PISTAS_MAX-S.quedan,m=S.temas.length*S.hechas.length*10;
$('cuerpo').innerHTML=`<div class="centro"><h2>${!S.entera?'Partida terminada antes':p===m?'¡Los llenaste todos!':'Fin de la partida'}</h2><p class="total">${p} puntos</p><p>De ${m} posibles, en ${plural(S.hechas.length,'letra','letras')}${g?` y con ${plural(g,'pista','pistas')}`:''}.<br>${S.nr?'<b>¡Es tu nuevo récord!</b>':!S.entera?'Solo cuentan para el récord las partidas completas.':S.recPrevio?`Tu récord con estos casilleros, letras y tiempo: ${S.recPrevio}.`:''}</p><div class="par"><button type="button" class="boton igual">Jugar de nuevo</button><button type="button" class="sec cambiar">Cambiar los temas</button>${window.AMBIENTE?.compartir(`🐉 Hice ${p} puntos de ${m} en Tuttos Fructis, con ${plural(S.hechas.length,'letra','letras')} y ${S.temas.length} casilleros.`)||''}</div></div>`;
$('igual').onclick=()=>{S={fase:'letra',temas:S.temas,letras:S.letras,dur:S.dur,hechas:[],quedan:PISTAS_MAX};vista();guardar();scrollTo(0,0)};$('cambiar').onclick=()=>{S={fase:'inicio'};vista();guardar();scrollTo(0,0)};
$('rollos').innerHTML=S.hechas.map((h,k)=>{const q=pts(h),si=S.temas.map((t,i)=>i).filter(i=>q[i]),no=S.temas.map((t,i)=>i).filter(i=>!q[i]);return`<section class="rollo${no.length?'':' lleno'}" style="--c:${COLORES[k%6]}"><header><h3>Letra <span class="ele">${h.l}</span></h3><b>${suma(q)} puntos</b></header><ul>${si.map(i=>`<li>${esc(h.resp[i])}<small>${esc(S.temas[i].n)}</small></li>`).join('')}</ul>${no.length?`<p class="falta">Te faltaron:</p><ul>${no.map(i=>`<li class="no">${esc(S.temas[i].n)}</li>`).join('')}</ul>`:`<p class="falta">¡Letra completa!</p>${lacre}`}</section>`}).join('')};
const descanso=()=>{$('cuerpo').innerHTML=`<div class="centro"><h2>En pausa</h2><p>Estás con la ${S.l}. Llenaste ${bien()} de ${S.temas.length} y te quedan ${mmss(S.resta)}.</p><div class="par"><button type="button" class="boton seguir">Seguir jugando</button><button type="button" class="sec dejar">${seguro?'Sí, terminar':'Terminar la partida'}</button></div></div>`;
$('seguir').onclick=seguir;$('dejar').onclick=()=>{if(!seguro){seguro=true;vista();return}seguro=false;cerrar();terminar()}};

const reloj=()=>{const r=foto().resta,k=Math.min(1,r/S.dur);$('hora').textContent=mmss(r);$('reloj').classList.toggle('poco',r<=20000);
$('ar1').setAttribute('y',8+15*(1-k));$('ar1').setAttribute('height',15*k);$('ab1').setAttribute('y',41-16*(1-k));$('ab1').setAttribute('height',16*(1-k))};
const vista=()=>{clearInterval(giro);giro=0;const f=S.fase,j=f==='juego';R.querySelectorAll('.enjuego').forEach(x=>x.hidden=!j);$('rollos').hidden=f!=='fin';$('aviso').textContent='';
if(j){$('capital').textContent=S.l;botonPista();reloj()}
({inicio:armado,letra:girar,juego:jugar,pausa:descanso,ronda,fin:final})[f]();pintarDragon()};
setInterval(()=>{if(S.fase==='juego'){reloj();if(fin<=Date.now())cerrarLetra()}},250);
document.addEventListener('visibilitychange',()=>{if(document.hidden)pausar()});addEventListener('pagehide',pausar);

const cargar=d=>{let g=null;try{g=JSON.parse(localStorage.getItem(CLAVE))}catch{}
const c=d?.cfg||g?.cfg;if(c&&Array.isArray(c.elegidos)){cfg={...cfg,...c};cfg.elegidos=cfg.elegidos.filter(tema);cfg.n=Math.max(MIN,cfg.elegidos.length,Math.min(cfg.n,todos().length));if(!TIEMPOS.includes(cfg.min))cfg.min=3}
for(const r of[g?.recs,d?.recs])for(const k in r||{})if(!recs[k]||r[k].p>recs[k].p)recs[k]=r[k];
const s=d?.S||g?.S;if(s&&Array.isArray(s.temas)&&s.temas.length){S=s;if(S.fase==='juego')S.fase='pausa'}vista();libro()};
return{R,partida:()=>({temas:sorteo(),letras:cfg.letras,dur:cfg.min*60000}),mostrar:()=>{R.hidden=false},ocultar:()=>{pausar();R.hidden=true;libro()},cargar,estado:()=>({cfg,recs,S:foto()})};
};
}
