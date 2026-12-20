// Datos de los juegos y ejercicios de pronunciación y de «trampas» del inglés, pensados para quien habla español.
//
// 1. CONTRASTS · «Oído fino»: pares mínimos (dos palabras que solo cambian en un sonido). Son los contrastes que más
//    cuestan a los hispanohablantes: vocal corta y larga (ship / sheep), las tres «aes» (cat / cut / cart), b / v,
//    s / z, sh / ch, la h, la -m final… Cada palabra se oye con tres voces distintas: entrenar con varias voces
//    (HVPT, high variability phonetic training) es lo que mejor enseña al oído a distinguir sonidos nuevos.
//    Formato de cada par:  inglés A | español A | inglés B | español B        (palabra:CLASE si hay dos pronunciaciones)
// 2. DECKS · «Tres vías»: clasificar en tres vías lo que el español no distingue: cómo suena -ed, cómo suena -s,
//    in / on / at, make / do / have, -ing / to / infinitivo y en qué sílaba va el acento.
//    Formato:  lo que se ve | vía | lo que se oye (y se enseña al contestar) | español
// 3. VERBS · verbos irregulares (para «Cabinas rojas» y los repasos):  infinitivo | pasado | participio | español
// 4. STRESS · palabras partidas en sílabas, con la sílaba fuerte (para «¿Dónde va el acento?»)
// 5. SILENT · letras que se escriben y no suenan:  la letra muda va entre corchetes
// 6. SPELL · nombres, apellidos y códigos para deletrear
import { addWord } from './words.js';

const lines = (b) => b.trim().split('\n').map((l) => l.trim()).filter(Boolean);
const cut = (l) => l.split('|').map((x) => x.trim());
// «live:VERB» → { en: 'live', pos: 'VERB' }
const wp = (s) => { const [en, pos = ''] = s.split(':'); return { en, pos }; };
const C = (id, t, name, tip, pairs) => ({ id, t, name, tip,
  pairs: lines(pairs).map((l) => { const [a, ae, b, be] = cut(l); return [{ ...wp(a), es: ae }, { ...wp(b), es: be }]; }) });

