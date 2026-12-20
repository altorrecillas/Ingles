// El curso de inglés, del A1 al B2 (niveles del Marco Común Europeo; los de los exámenes A2 Key, B1 Preliminary y
// B2 First de Cambridge). Cada nivel es un viaje y está en su fichero: course_a1.js, course_a2.js, course_b1.js y
// course_b2.js. Todos con el mismo formato.
//
// Cada lección (una parada del mapa) es  { id, st, words, say, fill, order, notes, dialog }:
//   st     la parada:        { name: nombre en inglés, es: en español, title, mi: milla del viaje, disc: palabra del disco, fact: postal }
//   words  palabras nuevas:  inglés | español | emoji | apunte (formas irregulares, plural…) | clase (VERB, NOUN… solo si hay dos pronunciaciones)
//   say    frases:           inglés | español
//   fill   huecos:           frase con [correcta/otra/otra] | español | explicación   («—» como opción = no poner nada)
//   order  ordenar palabras: frase | palabras de más (trampas) | otros órdenes válidos separados por «;»
//   notes  explicaciones:    { t: título, p: texto }; {inglés|español} en el texto es un botón que se oye
//   dialog diálogo a dos voces (A: voz de hombre, B: voz de mujer) con preguntas de comprensión:
//            # título en español
//            @ nombre de A, nombre de B
//            A: frase en inglés | español
//            B: frase en inglés | español
//            ? pregunta en español | respuesta correcta | otra | otra
import { addWord, WORDS } from './words.js';
import { audioKey } from '../core/text.js';
import { A1 } from './course_a1.js';
import { A2 } from './course_a2.js';
import { B1 } from './course_b1.js';
import { B2 } from './course_b2.js';

const lines = (b) => (b || '').trim().split('\n').map((l) => l.trim()).filter(Boolean);
let TAGS = ['c', 'a1'];

export const COURSE = {};
export const LEVEL_UNITS = { a1: A1, a2: A2, b1: B1, b2: B2 };
// en los viajes por Norteamérica (B1 y B2) los diálogos suenan con acento de allí
const US = (lvl) => lvl === 'b1' || lvl === 'b2';

// un diálogo: quién habla (A: voz de hombre; B: voz de mujer), qué dice y qué se pregunta después
export function parseDialog(text, us = false) {
  const D = { title: '', names: ['', ''], lines: [], qs: [], us };
  for (const l of lines(text)) {
    if (l[0] === '#') D.title = l.slice(1).trim();
    else if (l[0] === '@') D.names = l.slice(1).split(',').map((x) => x.trim());
    else if (l[0] === '?') { const [q, a, ...rest] = l.slice(1).split('|').map((x) => x.trim()); D.qs.push({ q, a, opts: [a, ...rest] }); }
    else {
      const m = l.match(/^([AB]):\s*(.*)$/);
      if (!m) throw new Error(`Diálogo: línea que no se entiende: «${l}»`);
      const [en, es = ''] = m[2].split('|').map((x) => x.trim());
      // cada voz tiene su propio audio: la de hombre británica usa el de la frase; las demás llevan prefijo
      const pre = us ? (m[1] === 'B' ? 'uf_' : 'um_') : (m[1] === 'B' ? 'f_' : '');
      D.lines.push({ who: m[1], en, es, key: pre + audioKey(en) });
    }
  }
  return D;
}

