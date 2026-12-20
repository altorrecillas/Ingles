// Lista de todo lo que el juego pronuncia → tools/speech.json
// La usan tools/make_pron.py (calcula la pronunciación de cada clip) y tools/make_audio.py (genera assets/audio/*.mp3).
// Cada clip lleva su texto, qué tipo de cosa es (letra, palabra, frase…) y qué voz lo dice:
//   m   la voz principal (británica, hombre): letras, palabras, frases y la persona A de los diálogos
//   f   la voz de mujer (británica): la persona B de los diálogos y de las llamadas
//   mu, fu   las dos voces norteamericanas: los diálogos de los viajes por Estados Unidos y Canadá
//   p0, p1, p2  las voces de «Oído fino»: cada palabra de un par mínimo se graba con tres voces distintas
// Uso: node tools/export_speech.mjs
import { writeFileSync } from 'node:fs';
import { LETTERS, SOUNDS } from '../js/data/sounds.js';
import { WORDS, findWord } from '../js/data/words.js';
import { COURSE } from '../js/data/course.js'; // el curso añade sus palabras y frases a WORDS
import { ALARM_CALLS } from '../js/data/extras.js'; // y el apartado de centrales de alarma, las suyas
import { CONTRASTS, PAIR_VOICES, pairKey, SPELL, spellText } from '../js/data/pairs.js';
import { STATIONS, SECTIONS, RANKS } from '../js/data/route.js';
import { PRAISE, OOPS } from '../js/data/praise.js';
import { audioKey } from '../js/core/text.js';

const out = new Map();
const add = (key, text, kind, voice = 'm', extra = {}) => {
  // la misma frase con y sin signos («Correct» y «Correct!») comparte clip: se queda la primera
  const bare = (x) => x.toLowerCase().replace(/[^a-z0-9']/g, '');
  if (out.has(key)) {
    if (bare(out.get(key).text) !== bare(text)) throw new Error(`Clave repetida con textos distintos: ${key} → «${out.get(key).text}» / «${text}»`);
    return;
  }
  out.set(key, { key, text, kind, voice, ...extra });
};
// el nombre de cada letra: se dice con su pronunciación exacta («eɪ», «biː»…)
LETTERS.forEach((L, i) => add(`L_${i}`, L.u, 'letter', 'm', { ipa: L.ipa }));
// las frases que solo dice una voz de diálogo (fv) no necesitan la versión de la voz principal
for (const w of WORDS) if (!w.tags.includes('fv')) add(w.key, w.src, w.phrase ? 'phrase' : 'word', 'm', w.pos ? { pos: w.pos } : {});
for (const s of STATIONS) if (s.name) add(audioKey(s.name), s.name, 'phrase');
for (const s of SECTIONS) add(audioKey(s.en), s.en, 'phrase');
for (const r of RANKS) add(audioKey(r.en), r.en, 'phrase');
for (const p of [...PRAISE, ...OOPS]) add(audioKey(p.en), p.en, 'phrase');

// diálogos y llamadas a dos voces: A es la voz de hombre; B, la de mujer. En Norteamérica, las voces de allí.
const dialogs = [...Object.values(COURSE).map((u) => u.dialog).filter(Boolean), ...ALARM_CALLS];
for (const D of dialogs) for (const l of D.lines) add(l.key, l.en, 'line', (l.who === 'B' ? 'f' : 'm') + (D.us ? 'u' : ''));

// pares mínimos de «Oído fino», con todas las voces
CONTRASTS.forEach((c) => c.pairs.forEach((p, i) => p.forEach((w, side) => {
  for (let v = 0; v < PAIR_VOICES; v++) add(pairKey(c.id, i, side, v), w.en, 'pair', `p${v}`, w.pos ? { pos: w.pos } : {});
})));
// deletreos: «S, M, I, T, H.»
for (const s of SPELL) add(s.key, spellText(s.t), 'spell', 'm', { spell: s.t });

// cada sonido tiene que tener su palabra de ejemplo
for (const s of SOUNDS) if (!findWord(s.ex)) throw new Error(`Falta la palabra de ejemplo «${s.ex}» del sonido ${s.s}`);

const list = [...out.values()];
writeFileSync(new URL('./speech.json', import.meta.url), JSON.stringify(list, null, 1));
const n = (f) => list.filter(f).length;
console.log(`${list.length} clips →  tools/speech.json  (voz principal ${n((x) => x.voice === 'm')}, voz de mujer ${n((x) => x.voice === 'f')}, voces norteamericanas ${n((x) => /u$/.test(x.voice))}, pares mínimos ${n((x) => x.kind === 'pair')})`);
