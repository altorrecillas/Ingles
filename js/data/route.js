// El mapa: cinco viajes en tren, 76 paradas. Cada tramo acaba en un control y cada viaje, en un examen.
//
// 1. Los sonidos del inglés: de Londres (King's Cross) a Edimburgo por la East Coast Main Line.
//    Cada parada enseña unos sonidos; mi es la milla de la línea (reales, redondeadas).
// 2. Inglés A1: de Escocia a Gales bajando por el oeste de Gran Bretaña   (js/data/course_a1.js)
// 3. Inglés A2: la vuelta a Irlanda, de Dublín a Belfast                   (js/data/course_a2.js)
// 4. Inglés B1: Estados Unidos de costa a costa, de Nueva York a San Francisco (js/data/course_b1.js)
// 5. Inglés B2: Canadá de costa a costa, de Halifax a Vancouver            (js/data/course_b2.js)
//    En los viajes 2 a 5, mi son las millas aproximadas que llevas recorridas en ese viaje.
// Los exámenes finales están siempre abiertos: sirven de prueba de nivel para quien ya sabe inglés.
import { LEVEL_UNITS } from './course.js';

// qué nivel trabaja cada viaje (Marco Común Europeo) y a qué examen oficial equivale, dicho sin exagerar
export const LEVELS = {
  a1: { n: 2, name: 'A1 · principiante', short: 'Inglés A1', final: 'Examen final · nivel A1', cert: '', can: 'presentarte, pedir en un café, preguntar el camino y contar tu día' },
  a2: { n: 3, name: 'A2 · elemental', short: 'Inglés A2', final: 'Examen final · nivel A2', cert: 'A2 Key (KET) de Cambridge', can: 'contar lo que hiciste, hacer planes, comparar, dar consejos y hablar de experiencias' },
  b1: { n: 4, name: 'B1 · intermedio', short: 'Inglés B1', final: 'Examen final · nivel B1', cert: 'B1 Preliminary (PET) de Cambridge', can: 'contar historias, opinar, hablar de hipótesis, contar lo que dijo otro y desenvolverte de viaje' },
  b2: { n: 5, name: 'B2 · intermedio alto', short: 'Inglés B2', final: 'Examen final · nivel B2', cert: 'B2 First (FCE) de Cambridge', can: 'argumentar con matices, contar con precisión lo que pasó y entender conversaciones y textos más complejos' },
};
export const LEVEL_IDS = Object.keys(LEVELS);

export const SECTIONS = [
  { id: 'south', en: 'The East Coast Line', es: 'De Londres hacia el norte', scene: 'london', line: 1 },
  { id: 'yorkshire', en: 'Yorkshire and Durham', es: 'Yorkshire y Durham', scene: 'hills', line: 1 },
  { id: 'borders', en: 'The Scottish Borders', es: 'Hacia Escocia', scene: 'castle', line: 1 },
  { id: 'lakes', en: 'Scotland and the Lakes', es: 'Segundo viaje · Inglés A1', scene: 'lakes', line: 2, lvl: 'a1' },
  { id: 'mersey', en: 'The North West and Wales', es: 'El noroeste y Gales · A1', scene: 'port', line: 2, lvl: 'a1' },
  { id: 'heart', en: 'The Heart of England', es: 'El corazón de Inglaterra · A1', scene: 'village', line: 2, lvl: 'a1' },
  { id: 'leinster', en: "Ireland's Ancient East", es: 'Tercer viaje · Inglés A2', scene: 'village', line: 3, lvl: 'a2' },
  { id: 'atlantic', en: 'The Wild Atlantic Way', es: 'La costa atlántica · A2', scene: 'cliffs', line: 3, lvl: 'a2' },
  { id: 'ulster', en: 'The North', es: 'El norte de Irlanda · A2', scene: 'cliffs', line: 3, lvl: 'a2' },
  { id: 'eastcoast', en: 'The East Coast', es: 'Cuarto viaje · Inglés B1', scene: 'skyline', line: 4, lvl: 'b1' },
  { id: 'midwest', en: 'The Midwest', es: 'El Medio Oeste · B1', scene: 'plains', line: 4, lvl: 'b1' },
  { id: 'west', en: 'The West', es: 'El Oeste · B1', scene: 'canyon', line: 4, lvl: 'b1' },
  { id: 'maritimes', en: 'Atlantic Canada and Quebec', es: 'Quinto viaje · Inglés B2', scene: 'lighthouse', line: 5, lvl: 'b2' },
  { id: 'ontario', en: 'Ontario and the Prairies', es: 'Ontario y las praderas · B2', scene: 'plains', line: 5, lvl: 'b2' },
  { id: 'rockies', en: 'The Rockies', es: 'Las Rocosas · B2', scene: 'rockies', line: 5, lvl: 'b2' },
];

