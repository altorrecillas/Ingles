// Comprueba los datos del curso: mínimos por lección, huecos, frases para ordenar, diálogos, palabras repetidas…
// Uso: node tools/check_course.mjs [a1|a2|b1|b2]      (sin nivel, todo el curso)
//      node tools/check_course.mjs alarm              (el apartado de centrales de alarma)
import { WORDS, BASE_N } from '../js/data/words.js';
import { COURSE, UNITS, LEVEL_UNITS, sentenceTiles, tileKey } from '../js/data/course.js';
import { VERBS } from '../js/data/pairs.js';

const ARG = process.argv[2] || '';
const ALARM_MODE = ARG === 'alarm';
let X = null;
if (ALARM_MODE) X = await import('../js/data/extras.js');

const errs = [], warns = [];
const E = (u, m) => errs.push(`[${u}] ${m}`);
const W = (u, m) => warns.push(`[${u}] ${m}`);
// el inglés del curso se escribe con apóstrofo recto (') y sin letras de otros alfabetos
function english(u, src, what = 'texto') {
  if (/[’‘`´]/.test(src)) E(u, `apóstrofo curvo o acento suelto en «${src}»: usa el recto (')`);
  if (/[А-Яа-яЁё]/.test(src)) E(u, `letras cirílicas en «${src}»`);
  const odd = src.replace(/<[^>]+>/g, '').match(/[^\x20-\x7E£€°éèáíóúñüÉÁÍÓÚÑ…—–]/g);
  if (odd) E(u, `signos raros (${[...new Set(odd)].join(' ')}) en ${what} «${src}»`);
  if (/\s{2,}/.test(src)) E(u, `espacios dobles en «${src}»`);
}
const LIST = ALARM_MODE ? X.ALARM_UNITS.map((u) => u.id) : UNITS.filter((id) => !ARG || COURSE[id].lvl === ARG);
const raw = Object.fromEntries(Object.values(LEVEL_UNITS).flat().map((u) => [u.id, u]));
const seen = new Map();
const seenKey = new Map();
const meaningWords = (es) => new Set(es.toLowerCase().replace(/\([^)]*\)/g, ' ').split(/[^a-záéíóúñü]+/).filter((x) => x.length >= 4));
const sameMeaning = (a, b) => { const A = meaningWords(a); return [...meaningWords(b)].some((x) => A.has(x)); };
// (el apartado de alarmas es independiente del viaje: puede repetir palabras del curso)
if (!ALARM_MODE) for (const id of UNITS) if (!LIST.includes(id)) for (const x of COURSE[id].words) seen.set(x.id, id);
// Primero se enseña y después se pregunta: las opciones falsas de los huecos y las palabras trampa de las frases para
// ordenar solo pueden usar palabras que el jugador ya ha visto (las del primer viaje y las de esta lección o anteriores,
// en su vocabulario, sus frases, sus huecos, sus explicaciones o sus diálogos). Una forma de una palabra vista también vale
// (goes, went, cheaper… si se ha visto go o cheap). La única excepción es el error típico de un hueco que su explicación
// aclara con todas sus letras (el falso amigo direction, hurted…).
const toks = (t) => (t.toLowerCase().replace(/<[^>]+>/g, ' ').match(/[a-z]+(?:'[a-z]+)?/g) || []);
const known = new Set();
const learn = (t) => toks(t).forEach((k) => known.add(k));
WORDS.slice(0, BASE_N).forEach((w) => learn(w.src));
function learnUnit(U) {
  U.words.forEach((x) => learn(WORDS[x.id].src));
  U.say.forEach((i) => learn(WORDS[i].src));
  U.fill.forEach((f) => learn(WORDS[f.w].src));
  U.order.forEach((o) => learn(WORDS[o.w].src));
  U.notes.forEach((n) => [...n.p.matchAll(/\{([^|}]+)\|/g)].forEach((m) => learn(m[1])));
  U.dialog?.lines.forEach((l) => learn(l.en));
}
const IRREG = { be: 'is', went: 'go', gone: 'go', was: 'be', were: 'be', been: 'be', is: 'be', are: 'be', am: 'be', had: 'have', has: 'have', did: 'do', does: 'do', done: 'do',
  better: 'good', best: 'good', worse: 'bad', worst: 'bad', children: 'child', men: 'man', women: 'woman', people: 'person', feet: 'foot', teeth: 'tooth' };
// las formas de los verbos irregulares (forgot, forgotten → forget)
for (const v of VERBS) for (const f of [v.past, v.part]) for (const form of WORDS[f].src.toLowerCase().split('/')) if (!IRREG[form]) IRREG[form] = WORDS[v.inf].src.toLowerCase();
const stems = (k) => [k, IRREG[k], k.replace(/'s$/, ''), k.replace(/n't$/, ''), k.replace(/s$/, ''), k.replace(/es$/, ''), k.replace(/ies$/, 'y'), k.replace(/ed$/, ''), k.replace(/d$/, ''), k.replace(/ied$/, 'y'),
  k.replace(/ing$/, ''), k.replace(/ing$/, 'e'), k.replace(/(.)\1(ed|ing)$/, '$1'), k.replace(/er$/, ''), k.replace(/est$/, ''), k.replace(/r$/, ''), k.replace(/st$/, ''), k.replace(/ier$/, 'y'), k.replace(/iest$/, 'y'), k.replace(/(.)\1(er|est)$/, '$1')].filter(Boolean);
const isKnown = (k) => stems(k).some((x) => known.has(x));
// si faltan lecciones de los niveles anteriores (se están escribiendo aparte), lo de los niveles superiores
// sale como aviso: se vuelve a mirar con el curso entero
const LV = ['a1', 'a2', 'b1', 'b2'];
const partial = (id) => !ALARM_MODE && LV.slice(0, LV.indexOf(COURSE[id].lvl)).some((l) => UNITS.filter((u) => COURSE[u].lvl === l).length < 12);
function untaught(id, t, what) {
  const miss = toks(t).filter((k) => !isKnown(k));
  if (miss.length) (partial(id) ? W : E)(id, `${what} «${t}» usa ${miss.map((k) => `«${k}»`).join(', ')}, que el jugador aún no ha visto: usa palabras de esta lección o de las anteriores`);
}
const ORDER = ALARM_MODE ? LIST : UNITS;
for (const id of ORDER) {
  const U = COURSE[id];
  learnUnit(U);
  if (!LIST.includes(id)) continue;
  // excepción: el error típico que la explicación del hueco aclara con todas sus letras (direction, hurted, the police is)
  const explained = (f, o) => new RegExp(`(^|[^a-z'])${o.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}($|[^a-z'])`).test((f.tip || '').replace(/<[^>]+>/g, '').toLowerCase());
  for (const f of U.fill) f.opts.filter((o) => o !== '—' && o !== f.a && !explained(f, o)).forEach((o) => untaught(id, o, 'la opción falsa'));
  for (const o of U.order) o.extra.forEach((x) => untaught(id, x, 'la palabra trampa'));
}
for (const id of LIST) {
  const U = COURSE[id];
  if (U.words.length < 12) E(id, `solo ${U.words.length} palabras (de 12 a 20)`);
  if (U.words.length > 20) E(id, `${U.words.length} palabras: demasiadas para una lección (máximo 20)`);
  if (U.say.length < 8) E(id, `solo ${U.say.length} frases (8 o más)`);
  if (U.fill.length < 6) E(id, `solo ${U.fill.length} huecos (6 o más)`);
  if (U.order.length < 3) E(id, `solo ${U.order.length} frases para ordenar (3 o más)`);
  if (U.notes.length < 2) E(id, `solo ${U.notes.length} explicaciones (2 o 3)`);
  for (const x of U.words) {
    const w = WORDS[x.id]; english(id, w.src, 'la palabra');
    if (!w.es) E(id, `sin traducción: ${w.src}`);
    if (!w.emoji) W(id, `sin emoji: ${w.src}`);
    if (/[.!?]$/.test(w.src)) E(id, `«${w.src}» es una frase: va en say, no en words`);
    if (seen.has(w.id) && seen.get(w.id) !== id) E(id, `«${w.src}» (${w.es}) ya se enseñó en ${seen.get(w.id)}`);
    // la misma palabra con una traducción casi igual (stay: «quedarse» y «quedarse, alojarse») también es repetirla;
    // con otro significado (book: libro / reservar) no
    const prev = seenKey.get(w.key);
    if (prev && prev.u !== id && prev.w.id !== w.id && sameMeaning(prev.w.es, w.es)) E(id, `«${w.src}» (${w.es}) ya se enseñó en ${prev.u} como «${prev.w.es}»`);
    if (!prev) seenKey.set(w.key, { u: id, w });
    seen.set(w.id, id);
  }
  const sayKeys = new Set(U.say.map((i) => WORDS[i].key));
  for (const i of U.say) {
    const w = WORDS[i]; english(id, w.src, 'la frase');
    if (!w.es) E(id, `frase sin traducción: ${w.src}`);
    if (w.src.length > 70) E(id, `frase muy larga (${w.src.length} letras, máximo 70): ${w.src}`);
    if (!/[.!?]$/.test(w.src)) E(id, `frase sin signo final: ${w.src}`);
  }
  for (const f of U.fill) {
    const w = WORDS[f.w]; english(id, w.src, 'el hueco'); f.opts.forEach((o) => english(id, o, 'la opción'));
    if ((f.text.match(/___/g) || []).length !== 1) E(id, `cada frase lleva un solo hueco: ${f.text}`);
    if (f.opts.length < 2 || f.opts.length > 4) E(id, `hueco con ${f.opts.length} opciones (de 2 a 4): ${f.text}`);
    if (new Set(f.opts.map((o) => o.toLowerCase())).size !== f.opts.length) E(id, `opciones repetidas: ${f.text}`);
    if (!w.es) E(id, `hueco sin traducción: ${f.text}`);
    if (!f.tip) E(id, `hueco sin explicación: ${f.text}`);
    if (f.tip && /class="cy"/.test(f.tip)) E(id, `class="cy" en una explicación: es class="en"`);
    if (w.src.length > 76) E(id, `hueco muy largo (${w.src.length} letras, máximo 76): ${w.src}`);
  }
  for (const o of U.order) {
    const w = WORDS[o.w]; english(id, w.src, 'la frase para ordenar');
    if (!w.es) E(id, `la frase para ordenar «${w.src}» tiene que estar también en say (con su traducción)`);
    else if (!sayKeys.has(w.key) && !U.fill.some((f) => f.w === w.id)) W(id, `la frase para ordenar «${w.src}» no es de esta lección`);
    const t = sentenceTiles(w.src).map(tileKey);
    if (t.length < 3 || t.length > 9) E(id, `frase para ordenar de ${t.length} palabras (de 3 a 9): ${w.src}`);
    if (!o.extra.length) E(id, `frase para ordenar sin palabras trampa: ${w.src}`);
    for (const x of o.extra) if (t.includes(tileKey(x))) E(id, `la trampa «${x}» está en la frase: ${w.src}`);
    for (const a of o.alts) if (sentenceTiles(a).map(tileKey).sort().join() !== [...t].sort().join()) E(id, `orden alternativo con otras palabras: ${a}`);
  }
  for (const n of U.notes) {
    if (!n.t || !n.p) E(id, 'explicación sin título o sin texto');
    if (/class="cy"/.test(n.p)) E(id, `class="cy" en la explicación «${n.t}»: es class="en"`);
    if (/[А-Яа-яЁё]/.test(n.p + n.t)) E(id, `letras cirílicas en la explicación «${n.t}»`);
    const chips = [...n.p.matchAll(/\{([^|}]+)\|([^}]*)\}/g)];
    if (!chips.length) E(id, `la explicación «${n.t}» no tiene ejemplos que se oigan ({inglés|español})`);
    for (const m of chips) { english(id, m[1], 'el ejemplo'); if (!m[2].trim()) E(id, `ejemplo sin traducción: ${m[1]}`); if (m[1].length > 44) E(id, `ejemplo muy largo para un botón (máximo 44): ${m[1]}`); }
    if (/\{[^|}]*\}/.test(n.p)) E(id, `ejemplo mal escrito (falta «|español») en «${n.t}»`);
  }
  if (!U.dialog) E(id, 'sin diálogo');
  else {
    const D = U.dialog;
    if (!D.title) E(id, 'diálogo sin título (#)');
    if (D.names.length !== 2 || !D.names[0] || !D.names[1]) E(id, 'diálogo sin los dos nombres (@ A, B)');
    if (D.lines.length < 5 || D.lines.length > 8) E(id, `diálogo de ${D.lines.length} líneas (de 5 a 8)`);
    if (!D.lines.some((l) => l.who === 'A') || !D.lines.some((l) => l.who === 'B')) E(id, 'el diálogo necesita las dos voces');
    for (const l of D.lines) { english(id, l.en, 'la línea'); if (!l.es) E(id, `línea de diálogo sin traducción: ${l.en}`); if (l.en.length > 90) E(id, `línea de diálogo muy larga (${l.en.length}, máximo 90): ${l.en}`); }
    if (D.qs.length < 2) E(id, 'el diálogo necesita 2 preguntas (?)');
    for (const q of D.qs) if (q.opts.length !== 3 || new Set(q.opts).size !== 3) E(id, `pregunta con opciones mal (una correcta y dos falsas, distintas): ${q.q}`);
  }
  if (!ALARM_MODE) {
    const st = raw[id]?.st || {};
    for (const k of ['name', 'es', 'title', 'mi', 'disc', 'fact']) if (st[k] == null || st[k] === '') E(id, `falta st.${k}`);
    if (st.disc && st.disc.length > 9) E(id, `st.disc «${st.disc}» no cabe en el disco del mapa (máximo 9 letras)`);
    if (st.fact && (st.fact.length < 90 || st.fact.length > 330)) W(id, `la postal (st.fact) tiene ${st.fact.length} letras: mejor entre 120 y 300`);
  }
}
// la misma palabra con dos traducciones: o son dos significados (book: libro / reservar) o es un descuido
const byKey = new Map();
// las formas de los verbos irregulares (put: «pasado de put») son otra ficha a propósito: no cuentan
const FORM = /^(pasado|participio) de /;
for (const w of WORDS) if (!w.phrase && w.es) { const k = w.key; if (byKey.has(k) && byKey.get(k).es !== w.es && !FORM.test(byKey.get(k).es) && !FORM.test(w.es)) W('vocabulario', `«${w.src}» tiene dos traducciones: «${byKey.get(k).es}» y «${w.es}». Si es la misma palabra, usa la misma`); else byKey.set(k, w); }

if (ALARM_MODE) {
  if (X.ALARM_UNITS.length < 6) E('alarm', `solo ${X.ALARM_UNITS.length} lecciones (6)`);
  for (const u of X.ALARM_UNITS) { if (!u.title || !u.sub || !u.emoji) E(u.id, 'falta title, sub o emoji'); if (!/^al_/.test(u.id)) E(u.id, 'el id tiene que empezar por al_'); }
  if (X.ALARM_BOOK.length < 7) E('book', `solo ${X.ALARM_BOOK.length} secciones del guion (7 o más)`);
  for (const sec of X.ALARM_BOOK) {
    if (!sec.t || !['op', 'cl'].includes(sec.who)) E('book', `sección sin título o sin who (op / cl): ${sec.t}`);
    if (sec.items.length < 6) E('book', `«${sec.t}»: solo ${sec.items.length} frases`);
    for (const w of sec.items) { english('book', w.src); if (!w.es) E('book', `frase sin traducción: ${w.src}`); if (w.src.length > 76) E('book', `frase muy larga: ${w.src}`); }
  }
  if (X.ALARM_CALLS.length < 8) E('calls', `solo ${X.ALARM_CALLS.length} llamadas (8)`);
  for (const D of X.ALARM_CALLS) {
    if (!D.title) E(D.id, 'llamada sin título');
    if (D.names.length !== 2 || !D.names[0] || !D.names[1]) E(D.id, 'faltan los dos nombres (@ A, B)');
    if (!D.names.some((n) => /operator/i.test(n))) E(D.id, 'una de las dos personas tiene que llamarse Operator');
    if (D.lines.length < 6 || D.lines.length > 10) E(D.id, `llamada de ${D.lines.length} líneas (de 6 a 10)`);
    for (const l of D.lines) { english(D.id, l.en); if (!l.es) E(D.id, `línea sin traducción: ${l.en}`); if (l.en.length > 90) E(D.id, `línea muy larga: ${l.en}`); }
    if (D.qs.length < 2) E(D.id, 'la llamada necesita 2 preguntas (?)');
    for (const q of D.qs) if (q.opts.length !== 3 || new Set(q.opts).size !== 3) E(D.id, `pregunta con opciones mal: ${q.q}`);
  }
}
const n = (lvl) => UNITS.filter((id) => COURSE[id].lvl === lvl).length;
console.log(ALARM_MODE ? `Central de alarmas: ${X.ALARM_UNITS.length} lecciones, ${X.ALARM_BOOK.reduce((k, s) => k + s.items.length, 0)} frases de guion, ${X.ALARM_CALLS.length} llamadas`
  : `${LIST.length} lecciones comprobadas (curso: A1 ${n('a1')}, A2 ${n('a2')}, B1 ${n('b1')}, B2 ${n('b2')}), ${WORDS.length} palabras y frases, ${UNITS.filter((id) => COURSE[id].dialog).length} diálogos`);
if (warns.length) console.log(`\nAvisos (revisar, no bloquean):\n${warns.join('\n')}`);
if (errs.length) { console.log(`\n${errs.join('\n')}\n\n${errs.length} cosas por arreglar`); process.exit(1); }
console.log('Todo bien.');