export const CONTRASTS = [
  C('ii', 'ɪ / iː', 'i corta e i larga', 'La de «ship» es corta y relajada, casi una e. La de «sheep» es larga y tensa, sonriendo. Nuestra i queda en medio: por eso nos cuesta.', `
    ship | barco | sheep | oveja
    sit | sentarse | seat | asiento
    live:VERB | vivir | leave | irse
    chip | patata frita | cheap | barato
    fill | llenar | feel | sentir
    hit | golpear | heat | calor
    slip | resbalar | sleep | dormir
    bit | trocito | beat | vencer`),
  C('ae', 'æ / ʌ', 'cat y cut', 'Las dos nos suenan a «a». La de «cat» se hace sonriendo, con la boca muy abierta; la de «cut» es corta y seca, con la boca casi cerrada.', `
    cat | gato | cut | cortar
    cap | gorra | cup | taza
    hat | sombrero | hut | cabaña
    bag | bolso | bug | bicho
    ran | corrió | run | correr
    match | partido | much | mucho
    fan | ventilador | fun | diversión
    ankle | tobillo | uncle | tío`),
  C('aa', 'ʌ / ɑː', 'cut y cart', 'La de «cut» es corta. La de «cart» es larga y profunda, la del médico: «aaah». La r escrita no suena: solo alarga la vocal.', `
    cut | cortar | cart | carro
    hut | cabaña | heart | corazón
    much | mucho | march | marchar
    duck | pato | dark | oscuro
    come | venir | calm | tranquilo
    bun | bollo | barn | granero`),
  C('ea', 'e / æ', 'bed y bad', 'La de «bed» es nuestra e. La de «bad» está entre la e y la a: abre más la boca.', `
    bed | cama | bad | malo
    men | hombres | man | hombre
    pen | bolígrafo | pan | sartén
    said | dijo | sad | triste
    send | enviar | sand | arena
    head | cabeza | had | tuvo`),
  C('ei', 'e / eɪ', 'pen y pain', 'La de «pen» es una e sola; la de «pain» acaba en i: «pein». Si no dices esa i, «paper» suena a «pepper».', `
    pen | bolígrafo | pain | dolor
    wet | mojado | wait | esperar
    get | conseguir | gate | puerta, verja
    let | dejar | late | tarde
    test | prueba | taste | sabor
    sell | vender | sail | navegar
    pepper | pimienta | paper | papel`),
  C('oo', 'ɒ / ɔː', 'pot y port', 'La de «pot» es corta y abierta. La de «port» es larga, con los labios muy redondeados; la r no suena.', `
    pot | olla | port | puerto
    shot | disparo | short | corto
    spot | mancha | sport | deporte
    cot | cuna | caught | cogió
    fox | zorro | forks | tenedores
    cod | bacalao | cord | cuerda`),
  C('ou', 'ɔː / əʊ', 'saw y so', 'La de «saw» es una o larga y quieta. La de «so» se mueve: acaba en una u suave.', `
    saw | vio | so | así, tan
    law | ley | low | bajo
    bought | compró | boat | barca
    caught | cogió | coat | abrigo
    walk | andar | woke | despertó
    ball | pelota | bowl | cuenco
    called | llamó | cold | frío`),
  C('wo', 'ɔː / ɜː', 'walk y work', 'Trampa de la ortografía: «walk» lleva una o larga y «work», la vocal neutra larga, con la boca entreabierta y sin redondear los labios.', `
    walk | andar | work | trabajar
    born | nacido | burn | quemar
    four | cuatro | fur | pelo (de animal)
    short | corto | shirt | camisa
    ward | sala (de hospital) | word | palabra
    warm | templado | worm | gusano`),
  C('uu', 'ʊ / uː', 'full y fool', 'La de «full» es corta y relajada, tira a o. La de «fool» es larga, con los labios en pico.', `
    full | lleno | fool | tonto
    pull | tirar | pool | piscina
    look | mirar | Luke | Lucas
    soot | hollín | suit | traje`),
  C('bv', 'b / v', 'be y uve', 'En español suenan igual; en inglés, no. La b cierra los labios. En la v, los dientes de arriba rozan el labio de abajo y vibra.', `
    berry | baya | very | muy
    boat | barca | vote | votar
    best | el mejor | vest | chaleco
    ban | prohibir | van | furgoneta
    bet | apostar | vet | veterinario
    bolt | cerrojo | volt | voltio`),
  C('sz', 's / z', 'ese sorda y sonora', 'La z inglesa (y muchas eses) es una s con voz: el zumbido de una abeja. Pon los dedos en la garganta: tiene que vibrar.', `
    price | precio | prize | premio
    ice | hielo | eyes | ojos
    bus | autobús | buzz | zumbido
    rice | arroz | rise | subir
    peace | paz | peas | guisantes
    Sue | Sue (nombre) | zoo | zoo
    place | lugar | plays | juega
    sip | sorbo | zip | cremallera`),
  C('shch', 'ʃ / tʃ', 'sh y ch', 'La «sh» es el sonido de mandar callar, continuo: shhh. La «ch» es la nuestra, con un golpe seco al principio.', `
    ship | barco | chip | patata frita
    shop | tienda | chop | cortar, picar
    sheep | oveja | cheap | barato
    shoes | zapatos | choose | elegir
    wash | lavar | watch | mirar
    share | compartir | chair | silla
    cash | dinero en efectivo | catch | coger`),
  C('ssh', 's / ʃ', 's y sh', 'Para la «sh» la lengua va más atrás y los labios se redondean hacia fuera.', `
    sea | mar | she | ella
    sort | tipo, clase | short | corto
    save | salvar, ahorrar | shave | afeitarse
    seat | asiento | sheet | sábana, hoja
    sock | calcetín | shock | susto
    so | así, tan | show | enseñar`),
  C('chj', 'tʃ / dʒ', 'ch y j', 'La j inglesa (y la g de «age») es una ch con voz. La garganta vibra desde el principio.', `
    cheap | barato | jeep | todoterreno
    choke | atragantarse | joke | chiste
    chin | barbilla | gin | ginebra
    rich | rico | ridge | cresta
    cherry | cereza | Jerry | Jerry (nombre)
    chain | cadena | Jane | Jane (nombre)`),
  C('jy', 'dʒ / j', 'j e y', 'La y inglesa es solo una i muy breve: no toques el paladar. Si la refuerzas como en «yo», «yes» suena a «Jess».', `
    jet | avión a reacción | yet | todavía
    joke | chiste | yolk | yema
    jam | mermelada | yam | ñame
    Jess | Jess (nombre) | yes | sí
    jaw | mandíbula | your | tu
    jeer | abuchear | year | año`),
  C('tht', 'θ / t', 'th y t', 'La th de «three» es la zeta de «zapato», con la lengua entre los dientes. Si la cambias por una t, «three» suena a «tree».', `
    three | tres | tree | árbol
    thin | delgado | tin | lata
    thank | agradecer | tank | depósito
    thought | pensó | taught | enseñó
    both | ambos | boat | barca
    death | muerte | debt | deuda`),
  C('dh', 'd / ð', 'd y th suave', 'La th de «they» es la d suave de «nada», con la lengua entre los dientes. La d inglesa es seca y se hace en las encías.', `
    day | día | they | ellos
    dare | atreverse | there | allí
    doze | dormitar | those | esos
    den | guarida | then | entonces
    breed | raza | breathe | respirar
    wordy | verboso | worthy | digno`),
  C('h', 'h / —', 'con h y sin h', 'La h inglesa se oye: es un soplo de aire, como al empañar un cristal. No es la jota… pero tampoco es muda.', `
    hair | pelo | air | aire
    heat | calor | eat | comer
    hear | oír | ear | oreja
    hold | sujetar | old | viejo
    hand | mano | and | y
    high | alto | eye | ojo
    hate | odiar | eight | ocho
    heart | corazón | art | arte`),
  C('ng', 'n / ŋ', 'n y ng', 'En «thing» la lengua toca atrás, como la n de «tengo», y la g no llega a sonar.', `
    thin | delgado | thing | cosa
    sin | pecado | sing | cantar
    win | ganar | wing | ala
    ran | corrió | rang | sonó
    sun | sol | sung | cantado
    ban | prohibir | bang | golpe`),
  C('mn', '-m / -n', 'm y n al final', 'En español casi no hay palabras acabadas en m y tendemos a decir n. En inglés hay que cerrar los labios: «time», no «tain».', `
    sum | suma | sun | sol
    them | a ellos | then | entonces
    game | juego | gain | ganar
    comb | peine | cone | cono
    warm | templado | warn | avisar
    team | equipo | teen | adolescente`),
  C('ed', '— / -ed', 'presente y pasado', 'La -ed del pasado casi nunca es una sílaba: es solo una t o una d pegada al final. Si no la dices (o no la oyes), el pasado se pierde.', `
    walk | andar | walked | anduvo
    play | jugar | played | jugó
    call | llamar | called | llamó
    watch | mirar | watched | miró
    clean | limpiar | cleaned | limpió
    stop | parar | stopped | paró`),
];
// cada palabra de cada par se graba con estas voces (ver tools/make_audio.py)
export const PAIR_VOICES = 3;
export const pairKey = (cid, i, side, v) => `mp_${cid}_${i}${side ? 'b' : 'a'}_${v}`;

