// Vocabulario. Una línea por palabra:  inglés | español | emoji | etiquetas | clase (solo si hay dos pronunciaciones)
// Etiquetas: cog = se parece al español (cognado) · sign = cartel · fn = palabra gramatical (al principio solo se lee)
// La clase (VERB, NOUN, ADJ…) elige la pronunciación de las palabras que se escriben igual y suenan distinto:
//   «live | vivir | | | VERB» suena /lɪv/; sin clase sonaría /laɪv/ (en directo).
// La pronunciación de cada palabra (símbolos fonéticos) la calcula tools/make_pron.py y queda en js/data/pron.js.
// Estas son las palabras del primer viaje (los sonidos): salen en una lección en cuanto conoces todos sus sonidos.
import { audioKey, lettersOf, figurada, soundsOf } from '../core/text.js';
import { PRON } from './pron.js';
import { SOUNDS } from './sounds.js';

const RAW = `
tree | árbol | 🌳
green | verde | 🟢
tea | té | 🍵
cheese | queso | 🧀
sea | mar | 🌊
key | llave | 🔑
three | tres | 3️⃣
street | calle | 🛣️
sleep | dormir | 😴
eat | comer | 🍽️
meat | carne | 🥩
beach | playa | 🏖️
bee | abeja | 🐝
feet | pies | 🦶
leaf | hoja | 🍃
queen | reina | 👑
sheep | oveja | 🐑
people | gente | 👥
fish | pez, pescado | 🐟
ship | barco | 🚢
milk | leche | 🥛
six | seis | 6️⃣
big | grande | 🐘
sit | sentarse | 🪑
chicken | pollo | 🐔
kitchen | cocina | 🍳
pig | cerdo | 🐷
ring | anillo | 💍
bridge | puente | 🌉
city | ciudad | 🏙️
window | ventana | 🪟
sister | hermana | 👧
English | inglés | 🇬🇧
women | mujeres | 👭
busy | ocupado | 🐝
bed | cama | 🛏️
red | rojo | 🔴
egg | huevo | 🥚
ten | diez | 🔟
pen | bolígrafo | 🖊️
bread | pan | 🍞
head | cabeza | 🧠
friend | amigo | 🤝
lemon | limón | 🍋 | cog
breakfast | desayuno | 🥐
weather | tiempo (clima) | 🌦️
seven | siete | 7️⃣
cat | gato | 🐱
hat | sombrero | 🎩
bag | bolso, bolsa | 👜
apple | manzana | 🍎
black | negro | ⚫
man | hombre | 👨
hand | mano | ✋
map | mapa | 🗺️ | cog
taxi | taxi | 🚕 | cog
bank | banco | 🏦 | cog
family | familia | 👨‍👩‍👧 | cog
happy | feliz | 😀
rabbit | conejo | 🐰
camera | cámara | 📷 | cog
cup | taza | ☕
bus | autobús | 🚌 | cog
sun | sol | ☀️
duck | pato | 🦆
mother | madre | 👩
brother | hermano | 👦
money | dinero | 💰
one | uno | 1️⃣
love | amor | ❤️
butter | mantequilla | 🧈
number | número | 🔢 | cog
lunch | comida (de mediodía) | 🥪
umbrella | paraguas | ☂️
onion | cebolla | 🧅
young | joven | 🧒
car | coche | 🚗
star | estrella | ⭐
park | parque | 🏞️ | cog
father | padre | 👨
glass | vaso | 🥃
bath | bañera | 🛁
heart | corazón | 💖
garden | jardín | 🌷
banana | plátano | 🍌 | cog
tomato | tomate | 🍅 | cog
half | mitad | 🌗
dance | bailar | 💃
farm | granja | 🚜
arm | brazo | 💪
guitar | guitarra | 🎸 | cog
hot | caliente | 🔥
dog | perro | 🐶
box | caja | 📦
clock | reloj (de pared) | 🕰️
coffee | café | ☕ | cog
orange | naranja | 🍊
shop | tienda | 🏪
doctor | médico | 🩺 | cog
watch | reloj (de pulsera) | ⌚
hospital | hospital | 🏥 | cog
sock | calcetín | 🧦
frog | rana | 🐸
chocolate | chocolate | 🍫 | cog
song | canción | 🎵
door | puerta | 🚪
four | cuatro | 4️⃣
horse | caballo | 🐴
ball | pelota | ⚽
water | agua | 💧
small | pequeño | 🐜
daughter | hija | 👧
morning | mañana (primera parte del día) | 🌅
wall | pared | 🧱
fork | tenedor | 🍴
talk | hablar | 💬
walk | andar | 🚶
salt | sal | 🧂
sport | deporte | 🏅 | cog
book | libro | 📕
foot | pie | 🦶
good | bueno | 👍
cook | cocinar | 👨‍🍳
sugar | azúcar | 🍬
woman | mujer | 👩
wood | madera | 🪵
wolf | lobo | 🐺
look | mirar | 👀
full | lleno | 🈵
blue | azul | 🔵
moon | luna | 🌙
shoe | zapato | 👟
two | dos | 2️⃣
food | comida | 🍲
school | escuela | 🏫
spoon | cuchara | 🥄
juice | zumo | 🧃
fruit | fruta | 🍇 | cog
soup | sopa | 🍜 | cog
music | música | 🎶 | cog
new | nuevo | ✨
tooth | diente | 🦷
room | habitación | 🚪
teacher | profesor | 👩‍🏫
sofa | sofá | 🛋️ | cog
pizza | pizza | 🍕 | cog
problem | problema | ⚠️ | cog
computer | ordenador | 💻
police | policía | 👮 | cog
today | hoy | 📅
famous | famoso | 🌟 | cog
animal | animal | 🐾 | cog
colour | color | 🎨 | cog
picture | cuadro, foto | 🖼️
letter | carta | ✉️
summer | verano | 🏖️
winter | invierno | ⛄
dinner | cena | 🍽️
paper | papel | 📄 | cog
tiger | tigre | 🐯 | cog
river | río | 🏞️
bird | pájaro | 🐦
girl | chica, niña | 👧
shirt | camisa | 👔
work | trabajo | 💼
word | palabra | 🔤
world | mundo | 🌍
nurse | enfermera | 👩‍⚕️
first | primero | 🥇
thirty | treinta | 🔢
early | temprano | ⏰
learn | aprender | 📚
church | iglesia | ⛪
skirt | falda | 👗
burger | hamburguesa | 🍔
person | persona | 🧍 | cog
day | día | 🌞
name | nombre | 🏷️
train | tren | 🚆 | cog
rain | lluvia | 🌧️
cake | tarta | 🎂
eight | ocho | 8️⃣
table | mesa | 🍽️
plane | avión | ✈️
game | juego | 🎮
face | cara | 🙂
station | estación | 🚉 | cog
potato | patata | 🥔 | cog
baby | bebé | 👶 | cog
Spain | España | 🇪🇸
grey | gris | 🩶
time | tiempo, hora | ⏳
five | cinco | 5️⃣
nine | nueve | 9️⃣
night | noche | 🌃
light | luz | 💡
white | blanco | ⚪
eye | ojo | 👁️
ice | hielo | 🧊
bike | bici | 🚲
child | niño | 🧒
smile | sonrisa | 😊
knife | cuchillo | 🔪
rice | arroz | 🍚
wine | vino | 🍷
price | precio | 🏷️
write | escribir | ✍️
buy | comprar | 🛒
island | isla | 🏝️
sky | cielo | 🌤️
boy | chico, niño | 👦
toy | juguete | 🧸
coin | moneda | 🪙
oil | aceite | 🫒
noise | ruido | 📢
voice | voz | 🗣️
house | casa | 🏠
mouse | ratón | 🐭
cow | vaca | 🐄
brown | marrón | 🟤
mouth | boca | 👄
flower | flor | 🌸
cloud | nube | ☁️
town | ciudad pequeña | 🏘️
mountain | montaña | ⛰️
thousand | mil | 🔢
sound | sonido | 🔊
trousers | pantalones | 👖
phone | teléfono | 📱
nose | nariz | 👃
boat | barca | ⛵
road | carretera | 🛤️
snow | nieve | ❄️
yellow | amarillo | 🟡
home | casa, hogar | 🏡
cold | frío | 🥶
old | viejo | 👴
hello | hola | 👋
coat | abrigo | 🧥
photo | foto | 📸 | cog
hotel | hotel | 🏨 | cog
toast | tostada | 🍞
ear | oreja | 👂
beer | cerveza | 🍺
year | año | 📆
beard | barba | 🧔
idea | idea | 💡 | cog
theatre | teatro | 🎭 | cog
deer | ciervo | 🦌
hair | pelo | 💇
chair | silla | 🪑
bear | oso | 🐻
pear | pera | 🍐
square | plaza, cuadrado | ⬛
stairs | escaleras | 🪜
airport | aeropuerto | 🛫
parents | padres | 👪
tour | visita, gira | 🧭 | cog
tourist | turista | 📸 | cog
Europe | Europa | 🌍 | cog
van | furgoneta | 🚐
vet | veterinario | 🐕
village | pueblo | 🏡
video | vídeo | 📹 | cog
drive | conducir | 🚘
vegetable | verdura | 🥦
eleven | once | 🔢
twelve | doce | 🔢
zoo | zoo | 🦁 | cog
zero | cero | 0️⃣ | cog
easy | fácil | 👌
lazy | vago | 🦥
size | talla, tamaño | 📏
Spanish | español | 🇪🇸
wash | lavar | 🧼
shower | ducha | 🚿
short | corto | 🩳
ocean | océano | 🌊 | cog
machine | máquina | ⚙️ | cog
television | televisión | 📺 | cog
treasure | tesoro | 🪙
garage | garaje | 🚙 | cog
cheap | barato | 🪙
question | pregunta | ❓
job | trabajo, empleo | 💼
jam | mermelada | 🍓
jacket | chaqueta | 🧥 | cog
jeans | vaqueros | 👖
giraffe | jirafa | 🦒 | cog
page | página | 📄 | cog
fridge | nevera | 🧊
language | idioma | 🗣️
think | pensar | 🤔
thing | cosa | 📦
month | mes | 📅
birthday | cumpleaños | 🎂
thirsty | sediento | 🥤
thin | delgado | 🦯
north | norte | 🧭 | cog
south | sur | 🧭 | cog
clothes | ropa | 👕
together | juntos | 🫂
hungry | hambriento | 😋
holiday | vacaciones | 🏖️
husband | marido | 🤵
help | ayuda | 🆘
sing | cantar | 🎤
king | rey | 🤴
long | largo | 📏
evening | tarde, noche | 🌆
drink | beber | 🥤
pink | rosa | 🩷
finger | dedo | ☝️
wrong | incorrecto | ❌
spring | primavera | 🌱
strong | fuerte | 💪
run | correr | 🏃
student | estudiante | 🧑‍🎓 | cog
university | universidad | 🎓 | cog
beautiful | precioso | 🌹
week | semana | 🗓️
wet | mojado | 💦
quick | rápido | ⚡
twenty | veinte | 🔢
sweet | dulce | 🍬
swim | nadar | 🏊
sandwich | sándwich | 🥪 | cog
penguin | pingüino | 🐧 | cog
this | esto, este, esta | 👇 | fn
she | ella | 👩 | fn
very | muy | 💯 | fn
go | ir | 🚶
yes | sí | ✅
leg | pierna | 🦵
stop | parar | 🛑
speak | hablar | 🗣️
start | empezar | 🚦
study | estudiar | 📖 | cog
EXIT | salida | 🚪 | sign
ENTRANCE | entrada | 🚪 | sign
PUSH | empujar | 👉 | sign
PULL | tirar | 👈 | sign
OPEN | abierto | 🟢 | sign
CLOSED | cerrado | 🔴 | sign
WAY OUT | salida | ↗️ | sign
TOILETS | aseos | 🚻 | sign
TICKETS | billetes | 🎫 | sign
PLATFORM | andén | 🚉 | sign
NO SMOKING | prohibido fumar | 🚭 | sign
MIND THE GAP | cuidado con el hueco | ⚠️ | sign
UNDERGROUND | metro | 🚇 | sign
BUS STOP | parada de autobús | 🚏 | sign
SALE | rebajas | 🏷️ | sign
DANGER | peligro | ☠️ | sign
LIFT | ascensor | 🛗 | sign
FIRE EXIT | salida de emergencia | 🧯 | sign
PRIVATE | privado | 🚫 | sign
WET FLOOR | suelo mojado | 💦 | sign
STAFF ONLY | solo personal | 🧑‍💼 | sign
QUEUE HERE | hagan cola aquí | 🧍 | sign
PAY HERE | pague aquí | 💳 | sign
Hello! | ¡Hola! | 👋 | fr
Good morning. | Buenos días. | 🌅 | fr
Goodbye! | ¡Adiós! | 🖐️ | fr
Please. | Por favor. | 🙏 | fr
Thank you. | Gracias. | 🙂 | fr
You're welcome. | De nada. | 😊 | fr
Excuse me. | Perdone. | 🙋 | fr
I'm sorry. | Lo siento. | 🙇 | fr
Yes, please. | Sí, por favor. | ✅ | fr
No, thank you. | No, gracias. | 🙅 | fr
I don't understand. | No entiendo. | 🤷 | fr
Can you repeat that, please? | ¿Puede repetirlo, por favor? | 🔁 | fr
Do you speak Spanish? | ¿Habla usted español? | 🇪🇸 | fr
I'm from Spain. | Soy de España. | 🇪🇸 | fr
What's your name? | ¿Cómo te llamas? | 🏷️ | fr
Nice to meet you. | Encantado de conocerte. | 🤝 | fr
How much is it? | ¿Cuánto cuesta? | 💷 | fr
Where is the station? | ¿Dónde está la estación? | 🚉 | fr
Where are the toilets? | ¿Dónde están los aseos? | 🚻 | fr
A ticket to London, please. | Un billete a Londres, por favor. | 🎫 | fr
I'd like a coffee, please. | Quería un café, por favor. | ☕ | fr
Can I have the bill, please? | ¿Me trae la cuenta, por favor? | 🧾 | fr
What time is it? | ¿Qué hora es? | 🕓 | fr
See you later! | ¡Hasta luego! | 👋 | fr
Cheers! | ¡Salud! ¡Gracias! | 🍻 | fr
I can swim. | Sé nadar. | 🏊 | fr rh
I can't swim. | No sé nadar. | 🚫 | fr rh
What do you want? | ¿Qué quieres? | ❓ | fr rh
I want to go home. | Quiero irme a casa. | 🏠 | fr rh
A cup of tea, please. | Una taza de té, por favor. | 🍵 | fr rh
Fish and chips. | Pescado con patatas fritas. | 🍟 | fr rh
Where are you from? | ¿De dónde eres? | 🌍 | fr rh
She was at home. | Estaba en casa. | 🏡 | fr rh
I'm going to the bank. | Voy al banco. | 🏦 | fr rh
There's a lot of time. | Hay mucho tiempo. | ⏳ | fr rh
`;