// una parada de un viaje del curso: sus datos (nombre, título, milla, postal) están en la propia lección
const unitSt = (lvl) => (i, sec) => { const u = LEVEL_UNITS[lvl][i]; return u ? { id: u.id, sec, type: 'unit', lvl, ...u.st } : null; };
// un viaje del curso: 12 lecciones en tres tramos de 4, dos controles y el examen final
function trip(lvl, secs, controls, final) {
  const st = unitSt(lvl);
  if (LEVEL_UNITS[lvl].length < 12) return [];
  const leg = (k) => [0, 1, 2, 3].map((j) => st(k * 4 + j, secs[k]));
  return [
    ...leg(0), { id: `${lvl}control1`, sec: secs[0], type: 'ucontrol', lvl, title: 'Control de billetes', fact: controls[0] },
    ...leg(1), { id: `${lvl}control2`, sec: secs[1], type: 'ucontrol', lvl, title: 'Control de billetes', fact: controls[1] },
    ...leg(2), { sec: secs[2], type: 'ufinal', lvl, title: LEVELS[lvl].final, ...final },
  ];
}

export const STATIONS = [
  // ---------------------------------------------------------------- primer viaje: los sonidos del inglés
  { id: 'london', sec: 'south', type: 'abc', name: "London King's Cross", es: 'Londres', mi: 0,
    title: 'El abecedario: deletrear',
    fact: 'Los trenes al norte salen de King\'s Cross desde 1852. Aquí está el famoso andén 9¾ de Harry Potter, y por esta línea corre desde 1862 el «Flying Scotsman», el expreso que une Londres y Edimburgo.' },
  { id: 'stevenage', sec: 'south', type: 'sounds', name: 'Stevenage', es: 'Stevenage', mi: 27, learn: ['iː', 'ɪ', 'uː', 'ʊ'],
    title: 'Vocales cortas y largas',
    fact: 'Stevenage fue en 1946 la primera «new town» de Inglaterra: una ciudad nueva, planificada para descongestionar Londres después de la guerra. Tuvo el primer centro peatonal del país.' },
  { id: 'peterborough', sec: 'south', type: 'sounds', name: 'Peterborough', es: 'Peterborough', mi: 76, learn: ['e', 'æ', 'ʌ', 'ɑː'],
    title: 'Las tres aes',
    fact: 'En la catedral de Peterborough, de más de 800 años, está enterrada Catalina de Aragón, la hija de los Reyes Católicos que fue reina de Inglaterra. En su tumba nunca faltan granadas.' },
  { id: 'grantham', sec: 'south', type: 'sounds', name: 'Grantham', es: 'Grantham', mi: 105, learn: ['ə', 'ɜː', 'ɒ', 'ɔː'],
    title: 'La schwa, la vocal perezosa',
    fact: 'Isaac Newton nació cerca de aquí y fue al colegio en Grantham: en una ventana de la escuela todavía se ve su nombre, que grabó con una navaja. El manzano de la gravedad sigue en pie en su casa de Woolsthorpe.' },
  { id: 'newark', sec: 'south', type: 'sounds', name: 'Newark', es: 'Newark', mi: 120, learn: ['eɪ', 'aɪ', 'ɔɪ', 'aʊ', 'əʊ', 'ɪə', 'eə', 'ʊə'],
    title: 'Los diptongos',
    fact: 'En el castillo de Newark, a orillas del río Trent, murió en 1216 el rey Juan sin Tierra, el de la Carta Magna y las leyendas de Robin Hood. El bosque de Sherwood no queda lejos.' },
  { id: 'control1', sec: 'south', type: 'control', title: 'Control de billetes',
    fact: 'El revisor quiere oír tus vocales: en inglés hay doce, más ocho diptongos. Nosotros nos apañamos con cinco.' },
  { id: 'doncaster', sec: 'yorkshire', type: 'sounds', name: 'Doncaster', es: 'Doncaster', mi: 156, learn: ['b', 'v', 'z'], friends: ['k', 'f', 's', 'tʃ', 'm', 'n', 'l', 'θ'],
    title: 'B no es V, S no es Z',
    fact: 'En los talleres de Doncaster se construyeron las dos locomotoras de vapor más famosas del mundo: la Flying Scotsman, la primera que alcanzó oficialmente las 100 millas por hora, y la Mallard, que en 1938 llegó a 126 (203 km/h): nadie ha batido ese récord con vapor.' },
  { id: 'york', sec: 'yorkshire', type: 'sounds', name: 'York', es: 'York', mi: 188, learn: ['ʃ', 'ʒ', 'dʒ', 'j'],
    title: 'Sh, j, y: los que silban',
    fact: 'York fue romana (Eboracum) y vikinga (Jorvik). Conserva sus murallas, una de las catedrales góticas más grandes del norte de Europa y, junto a la estación, el Museo Nacional del Ferrocarril.' },
  { id: 'darlington', sec: 'yorkshire', type: 'sounds', name: 'Darlington', es: 'Darlington', mi: 232, learn: ['ð', 'p', 't', 'd', 'g'],
    title: 'La th y las consonantes con soplo',
    fact: 'Aquí empezó todo: en 1825 la línea de Stockton a Darlington fue el primer ferrocarril público del mundo con locomotoras de vapor. La primera, Locomotion No. 1, la conducía el propio George Stephenson.' },
  { id: 'durham', sec: 'yorkshire', type: 'sounds', name: 'Durham', es: 'Durham', mi: 254, learn: ['h', 'r', 'ŋ', 'w'],
    title: 'H, R, NG, W… y la «s» de Spain',
    fact: 'Desde el viaducto del tren se ve la catedral normanda de Durham, de 1093, en lo alto de un meandro del río Wear. Con el castillo, es Patrimonio de la Humanidad. ¡Ya conoces los 44 sonidos del inglés!' },
  { id: 'control2', sec: 'yorkshire', type: 'control', title: 'Control de billetes',
    fact: 'Segundo control: el revisor de Yorkshire distingue muy bien una B de una V. Ahora tú también.' },
  { id: 'newcastle', sec: 'borders', type: 'endings', name: 'Newcastle', es: 'Newcastle', mi: 268,
    title: 'Los finales: -ed y -s',
    fact: 'El tren entra en Newcastle cruzando el río Tyne, con siete puentes a la vista. Aquí estuvo la fábrica de locomotoras de Robert Stephenson, la primera del mundo, donde nació la Rocket.' },
  { id: 'alnmouth', sec: 'borders', type: 'silent', name: 'Alnmouth', es: 'Alnmouth', mi: 303,
    title: 'Letras mudas',
    fact: 'Alnmouth es la parada del castillo de Alnwick, donde se rodaron las clases de vuelo en escoba de las primeras películas de Harry Potter. Alnwick, por cierto, se dice «Ánik»: ni la L ni la W suenan.' },
  { id: 'berwick', sec: 'borders', type: 'rhythm', name: 'Berwick-upon-Tweed', es: 'Berwick', mi: 335,
    title: 'El acento y el ritmo',
    fact: 'Berwick, la última ciudad de Inglaterra, cambió de manos entre ingleses y escoceses unas trece veces. Se dice «Bérik»: la W es muda. El tren cruza el río Tweed por un viaducto de 28 arcos.' },
  { id: 'dunbar', sec: 'borders', type: 'phrases', name: 'Dunbar', es: 'Dunbar', mi: 364,
    title: 'Frases para el viaje',
    fact: 'En Dunbar, ya en Escocia, nació en 1838 John Muir, el naturalista que consiguió que se protegiera Yosemite y al que llaman «padre de los parques nacionales» de Estados Unidos.' },
  { id: 'edinburgh', sec: 'borders', type: 'final', name: 'Edinburgh Waverley', es: 'Edimburgo', mi: 393,
    title: 'El gran examen de sonidos',
    fact: 'Fin del trayecto: 393 millas después, el tren entra en Waverley, la única estación del mundo con nombre de novela, entre el castillo y la ciudad nueva. Se dice «Édinbra». ¡Has cruzado Gran Bretaña de oído!' },

  // ---------------------------------------------------------------- segundo viaje: inglés A1
  ...trip('a1', ['lakes', 'mersey', 'heart'], [
    'El revisor ya te pregunta en inglés cómo te llamas, cuántos años tienes y de quién es esa maleta. Si le entiendes, sigues viaje.',
    'Segundo control: ya puedes contar tu día, describir tu casa y pedir en un café. El revisor quiere oírlo.',
  ], { id: 'cardiff', name: 'Cardiff', es: 'Cardiff', mi: 730,
    fact: 'Cardiff, la capital de Gales, fue el mayor puerto de carbón del mundo. Tiene un castillo en pleno centro y todos los carteles están en dos idiomas: en galés la ciudad se llama Caerdydd.' }),

  // ---------------------------------------------------------------- tercer viaje: inglés A2
  ...trip('a2', ['leinster', 'atlantic', 'ulster'], [
    'El revisor irlandés pregunta por lo que hiciste ayer, por tus planes y por cuál es la mejor ciudad de la isla.',
    'Segundo control: obligaciones, consejos y experiencias. «Have you ever…?», pregunta el revisor.',
  ], { id: 'belfast', name: 'Belfast', es: 'Belfast', mi: 700,
    fact: 'En los astilleros de Belfast se construyó el Titanic, botado en 1911. Las dos grúas amarillas que dominan la ciudad, Sansón y Goliat, siguen en pie junto al museo que cuenta la historia del barco.' }),

  // ---------------------------------------------------------------- cuarto viaje: inglés B1
  ...trip('b1', ['eastcoast', 'midwest', 'west'], [
    'El revisor quiere saber cuánto tiempo llevas estudiando inglés y qué solías hacer antes. Contesta con calma.',
    'Segundo control, ya a los pies de las Rocosas: pasivas, hipótesis y lo que te dijo el otro revisor.',
  ], { id: 'sanfrancisco', name: 'San Francisco', es: 'San Francisco', mi: 3445,
    fact: 'El tren acaba al otro lado de la bahía, en Emeryville, y a San Francisco se llega por el puente. El Golden Gate, de 1937, no es dorado sino «naranja internacional», para que se vea entre la niebla.' }),

  // ---------------------------------------------------------------- quinto viaje: inglés B2
  ...trip('b2', ['maritimes', 'ontario', 'rockies'], [
    'El revisor canadiense quiere detalles: qué habría pasado si…, qué deberías haber hecho y qué se dice por ahí.',
    'Segundo control, en mitad de las praderas: conectores, phrasal verbs y preposiciones que no perdonan.',
  ], { id: 'vancouver', name: 'Vancouver', es: 'Vancouver', mi: 4160,
    fact: 'Fin del viaje: la Pacific Central Station de Vancouver, entre el océano y las montañas. Has cruzado un continente y cuatro niveles de inglés. Stanley Park, junto al centro, es más grande que el Central Park de Nueva York.' }),
];