// ---------------------------------------------------------------- «Tres vías»
const D = (id, name, sub, tip, vias, items) => ({ id, name, sub, tip, vias,
  items: lines(items).map((l) => {
    const [t, a, say, es = ''] = cut(l);
    const { en, pos } = wp(say);
    // lo que se oye queda registrado como palabra o frase (con su audio); gx = solo de los juegos
    return { t, a, w: addWord(`${en} | ${es} | | | ${pos}`, ['gx', ...(/\s/.test(en) ? ['fr'] : [])]).id };
  }) });

export const DECKS = [
  D('ed', 'El final -ed', '¿Suena /t/, /d/ o /ɪd/?',
    'Solo es una sílaba más («id») detrás de t y de d: wanted, needed. Detrás de un sonido sordo (p, k, f, s, sh, ch) suena t: worked. En los demás casos, d: played.',
    [{ id: 't', label: '/t/', sub: 'worked', alt: 'stopped' }, { id: 'd', label: '/d/', sub: 'played', alt: 'cleaned' }, { id: 'id', label: '/ɪd/', sub: 'wanted', alt: 'needed' }], `
    worked | t | worked | trabajó
    watched | t | watched | miró
    stopped | t | stopped | paró
    liked | t | liked | le gustó
    washed | t | washed | lavó
    laughed | t | laughed | se rio
    danced | t | danced | bailó
    helped | t | helped | ayudó
    asked | t | asked | preguntó
    finished | t | finished | terminó
    cooked | t | cooked | cocinó
    jumped | t | jumped | saltó
    missed | t | missed | perdió, echó de menos
    played | d | played | jugó
    lived | d | lived | vivió
    opened | d | opened | abrió
    called | d | called | llamó
    loved | d | loved | amó
    cleaned | d | cleaned | limpió
    arrived | d | arrived | llegó
    listened | d | listened | escuchó
    closed | d | closed | cerró
    enjoyed | d | enjoyed | disfrutó
    studied | d | studied | estudió
    travelled | d | travelled | viajó
    tried | d | tried | intentó
    wanted | id | wanted | quiso
    needed | id | needed | necesitó
    started | id | started | empezó
    visited | id | visited | visitó
    decided | id | decided | decidió
    waited | id | waited | esperó
    ended | id | ended | acabó
    invited | id | invited | invitó
    painted | id | painted | pintó
    hated | id | hated | odió
    landed | id | landed | aterrizó
    shouted | id | shouted | gritó
    repeated | id | repeated | repitió`),
  D('s', 'El final -s', '¿Suena /s/, /z/ o /ɪz/?',
    'La -s del plural y de la tercera persona suena s detrás de un sonido sordo (p, t, k, f): cats. Detrás de vocal o de sonido sonoro, z: dogs. Y detrás de s, z, sh, ch o j, es una sílaba más, «is»: watches.',
    [{ id: 's', label: '/s/', sub: 'cats', alt: 'books' }, { id: 'z', label: '/z/', sub: 'dogs', alt: 'pens' }, { id: 'iz', label: '/ɪz/', sub: 'watches', alt: 'buses' }], `
    cats | s | cats | gatos
    books | s | books | libros
    cups | s | cups | tazas
    likes | s | likes | le gusta
    works | s | works | trabaja
    stops | s | stops | para
    hats | s | hats | sombreros
    maps | s | maps | mapas
    shops | s | shops | tiendas
    months | s | months | meses
    laughs | s | laughs | se ríe
    streets | s | streets | calles
    dogs | z | dogs | perros
    cars | z | cars | coches
    plays | z | plays | juega
    loves | z | loves | ama
    goes | z | goes | va
    bags | z | bags | bolsos
    keys | z | keys | llaves
    rooms | z | rooms | habitaciones
    girls | z | girls | chicas
    friends | z | friends | amigos
    days | z | days | días
    lives:VERB | z | lives:VERB | vive
    watches | iz | watches | relojes
    boxes | iz | boxes | cajas
    buses | iz | buses | autobuses
    dances | iz | dances | baila
    washes | iz | washes | lava
    houses | iz | houses | casas
    glasses | iz | glasses | gafas, vasos
    oranges | iz | oranges | naranjas
    pages | iz | pages | páginas
    kisses | iz | kisses | besos
    prizes | iz | prizes | premios
    finishes | iz | finishes | termina`),
  D('prep', 'In, on, at', '¿Qué preposición va?',
    'De más grande a más pequeño. <b>in</b>: dentro de algo y periodos largos (meses, años, estaciones). <b>on</b>: superficies, días y fechas. <b>at</b>: un punto exacto, en el espacio o en el reloj.',
    [{ id: 'in', label: 'in', sub: 'in July', alt: 'in 2026' }, { id: 'on', label: 'on', sub: 'on Monday', alt: 'on Friday' }, { id: 'at', label: 'at', sub: 'at six', alt: 'at night' }], `
    ___ July | in | in July | en julio
    ___ the morning | in | in the morning | por la mañana
    ___ winter | in | in winter | en invierno
    ___ summer | in | in summer | en verano
    ___ the afternoon | in | in the afternoon | por la tarde
    ___ London | in | in London | en Londres
    ___ the kitchen | in | in the kitchen | en la cocina
    ___ a taxi | in | in a taxi | en un taxi
    ___ bed | in | in bed | en la cama
    ___ Spain | in | in Spain | en España
    ___ the car | in | in the car | en el coche
    ___ hospital | in | in hospital | en el hospital (ingresado)
    ___ the nineties | in | in the nineties | en los años noventa
    ___ Monday | on | on Monday | el lunes
    ___ my birthday | on | on my birthday | el día de mi cumpleaños
    ___ the 5th of May | on | on the 5th of May | el 5 de mayo
    ___ Friday night | on | on Friday night | el viernes por la noche
    ___ Christmas Day | on | on Christmas Day | el día de Navidad
    ___ the bus | on | on the bus | en el autobús
    ___ the wall | on | on the wall | en la pared
    ___ the table | on | on the table | en la mesa
    ___ the floor | on | on the floor | en el suelo
    ___ the left | on | on the left | a la izquierda
    ___ the internet | on | on the internet | en internet
    ___ TV | on | on TV | en la tele
    ___ the train | on | on the train | en el tren
    ___ seven o'clock | at | at seven o'clock | a las siete
    ___ night | at | at night | por la noche
    ___ the weekend | at | at the weekend | el fin de semana
    ___ Christmas | at | at Christmas | en Navidad
    ___ home | at | at home | en casa
    ___ work | at | at work | en el trabajo
    ___ the bus stop | at | at the bus stop | en la parada del autobús
    ___ midnight | at | at midnight | a medianoche
    ___ school | at | at school | en el colegio
    ___ the moment | at | at the moment | en este momento
    ___ the airport | at | at the airport | en el aeropuerto
    ___ the station | at | at the station | en la estación
    ___ the door | at | at the door | en la puerta`),
  D('mdh', 'Make, do, have', '¿Con qué verbo se dice?',
    'El español lo arregla casi todo con «hacer». En inglés, <b>make</b> es crear o producir algo; <b>do</b>, realizar una actividad o una tarea; y muchas cosas que «hacemos» o «tomamos» van con <b>have</b>. Lo demás hay que aprenderlo en pareja.',
    [{ id: 'make', label: 'make', sub: 'make a mistake', alt: 'make a cake' }, { id: 'do', label: 'do', sub: 'do homework', alt: 'do the shopping' }, { id: 'have', label: 'have', sub: 'have a shower', alt: 'have lunch' }], `
    ___ a mistake | make | make a mistake | cometer un error
    ___ a decision | make | make a decision | tomar una decisión
    ___ friends | make | make friends | hacer amigos
    ___ an effort | make | make an effort | hacer un esfuerzo
    ___ a noise | make | make a noise | hacer ruido
    ___ money | make | make money | ganar dinero
    ___ a phone call | make | make a phone call | hacer una llamada
    ___ the bed | make | make the bed | hacer la cama
    ___ a suggestion | make | make a suggestion | hacer una sugerencia
    ___ progress | make | make progress | progresar
    ___ a complaint | make | make a complaint | poner una queja
    ___ an appointment | make | make an appointment | pedir cita
    ___ plans | make | make plans | hacer planes
    ___ homework | do | do homework | hacer los deberes
    ___ the shopping | do | do the shopping | hacer la compra
    ___ exercise | do | do exercise | hacer ejercicio
    ___ business | do | do business | hacer negocios
    ___ the washing-up | do | do the washing-up | fregar los platos
    ___ a favour | do | do a favour | hacer un favor
    ___ your best | do | do your best | hacerlo lo mejor posible
    ___ the housework | do | do the housework | hacer las tareas de casa
    ___ a course | do | do a course | hacer un curso
    ___ nothing | do | do nothing | no hacer nada
    ___ research | do | do research | investigar
    ___ damage | do | do damage | hacer daño, causar daños
    ___ a good job | do | do a good job | hacer un buen trabajo
    ___ breakfast | have | have breakfast | desayunar
    ___ a shower | have | have a shower | ducharse
    ___ a party | have | have a party | hacer una fiesta
    ___ fun | have | have fun | divertirse
    ___ a rest | have | have a rest | descansar
    ___ a look | have | have a look | echar un vistazo
    ___ a drink | have | have a drink | tomar algo
    ___ a good time | have | have a good time | pasarlo bien
    ___ lunch | have | have lunch | comer (a mediodía)
    ___ a baby | have | have a baby | tener un hijo
    ___ a chat | have | have a chat | charlar
    ___ a dream | have | have a dream | tener un sueño
    ___ a headache | have | have a headache | tener dolor de cabeza`),
  D('ger', 'Detrás del verbo', '¿-ing, to o nada?',
    'Detrás de otro verbo, en español va siempre el infinitivo. En inglés depende del primero: unos piden <b>-ing</b> (enjoy doing), otros <b>to</b> (want to do) y los modales, el verbo a secas (can do).',
    [{ id: 'ing', label: '-ing', sub: 'enjoy doing', alt: 'finish doing' }, { id: 'to', label: 'to …', sub: 'want to do', alt: 'decide to do' }, { id: 'bare', label: 'a secas', sub: 'can do', alt: 'must do' }], `
    enjoy ___ | ing | I enjoy cooking. | Me gusta cocinar.
    finish ___ | ing | I finished reading. | Terminé de leer.
    avoid ___ | ing | Avoid driving at night. | Evita conducir de noche.
    mind ___ | ing | I don't mind waiting. | No me importa esperar.
    suggest ___ | ing | She suggested going out. | Propuso salir.
    keep ___ | ing | Keep walking. | Sigue andando.
    miss ___ | ing | I miss living there. | Echo de menos vivir allí.
    give up ___ | ing | He gave up smoking. | Dejó de fumar.
    practise ___ | ing | Practise speaking. | Practica hablar.
    fancy ___ | ing | Do you fancy eating out? | ¿Te apetece comer fuera?
    can't stand ___ | ing | I can't stand queuing. | No soporto hacer cola.
    look forward to ___ | ing | I look forward to seeing you. | Tengo ganas de verte.
    imagine ___ | ing | Imagine living here. | Imagina vivir aquí.
    want ___ | to | I want to go. | Quiero ir.
    decide ___ | to | We decided to stay. | Decidimos quedarnos.
    hope ___ | to | I hope to see you soon. | Espero verte pronto.
    need ___ | to | You need to rest. | Necesitas descansar.
    promise ___ | to | He promised to call. | Prometió llamar.
    agree ___ | to | They agreed to help. | Aceptaron ayudar.
    learn ___ | to | I'm learning to drive. | Estoy aprendiendo a conducir.
    plan ___ | to | We plan to travel. | Pensamos viajar.
    offer ___ | to | She offered to pay. | Se ofreció a pagar.
    refuse ___ | to | He refused to answer. | Se negó a contestar.
    manage ___ | to | I managed to finish. | Conseguí terminar.
    afford ___ | to | I can't afford to buy it. | No puedo permitirme comprarlo.
    expect ___ | to | I expect to pass. | Espero aprobar.
    can ___ | bare | I can swim. | Sé nadar.
    must ___ | bare | You must stop. | Tienes que parar.
    should ___ | bare | You should sleep. | Deberías dormir.
    will ___ | bare | It will rain. | Lloverá.
    might ___ | bare | It might snow. | Puede que nieve.
    would ___ | bare | I would go. | Yo iría.
    could ___ | bare | We could walk. | Podríamos ir andando.
    let me ___ | bare | Let me help. | Déjame ayudar.
    make me ___ | bare | You make me laugh. | Me haces reír.
    had better ___ | bare | We'd better go. | Más vale que nos vayamos.
    would rather ___ | bare | I'd rather stay. | Prefiero quedarme.`),
];
// el ejemplo que se enseña bajo cada vía: nunca el mismo que se pregunta (sería regalar la respuesta)
const bareTxt = (t) => t.toLowerCase().replace(/[^a-z' ]/g, ' ').replace(/\s+/g, ' ').trim();
export const viaSub = (v, itemText) => {
  const t = ` ${bareTxt(itemText)} `;
  return t.includes(` ${bareTxt(v.sub)} `) || bareTxt(v.sub).includes(bareTxt(itemText)) ? v.alt : v.sub;
};
export const DECK = Object.fromEntries(DECKS.map((d) => [d.id, d]));

// ---------------------------------------------------------------- verbos irregulares
export const VERBS = lines(`
  be | was | been | ser, estar
  have | had | had | tener
  do | did | done | hacer
  go | went | gone | ir
  say | said | said | decir
  get | got | got | conseguir
  make | made | made | hacer, fabricar
  know | knew | known | saber, conocer
  think | thought | thought | pensar
  take | took | taken | coger, llevar
  see | saw | seen | ver
  come | came | come | venir
  give | gave | given | dar
  find | found | found | encontrar
  tell | told | told | contar, decir
  leave | left | left | irse, dejar
  feel | felt | felt | sentir
  put | put | put | poner
  bring | brought | brought | traer
  begin | began | begun | empezar
  keep | kept | kept | guardar, seguir
  write | wrote | written | escribir
  sit | sat | sat | sentarse
  stand | stood | stood | estar de pie
  lose | lost | lost | perder
  pay | paid | paid | pagar
  meet | met | met | conocer, quedar
  run | ran | run | correr
  speak | spoke | spoken | hablar
  read | read:VBD | read:VBN | leer
  buy | bought | bought | comprar
  eat | ate | eaten | comer
  drink | drank | drunk | beber
  sleep | slept | slept | dormir
  drive | drove | driven | conducir
  fly | flew | flown | volar
  break | broke | broken | romper
  choose | chose | chosen | elegir
  forget | forgot | forgotten | olvidar
  wear | wore | worn | llevar puesto
  sing | sang | sung | cantar
  swim | swam | swum | nadar
  teach | taught | taught | enseñar
  catch | caught | caught | coger, atrapar
  sell | sold | sold | vender
  send | sent | sent | enviar
  spend | spent | spent | gastar, pasar (tiempo)
  build | built | built | construir
  fall | fell | fallen | caer
  win | won | won | ganar
  understand | understood | understood | entender
  hear | heard | heard | oír
  cut | cut | cut | cortar
  cost | cost | cost | costar
  grow | grew | grown | crecer
  draw | drew | drawn | dibujar
  throw | threw | thrown | lanzar
  ride | rode | ridden | montar
  wake | woke | woken | despertar
  steal | stole | stolen | robar
`).map((l) => {
  const [inf, past, part, es] = cut(l);
  const reg = (s, e) => { const { en, pos } = wp(s); return addWord(`${en} | ${e} | | | ${pos}`, ['gx', 'vb']).id; };
  // el pasado y el participio comparten ficha cuando son iguales (had · had)
  return { inf: reg(inf, es), past: reg(past, `pasado de «${inf}»`), part: reg(part, part === past ? `pasado de «${inf}»` : `participio de «${inf}»`), es };
});

// ---------------------------------------------------------------- el acento de la palabra
// sílabas separadas por «·» | número de la sílaba fuerte | español.  Muchas se parecen a una palabra española
// y por eso tendemos a acentuarlas donde no es (hoTEL, no HOtel; ANimal, no aniMAL).
export const STRESS = lines(`
  an·i·mal | 1 | animal
  hos·pi·tal | 1 | hospital
  fam·i·ly | 1 | familia
  cin·e·ma | 1 | cine
  pop·u·lar | 1 | popular
  dif·fi·cult | 1 | difícil
  beau·ti·ful | 1 | precioso
  tel·e·phone | 1 | teléfono
  fes·ti·val | 1 | festival
  pos·si·ble | 1 | posible
  ter·ri·ble | 1 | terrible
  cap·i·tal | 1 | capital
  doc·tor | 1 | médico
  cof·fee | 1 | café
  mu·sic | 1 | música
  stu·dent | 1 | estudiante
  ac·tor | 1 | actor
  prob·lem | 1 | problema
  ex·er·cise | 1 | ejercicio
  in·ter·net | 1 | internet
  hol·i·day | 1 | vacaciones
  yes·ter·day | 1 | ayer
  man·ag·er | 1 | gerente
  col·our | 1 | color
  com·pu·ter | 2 | ordenador
  ba·na·na | 2 | plátano
  to·ma·to | 2 | tomate
  po·ta·to | 2 | patata
  im·por·tant | 2 | importante
  to·mor·row | 2 | mañana
  De·cem·ber | 2 | diciembre
  mu·si·cian | 2 | músico
  ex·am·ple | 2 | ejemplo
  ex·pen·sive | 2 | caro
  re·mem·ber | 2 | recordar
  mu·se·um | 2 | museo
  fan·tas·tic | 2 | fantástico
  de·li·cious | 2 | delicioso
  pro·fes·sor | 2 | catedrático
  ho·tel | 2 | hotel
  po·lice | 2 | policía
  gui·tar | 2 | guitarra
  be·gin | 2 | empezar
  to·day | 2 | hoy
  be·cause | 2 | porque
  a·bout | 2 | sobre, acerca de
  Ja·pan | 2 | Japón
  ma·chine | 2 | máquina
  a·gain | 2 | otra vez
  be·tween | 2 | entre
  re·peat | 2 | repetir
  for·get | 2 | olvidar
  en·joy | 2 | disfrutar
  suc·cess | 2 | éxito
  e·vent | 2 | acontecimiento
  de·ci·sion | 2 | decisión
  um·brel·la | 2 | paraguas
  Sep·tem·ber | 2 | septiembre
  e·lev·en | 2 | once
  af·ter·noon | 3 | tarde
  Jap·a·nese | 3 | japonés
  en·gi·neer | 3 | ingeniero
  un·der·stand | 3 | entender
  mag·a·zine | 3 | revista
  kan·ga·roo | 3 | canguro
  in·tro·duce | 3 | presentar
  vol·un·teer | 3 | voluntario
  rec·om·mend | 3 | recomendar
  en·ter·tain | 3 | entretener
  sev·en·teen | 3 | diecisiete
  lem·on·ade | 3 | limonada
  dis·ap·pear | 3 | desaparecer
  Por·tu·guese | 3 | portugués
`).map((l) => {
  const [syl, n, es] = cut(l);
  const parts = syl.split('·');
  return { w: addWord(`${parts.join('')} | ${es}`, ['gx']).id, parts, a: +n - 1 };
});

// ---------------------------------------------------------------- letras mudas
export const SILENT = lines(`
  [k]nife | cuchillo
  [k]now | saber, conocer
  [k]nee | rodilla
  [w]rite | escribir
  [w]rong | incorrecto
  [w]ho | quién
  ans[w]er | respuesta
  t[w]o | dos
  s[w]ord | espada
  [h]our | hora
  [h]onest | honrado
  lis[t]en | escuchar
  cas[t]le | castillo
  Chris[t]mas | Navidad
  whis[t]le | silbato
  clim[b] | escalar
  com[b] | peine
  lam[b] | cordero
  thum[b] | pulgar
  dou[b]t | duda
  de[b]t | deuda
  ta[l]k | hablar
  wa[l]k | andar
  ha[l]f | mitad
  ca[l]m | tranquilo
  cou[l]d | podía
  shou[l]d | debería
  sa[l]mon | salmón
  i[s]land | isla
  si[g]n | señal, cartel
  forei[g]n | extranjero
  desi[g]n | diseño
  dau[gh]ter | hija
  ni[gh]t | noche
  We[d]nesday | miércoles
  han[d]some | guapo
  autum[n] | otoño
  colum[n] | columna
  [p]sychology | psicología
  recei[p]t | recibo
  cu[p]board | armario
  mus[c]le | músculo
  s[c]issors | tijeras
  g[u]itar | guitarra
  g[u]ess | adivinar
  b[u]ilding | edificio
  bisc[u]it | galleta
  fr[i]end | amigo
  bus[i]ness | negocio
  fru[i]t | fruta
  ju[i]ce | zumo
  i[r]on | hierro, plancha
`).map((l) => {
  const [src, es] = cut(l);
  const m = src.match(/^(.*)\[(.+)\](.*)$/);
  return { w: addWord(`${m[1]}${m[2]}${m[3]} | ${es}`, ['gx']).id, at: m[1].length, n: m[2].length };
});

// ---------------------------------------------------------------- deletrear
// Apellidos y nombres ingleses frecuentes, nombres españoles con letras «peligrosas» (J, G, V, Y, H, R…) y códigos
// como los de una reserva o un código postal británico. El clip dice las letras una a una.
export const SPELL = lines(`
  SMITH | apellido
  JONES | apellido
  BROWN | apellido
  TAYLOR | apellido
  WILSON | apellido
  EVANS | apellido
  GREEN | apellido
  WRIGHT | apellido
  HUGHES | apellido
  BAKER | apellido
  WHITE | apellido
  YOUNG | apellido
  GARCIA | apellido
  LOPEZ | apellido
  PEREZ | apellido
  RUIZ | apellido
  VEGA | apellido
  JIMENEZ | apellido
  JAVIER | nombre
  JORGE | nombre
  EVA | nombre
  HUGO | nombre
  IVAN | nombre
  SERGIO | nombre
  ROCIO | nombre
  QUEEN | palabra
  JUICE | palabra
  YEAR | palabra
  EIGHT | palabra
  HIGH | palabra
  WHY | palabra
  QUIZ | palabra
  XK7 | código
  GB42 | código
  E17 | código
  W1A | código
  J9V | código
  M25 | código
`).map((l) => { const [t, kind] = cut(l); return { t, kind, key: `sp_${t.toLowerCase()}` }; });
const DIGIT = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
// cómo se dice letra a letra: «S, M, I, T, H.»
export const spellText = (t) => [...t].map((c) => (/\d/.test(c) ? DIGIT[+c] : c)).join(', ') + '.';