function makeWord(line, id, extra = []) {
  const [src, es = '', emoji = '', tags = '', pos = ''] = line.split('|').map((s) => s.trim());
  const tg = [...(tags ? tags.split(/\s+/) : []), ...extra];
  // dos pronunciaciones para una misma escritura (live, read, close…): cada una con su clip
  const key = audioKey(src) + (pos ? `__${pos.toLowerCase()}` : '');
  const ipa = PRON[key] || '';
  return {
    id, src, plain: src, es, emoji, tags: tg, pos, key, ipa, fig: figurada(ipa),
    letters: lettersOf(src), sounds: soundsOf(ipa),
    // frase = oración del curso (no una palabra del vocabulario, aunque tenga varias: «thank you», «get up»)
    phrase: tg.some((t) => ['sent', 'dlg', 'book', 'fr'].includes(t)) || (tg.includes('ax') && /\s/.test(src)),
  };
}
export const WORDS = RAW.trim().split('\n').map((line, i) => makeWord(line, i));
// hasta aquí, las palabras del primer viaje; lo que venga después lo añaden el curso y los juegos
export const BASE_N = WORDS.length;

export const WORD = Object.fromEntries(WORDS.map((w) => [w.plain.toLowerCase(), w]));
export const findWord = (src) => WORD[src.toLowerCase()];
const BY_KEY = {};
for (const w of WORDS) (BY_KEY[w.key] ||= []).push(w);
export const byKey = (src) => BY_KEY[audioKey(src)]?.[0];