// primera y última parada de cada viaje
export const LINES = [1, 2, 3, 4, 5].map((n) => {
  const secs = SECTIONS.filter((s) => s.line === n).map((s) => s.id);
  const sts = STATIONS.filter((s) => secs.includes(s.sec));
  return { n, lvl: SECTIONS.find((s) => s.line === n).lvl || null, first: sts[0]?.id || null, last: sts[sts.length - 1]?.id || null, ids: sts.map((s) => s.id) };
}).filter((l) => l.first);
export const lineOf = (id) => LINES.find((l) => l.ids.includes(id));

export const STATION = Object.fromEntries(STATIONS.map((s, i) => [s.id, { ...s, i }]));

// sonidos aprendidos al terminar cada parada del primer viaje (incluida): los nuevos y los «amigos» que se dan por sabidos
export function soundsUpTo(index) {
  const set = new Set();
  for (let i = 0; i <= index && i < STATIONS.length; i++) for (const u of [...(STATIONS[i].learn || []), ...(STATIONS[i].friends || [])]) set.add(u);
  return set;
}

// rangos de viajero
export const RANKS = [
  { xp: 0, en: 'Passenger', es: 'Pasajero' },
  { xp: 150, en: 'Tourist', es: 'Turista' },
  { xp: 400, en: 'Traveller', es: 'Viajero' },
  { xp: 800, en: 'Commuter', es: 'Viajero habitual' },
  { xp: 1400, en: 'Ticket inspector', es: 'Revisor' },
  { xp: 2200, en: 'Guard', es: 'Jefe de tren' },
  { xp: 3200, en: 'Train driver', es: 'Maquinista' },
  { xp: 4500, en: 'Station master', es: 'Jefe de estación' },
  { xp: 6500, en: 'Explorer', es: 'Explorador' },
  { xp: 9000, en: 'Globetrotter', es: 'Trotamundos' },
  { xp: 12000, en: 'Interpreter', es: 'Intérprete' },
  { xp: 16000, en: 'Storyteller', es: 'Contador de historias' },
  { xp: 21000, en: 'Polyglot', es: 'Políglota' },
  { xp: 27000, en: 'Master of English', es: 'Maestro del inglés' },
];
export function rankOf(xp) {
  let i = 0;
  while (i + 1 < RANKS.length && xp >= RANKS[i + 1].xp) i++;
  const cur = RANKS[i], next = RANKS[i + 1];
  return { level: i + 1, ...cur, next, pct: next ? (xp - cur.xp) / (next.xp - cur.xp) : 1 };
}