function unit(id, { words, say, fill, order, notes = [], dialog = '' }, lvl = 'a1') {
  TAGS = ['c', lvl];
  const U = { id, lvl, words: [], say: [], fill: [], order: [], notes, dialog: null };
  for (const l of lines(words)) {
    const [en, es, emoji = '', x = '', pos = ''] = l.split('|').map((s) => s.trim());
    const w = addWord(`${en} | ${es} | ${emoji} | | ${pos}`, TAGS);
    U.words.push({ id: w.id, x });
  }
  for (const l of lines(say)) {
    const [en, es] = l.split('|').map((s) => s.trim());
    U.say.push(addWord(`${en} | ${es}`, [...TAGS, 'sent']).id);
  }
  for (const l of lines(fill)) {
    const [txt, es, tip = ''] = l.split('|').map((s) => s.trim());
    const m = txt.match(/\[([^\]]+)\]/);
    if (!m) throw new Error(`[${id}] hueco sin corchetes: «${txt}»`);
    const opts = m[1].split('/').map((s) => s.trim());
    // «—» es «aquí no va nada» (I like — music)
    const full = txt.replace(m[0], opts[0] === '—' ? '' : opts[0]).replace(/\s{2,}/g, ' ').replace(/\s+([.,!?])/g, '$1').trim();
    const w = addWord(`${full[0].toUpperCase()}${full.slice(1)} | ${es}`, [...TAGS, 'sent']);
    U.fill.push({ w: w.id, text: txt.replace(m[0], '___'), opts, a: opts[0], tip });
  }
  for (const l of lines(order)) {
    const [en, extra = '', alts = ''] = l.split('|').map((s) => s.trim());
    const w = addWord(`${en} | `, [...TAGS, 'sent']);
    U.order.push({ w: w.id, extra: extra.split(/\s+/).filter(Boolean), alts: alts.split(';').map((s) => s.trim()).filter(Boolean) });
  }
  // los botones de las explicaciones también se oyen: se registran como palabras de ejemplo
  for (const n of notes) for (const m of n.p.matchAll(/\{([^|}]+)\|([^}]*)\}/g)) addWord(`${m[1].trim()} | ${m[2].trim()}`, [...TAGS, 'ax']);
  if (dialog) {
    U.dialog = parseDialog(dialog, US(lvl));
    // la voz principal comparte clip con la frase; las demás voces solo tienen el suyo (f_…, um_…, uf_…)
    for (const d of U.dialog.lines) if (d.key === audioKey(d.en)) addWord(`${d.en} | ${d.es}`, [...TAGS, 'dlg']);
  }
  COURSE[id] = U;
}

// las palabras de una frase, como fichas para ordenar (sin signos)
export const sentenceTiles = (src) => src.replace(/[.,!?¡¿—–:;«»"“”()]/g, ' ').split(/\s+/).filter(Boolean);
export const tileKey = (t) => t.toLowerCase().replace(/’/g, "'");

for (const [lvl, list] of Object.entries(LEVEL_UNITS)) for (const u of list) unit(u.id, u, lvl);

// las paradas de cada nivel, para el mapa (js/data/route.js)
export const stationsOf = (lvl) => LEVEL_UNITS[lvl].map((u) => ({ id: u.id, ...u.st }));

// todas las lecciones del curso, en orden (A1, A2, B1 y B2)
export const UNITS = Object.keys(COURSE);

// módulos aparte, que no están en el mapa del viaje (el inglés para centrales de alarma): ver extras.js
export function addUnits(list, lvl) { for (const u of list) unit(u.id, u, lvl); }
export const registerPhrase = (en, es, tags) => addWord(`${en} | ${es}`, tags);
export const unitWords = (id) => COURSE[id].words.map((x) => WORDS[x.id]);

// ---------------------------------------------------------------- mayúsculas de las fichas
// La primera ficha de una frase se muestra en minúscula para no delatar por dónde empieza… salvo «I» y los nombres
// propios (Anna, London, Monday), que en inglés van siempre con mayúscula. Son nombres propios las palabras que
// aparecen con mayúscula en mitad de alguna frase del curso.
const PROPER = new Set(['I', 'Mr', 'Mrs', 'Ms', 'Dr', 'Tom', 'Anna', 'Emma', 'Jack', 'Lucy', 'Ben', 'Sarah', 'David', 'Maria', 'Carlos', 'Laura', 'Pablo', 'Kate', 'Mark',
  'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday', 'January', 'February', 'March', 'April', 'May', 'June', 'July', 'August',
  'September', 'October', 'November', 'December', 'English', 'Spanish', 'Spain', 'London', 'Christmas']);
const bare = (t) => t.replace(/['’].*$/, '');
export function scanProper() {
  for (const w of WORDS) {
    if (!w.phrase) continue;
    const ts = w.src.split(/\s+/);
    ts.forEach((t, i) => {
      const c = t.replace(/[^A-Za-z'’-]/g, '');
      if (i > 0 && /^[A-Z]/.test(c) && !/[.!?]["”]?$/.test(ts[i - 1])) PROPER.add(bare(c));
    });
  }
}
scanProper();
export const lowerFirst = (t) => (PROPER.has(bare(t)) ? t : t[0].toLowerCase() + t.slice(1));