// el curso (js/data/course.js) añade aquí sus palabras y frases. Si ya existe con el mismo significado (o sin
// traducción, como las frases para ordenar), devuelve la que hay; con otro significado («book»: libro / reservar)
// es otra palabra, que comparte el audio.
export function addWord(line, extra = []) {
  const [src, es = '', , , pos = ''] = line.split('|').map((s) => s.trim());
  const key = audioKey(src) + (pos ? `__${pos.toLowerCase()}` : '');
  const olds = BY_KEY[key] || [];
  const old = olds.find((w) => !es || !w.es || w.es === es);
  if (old) {
    if (!old.es && es) old.es = es;
    for (const t of extra) if (!old.tags.includes(t) && ['sent', 'dlg', 'ax', 'book', 'pro'].includes(t)) old.tags.push(t);
    return old;
  }
  const w = makeWord(line, WORDS.length, extra);
  WORDS.push(w);
  WORD[w.plain.toLowerCase()] ||= w;
  (BY_KEY[key] ||= []).push(w);
  return w;
}

// ¿se puede decir con estos sonidos? (para elegir las palabras de cada lección del primer viaje)
// una palabra «cabe» en lo aprendido si ya se han visto todas sus vocales: el primer viaje empieza por las vocales
// (lo que más cambia del español) y las consonantes, casi todas amigas, no frenan
const VOWEL = new Set(SOUNDS.filter((x) => x.v).map((x) => x.s));
export const readable = (w, known) => { if (!w.sounds.size) return false; for (const s of w.sounds) if (VOWEL.has(s) && !known.has(s)) return false; return true; };
