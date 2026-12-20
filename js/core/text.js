// Texto inglés: la clave del audio de cada palabra o frase, su pronunciación y cómo escribirla para quien habla español.
//
// - audioKey():  «How are you?»  →  «how_are_you_q»   (nombre del mp3 en assets/audio/)
// - ipaOf():     «house»         →  «haʊs»            (símbolos fonéticos AFI, acento británico; js/data/pron.js)
// - figurada():  «haʊs»          →  «jaus»            (pronunciación figurada: se lee como si fuera español)
//
// La figurada es una aproximación con letras españolas: z = la zeta de «zapato» (θ), j = jota suave (h), sh, ch,
// dch = una «ch» con voz (dʒ), ng. Dos señales no son españolas: «:» alarga la vocal y «ə» es la vocal neutra
// del inglés (la schwa). La tilde marca la sílaba fuerte. Lo exacto son los símbolos entre barras: /haʊs/.
import { PRON } from '../data/pron.js';

// ---------------------------------------------------------------- clave del audio
function hash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); }
export function audioKey(src) {
  const t = src.trim();
  const q = /\?["'”’)]*$/.test(t);
  let k = t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/([a-z0-9])['’](?=[a-z])/g, '$1-')   // we're ≠ were, it's ≠ its
    .replace(/&/g, ' and ').replace(/[^a-z0-9-]+/g, '_').replace(/-*_-*/g, '_').replace(/^[_-]+|[_-]+$/g, '');
  if (k.length > 72) k = `${k.slice(0, 64).replace(/_+$/, '')}_${hash(t)}`;
  return (k || 'x') + (q ? '_q' : '');
}

export const plain = (src) => src;
export const ipaOf = (src) => PRON[audioKey(src)] || '';
export const lettersOf = (src) => new Set(src.toLowerCase().replace(/[^a-z]/g, ''));
export const stripEs = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[¿?¡!.,;:()«»"]/g, '').trim();
// las palabras de una frase, en minúsculas y sin signos (I'm → i'm)
export const wordsOf = (src) => src.toLowerCase().replace(/[’]/g, "'").replace(/[^a-z0-9' -]+/g, ' ').split(/[\s-]+/).map((w) => w.replace(/^'+|'+$/g, '')).filter(Boolean);

// ---------------------------------------------------------------- sonidos (fonemas) de una transcripción
const VOWELS = [
  ['aɪə', 'aiə'], ['aʊə', 'auə'], ['eɪ', 'ei'], ['aɪ', 'ai'], ['ɔɪ', 'oi'], ['aʊ', 'au'], ['əʊ', 'ou'], ['ɪə', 'iə'], ['eə', 'eə'], ['ʊə', 'uə'],
  ['iː', 'i:'], ['ɑː', 'a:'], ['ɔː', 'o:'], ['uː', 'u:'], ['ɜː', 'ə:'],
  ['ɪ', 'i'], ['i', 'i'], ['e', 'e'], ['æ', 'a'], ['ʌ', 'a'], ['ɒ', 'o'], ['ʊ', 'u'], ['u', 'u'], ['ə', 'ə'],
];
const CONS = [
  ['tʃ', 'ch'], ['dʒ', 'dch'], ['θ', 'z'], ['ð', 'd'], ['ʃ', 'sh'], ['ʒ', 'sh'], ['ŋ', 'ng'], ['j', 'y'], ['h', 'j'], ['z', 's'],
  ...'pbtdkgfvmnlsrw'.split('').map((c) => [c, c]),
];
const ACUTE = { a: 'á', e: 'é', i: 'í', o: 'ó', u: 'ú', ə: 'ə\u0301' };

// «ˈhæpi» → [{ p: 'h', c: 1 }, { p: 'æ', v: 1, stress: 1 }, { p: 'p', c: 1 }, { p: 'i', v: 1 }]
export function phones(word) {
  const out = [];
  let i = 0, stress = 0;
  while (i < word.length) {
    const ch = word[i];
    if (ch === 'ˈ') { stress = 1; i++; continue; }
    if (ch === 'ˌ') { stress = 2; i++; continue; }
    const v = VOWELS.find(([s]) => word.startsWith(s, i));
    if (v) { out.push({ p: v[0], f: v[1], v: 1, stress }); stress = 0; i += v[0].length; continue; }
    const c = CONS.find(([s]) => word.startsWith(s, i));
    if (c) { out.push({ p: c[0], f: c[1], c: 1 }); i += c[0].length; continue; }
    i++; // signos que no son sonidos
  }
  return out;
}
// los sonidos de una palabra o frase, como conjunto de símbolos («ʃ», «iː»…)
export const soundsOf = (ipa) => new Set(ipa.split(/\s+/).flatMap((w) => phones(w).map((x) => x.p)));

// ---------------------------------------------------------------- pronunciación figurada
function figWord(word, alone) {
  const ph = phones(word);
  const nv = ph.filter((x) => x.v).length;
  let out = '';
  ph.forEach((x, k) => {
    let f = x.f;
    const next = ph[k + 1], prev = ph[k - 1];
    if (x.p === 'g' && next?.v && /^[ei]/.test(next.f)) f = 'gu';           // get → «guet», no «get»
    else if (x.p === 'ŋ' && next && (next.p === 'k' || next.p === 'g')) f = 'n'; // think → «zink»
    else if (x.p === 'j' && prev?.c) f = 'i';                                 // music → «miú:sik»
    if (x.v && x.stress === 1 && !(alone && nv === 1)) f = ACUTE[f[0]] + f.slice(1);
    out += f;
  });
  return out;
}
export function figurada(ipa) {
  if (!ipa) return '';
  const ws = ipa.trim().split(/\s+/);
  return ws.map((w) => figWord(w, ws.length === 1)).join(' ');
}
// cómo lo leería quien se fía de la ortografía y lee «a la española»: la trampa de los ejercicios de pronunciación
// («hospital» → «ospitál», «house» → «óuse», «night» → «nigt»)
const ACUTE_ES = { a: 'á', e: 'é', i: 'í', o: 'ó', u: 'ú' };
export function naive(src) {
  let s = src.toLowerCase().replace(/[^a-z]/g, '');
  if (!s) return '';
  s = s.replace(/ph/g, 'f').replace(/th/g, 't').replace(/ck/g, 'k').replace(/qu/g, 'ku').replace(/q/g, 'k').replace(/x/g, 'ks')
    .replace(/c(?=[ei])/g, 'z').replace(/c(?!h)/g, 'k').replace(/g(?=[ei])/g, 'j').replace(/y$/, 'i').replace(/y(?![aeiou])/g, 'i')
    .replace(/w/g, 'u').replace(/v/g, 'b').replace(/sh/g, 's').replace(/^h/, '').replace(/([^c])h/g, '$1').replace(/(.)\1/g, '$1');
  // la tilde, donde la pondría el español: llana si acaba en vocal, n o s; aguda si no
  const groups = [...s.matchAll(/[aeiou]+/g)];
  if (groups.length < 2) return s;
  const g = /[aeiouns]$/.test(s) ? groups[groups.length - 2] : groups[groups.length - 1];
  const k = g.index + Math.max(0, g[0].search(/[aeo]/));
  return s.slice(0, k) + ACUTE_ES[s[k]] + s.slice(k + 1);
}
// la transcripción, tal y como se enseña: entre barras
export const slashes = (ipa) => (ipa ? `/${ipa}/` : '');