// sellos del pasaporte (logros)
export const ACHIEVEMENTS = [
  { id: 'billete', icon: 'ticket', title: 'Primer billete', desc: 'Termina King\'s Cross, la primera parada.' },
  { id: 'vocales', icon: 'ear', title: 'Veinte vocales', desc: 'Termina Newark: ya has oído todas las vocales y diptongos.' },
  { id: 'control1', icon: 'shield', title: 'Billete en regla', desc: 'Supera el primer control.' },
  { id: 'sonidos', icon: 'abc', title: 'Los 44 sonidos', desc: 'Termina Durham: ya conoces todos los sonidos del inglés.' },
  { id: 'fin', icon: 'flag', title: 'Fin del trayecto', desc: 'Supera el examen de Edimburgo.' },
  { id: 'a1start', icon: 'speaker', title: 'Primeras frases', desc: 'Termina Glasgow, la primera lección de inglés A1.' },
  { id: 'a1', icon: 'crown', title: 'Nivel A1', desc: 'Supera el examen final de Cardiff.' },
  { id: 'a2start', icon: 'train', title: 'Rumbo a Irlanda', desc: 'Termina Dublín, la primera parada del tercer viaje.' },
  { id: 'a2', icon: 'crown', title: 'Nivel A2', desc: 'Supera el examen final de Belfast.' },
  { id: 'b1start', icon: 'globe', title: 'Al otro lado del charco', desc: 'Termina Nueva York, la primera parada del cuarto viaje.' },
  { id: 'b1', icon: 'crown', title: 'Nivel B1', desc: 'Supera el examen final de San Francisco.' },
  { id: 'b2start', icon: 'snow', title: 'El gran norte', desc: 'Termina Halifax, la primera parada del quinto viaje.' },
  { id: 'b2', icon: 'crown', title: 'Nivel B2', desc: 'Supera el examen final de Vancouver.' },
  { id: 'oido', icon: 'ear', title: 'Oído fino', desc: 'Acierta 12 de 12 en una partida de «Oído fino».' },
  { id: 'vias', icon: 'shapes', title: 'Guardagujas', desc: 'Clasifica 25 tarjetas en una partida de «Tres vías».' },
  { id: 'frases', icon: 'chat', title: 'Frases al vuelo', desc: 'Monta 8 frases en una partida de «Frases contrarreloj».' },
  { id: 'voz', icon: 'mic', title: 'En voz alta', desc: 'Di bien 25 palabras o frases en los ejercicios de hablar.' },
  { id: 'central', icon: 'shield', title: 'Operador bilingüe', desc: 'Termina las 6 lecciones de «Central de alarmas».' },
  { id: 'perfecto', icon: 'star', title: 'Viaje perfecto', desc: 'Termina una lección sin fallos.' },
  { id: 'perfecto5', icon: 'stars', title: 'Tres estrellas', desc: 'Consigue 3 estrellas en 5 paradas.' },
  { id: 'racha3', icon: 'flame', title: 'En marcha', desc: 'Practica 3 días seguidos.' },
  { id: 'racha7', icon: 'flame', title: 'Semana inglesa', desc: 'Practica 7 días seguidos.' },
  { id: 'racha30', icon: 'flame', title: 'Viajero incansable', desc: 'Practica 30 días seguidos.' },
  { id: 'deletreo', icon: 'pen', title: 'Spelling bee', desc: 'Escribe bien 8 palabras en una partida de «Concurso de deletreo».' },
  { id: 'lector50', icon: 'book', title: 'Lector', desc: 'Acierta 50 palabras.' },
  { id: 'lector300', icon: 'book', title: 'Devorador de libros', desc: 'Acierta 300 palabras.' },
  { id: 'lector1000', icon: 'book', title: 'Ratón de biblioteca', desc: 'Acierta 1.000 palabras.' },
  { id: 'dominio', icon: 'crown', title: 'Sonidos dominados', desc: 'Domina los 44 sonidos (los tienes en verde en «Sonidos»).' },
  { id: 'lluvia', icon: 'rain', title: 'Chaparrón', desc: 'Haz 500 puntos en «Lluvia de letras».' },
  { id: 'cabinas', icon: 'booth', title: 'Cabinas rojas', desc: 'Encuentra todas las parejas en «Cabinas rojas».' },
  { id: 'expres', icon: 'bolt', title: 'Tren exprés', desc: 'Acierta 20 palabras en una partida de «Exprés».' },
  { id: 'reto7', icon: 'calendar', title: 'Fiel al reto', desc: 'Completa 7 retos diarios.' },
  { id: 'pron', icon: 'swap', title: '¿Y esto cómo se dice?', desc: 'Busca una palabra en el pronunciador.' },
  { id: 'buho', icon: 'moon', title: 'Búho nocturno', desc: 'Practica pasadas las 23:00.' },
  { id: 'alondra', icon: 'sun', title: 'Madrugador', desc: 'Practica antes de las 8:00.' },
];

// misiones del día (siempre el reto diario + dos de estas)
export const MISSIONS = [
  { id: 'lesson', text: 'Completa una lección', goal: 1 },
  { id: 'xp', text: 'Gana 80 XP', goal: 80 },
  { id: 'correct', text: 'Acierta 20 respuestas', goal: 20 },
  { id: 'listen', text: 'Escucha 10 pronunciaciones', goal: 10 },
  { id: 'game', text: 'Juega a un minijuego', goal: 1 },
  { id: 'perfect', text: 'Termina una lección sin fallos', goal: 1 },
  { id: 'spoken', text: 'Di 3 palabras o frases en voz alta', goal: 3, speak: true },
  { id: 'pron', text: 'Busca 3 palabras en el pronunciador', goal: 3 },
];
export const MISSION_XP = 25;
