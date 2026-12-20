// Qué ejercicios lleva cada lección: paradas de sonidos, controles, lecciones del curso, reto diario y repaso.
import { SOUNDS, SOUND, LETTERS, LETTER, LETTER_GROUPS, confusables, letterConfusables } from '../data/sounds.js';
import { WORDS, BASE_N, findWord, readable } from '../data/words.js';
import { STATIONS, SECTIONS, soundsUpTo } from '../data/route.js';
import { CONTRASTS, DECK, STRESS, SILENT, SPELL } from '../data/pairs.js';
import { Rng, seedFrom } from '../core/rng.js';
import { S, dueScore, knownSounds, dayKey, done } from '../core/store.js';
import { figurada, naive } from '../core/text.js';
import { COURSE, UNITS, sentenceTiles, tileKey, lowerFirst } from '../data/course.js';
import { seen, needs } from './taught.js';

const uniq = (a) => [...new Set(a)];
// las palabras del primer viaje (las del curso y las de los juegos van aparte)
const isBase = (w) => w.id < BASE_N;
const BASE = () => WORDS.filter(isBase);
const single = (w) => !w.phrase && !w.tags.includes('sign') && /^[A-Za-z]+$/.test(w.src);

// dificultad: en las primeras paradas, 3 opciones y palabras cortas y concretas; luego, 4 opciones y de todo
let NOPT = 4;
let TIER = 2;
const tierOf = (idx) => (idx <= 2 ? 0 : idx <= 9 ? 1 : 2);

// ---------------------------------------------------------------- enseñar antes de preguntar
// Regla de la casa (ver taught.js): nunca se pregunta qué significa algo, ni cómo se dice en inglés, ni se pide
// escribirlo o montarlo desde el español, si antes no ha salido en una tarjeta de presentación.
// Tarjeta de presentación: palabras o frases con su pronunciación, lo que significan y su audio.
const card = (ws, kind, xs) => ({ type: 'vocab', ws: ws.map((w) => w.id), kind, ...(xs ? { xs } : {}) });
const chunks = (a, max) => { const n = Math.ceil(a.length / max); return Array.from({ length: n }, (_, c) => a.slice(Math.round((c * a.length) / n), Math.round(((c + 1) * a.length) / n))); };
// en controles y repasos, las preguntas que exigen saber la palabra se reservan para las que sí se han enseñado
const ASKS = new Set(['meaning', 'build']);
function seat(words, kinds, can) {
  const yes = words.filter(can), rest = words.filter((w) => !can(w));
  const out = words.map((_, i) => (ASKS.has(kinds[i % kinds.length]) && yes.length ? yes.shift() : null));
  rest.push(...yes);
  return out.map((w) => w || rest.shift());
}
// Red de seguridad: recorre un plan ya montado y, si aun así queda una pregunta sobre algo que no se ha presentado
// (ni otro día ni antes en el mismo plan), le pone delante su tarjeta. Si todo está bien montado no hace nada:
// tools/check_taught.mjs comprueba que «net.fixed» se queda en cero.
export const net = { fixed: 0 };
function enforce(items) {
  const here = new Set();
  const out = [];
  for (const it of items) {
    if (it.type === 'vocab') it.ws.forEach((id) => here.add(id));
    if (it.type === 'intro' && it.w != null) here.add(it.w);
    const miss = needs(it).filter((id) => !here.has(id) && !seen(WORDS[id]));
    if (miss.length) { net.fixed++; miss.forEach((id) => here.add(id)); out.push(card(miss.map((id) => WORDS[id]), 'catchup')); }
    out.push(it);
  }
  return out;
}
// las tarjetas, delante; las preguntas, mezcladas detrás
const cardsFirst = (items, r) => [...items.filter((it) => it.type === 'vocab'), ...r.shuffle(items.filter((it) => it.type !== 'vocab'))];

// ---------------------------------------------------------------- opciones
function letterOptions(L, r, n = NOPT) {
  const conf = r.shuffle(letterConfusables(L.u));
  const rest = r.shuffle(LETTERS.map((x) => x.u).filter((u) => u !== L.u && !conf.includes(u)));
  return r.shuffle([L.u, ...uniq([...conf.slice(0, 2), ...rest, ...conf.slice(2)]).slice(0, n - 1)]);
}
// nombres de letra (en figurada): con la trampa de cómo se llama esa letra en español
const ES_NAME = { A: 'a', B: 'be', C: 'ce', D: 'de', E: 'e', F: 'efe', G: 'je', H: 'ache', I: 'i', J: 'jota', K: 'ka', L: 'ele', M: 'eme', N: 'ene', O: 'o', P: 'pe', Q: 'cu', R: 'erre', S: 'ese', T: 'te', U: 'u', V: 'uve', W: 'uve doble', X: 'equis', Y: 'ye', Z: 'zeta' };
function nameOptions(L, r) {
  const names = new Set([L.fig]);
  // el nombre de la letra con la que más se confunde: la E inglesa suena como nuestra I…
  for (const u of r.shuffle(letterConfusables(L.u))) { if (names.size >= NOPT - 1) break; names.add(LETTER[u].fig); }
  if (!names.has(ES_NAME[L.u]) && ES_NAME[L.u].length <= 3) names.add(ES_NAME[L.u]);
  for (const x of r.shuffle(LETTERS)) { if (names.size >= NOPT) break; names.add(x.fig); }
  return r.shuffle([...names].slice(0, NOPT));
}
// ¿qué sonido tiene esta palabra? El bueno y los que se confunden con él (que no estén también en la palabra)
function soundOptions(w, s, r) {
  const conf = r.shuffle(confusables(s).filter((x) => !w.sounds.has(x)));
  const same = r.shuffle(SOUNDS.filter((x) => x.v === SOUND[s].v && x.s !== s && !w.sounds.has(x.s) && !conf.includes(x.s)).map((x) => x.s));
  return r.shuffle([s, ...[...conf, ...same].slice(0, Math.min(NOPT, 4) - 1)]);
}
// variantes falsas de una pronunciación figurada: una vocal larga por corta, una «sh» por «ch»…
const SWAP = [['i:', 'i'], ['a:', 'a'], ['o:', 'o'], ['u:', 'u'], ['ə:', 'e'], ['ə:', 'o:'], ['ə', 'e'], ['ə', 'a'], ['ei', 'e'], ['ai', 'i'], ['ou', 'o'], ['au', 'o'],
  ['sh', 'ch'], ['dch', 'y'], ['z', 's'], ['j', ''], ['v', 'b'], ['ng', 'n'], ['iə', 'ia'], ['eə', 'ea']];
const bare = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
function variants(fig, r) {
  const out = [];
  for (const [x, y] of r.shuffle(SWAP)) {
    for (const [from, to] of [[x, y], [y, x]]) {
      if (!from) continue;
      const b = bare(fig);
      const idx = [];
      for (let i = b.indexOf(from); i >= 0; i = b.indexOf(from, i + 1)) idx.push(i);
      // no partir un sonido más largo («i» dentro de «i:» o de «ei»)
      const ok = idx.filter((i) => !/[:]/.test(b[i + from.length] || '') && !(from.length === 1 && /[aeiouə]/.test(b[i - 1] || '') && /[aeiouə]/.test(from)));
      if (!ok.length) continue;
      const i = r.pick(ok);
      // se trabaja sobre la versión sin tildes y se le devuelve la tilde a la primera vocal que la llevaba
      const v = b.slice(0, i) + to + b.slice(i + from.length);
      out.push(reaccent(v, fig));
    }
  }
  return out;
}
// devuelve la tilde a la vocal que ocupa el mismo lugar (contando vocales) que en el original
function reaccent(v, orig) {
  const o = orig.normalize('NFD');
  let k = -1, n = 0;
  for (let i = 0; i < o.length; i++) { if (/[aeiouə]/.test(o[i])) { if (o[i + 1] === '\u0301') { k = n; break; } n++; } }
  if (k < 0) return v;
  let m = 0;
  for (let i = 0; i < v.length; i++) if (/[aeiouə]/.test(v[i])) { if (m === k) return (v.slice(0, i + 1) + '\u0301' + v.slice(i + 1)).normalize('NFC'); m++; }
  return v;
}
function pronOptions(w, words, r) {
  const opts = new Set([w.fig]);
  const nv = naive(w.src);
  if (nv && bare(nv) !== bare(w.fig) && r.next() < 0.85) opts.add(nv);
  for (const v of variants(w.fig, r)) { if (opts.size >= NOPT) break; if (bare(v) !== bare(w.fig)) opts.add(v); }
  for (const o of r.shuffle(words)) { if (opts.size >= NOPT) break; if (o.id !== w.id && o.fig && Math.abs(o.src.length - w.src.length) <= 2) opts.add(o.fig); }
  return r.shuffle([...opts].slice(0, NOPT));
}
function meaningOptions(w, words, r) {
  const others = r.shuffle(words.filter((o) => o.id !== w.id && o.es !== w.es && !o.phrase === !w.phrase));
  const extra = r.shuffle(BASE().filter((o) => o.id !== w.id && o.es !== w.es && !o.phrase === !w.phrase && (o.emoji || !w.emoji)));
  return r.shuffle(uniq([w.id, ...others.map((o) => o.id), ...extra.map((o) => o.id)]).slice(0, NOPT));
}
// palabras que suenan o se escriben parecido (para «¿qué palabra oyes?»)
function similarWords(w, words, r, n = NOPT - 1) {
  const score = (o) => { let s = -Math.abs(o.src.length - w.src.length); for (const c of o.letters) if (w.letters.has(c)) s += 0.5; for (const c of o.sounds) if (w.sounds.has(c)) s += 0.5; return s + r.next(); };
  const c = words.filter((o) => o.id !== w.id && o.src.toLowerCase() !== w.src.toLowerCase() && o.ipa !== w.ipa).sort((a, b) => score(b) - score(a));
  const extra = r.shuffle(BASE().filter((o) => o.id !== w.id && !o.phrase === !w.phrase && !c.includes(o)));
  return r.shuffle([w.id, ...[...c, ...extra].slice(0, n).map((o) => o.id)]);
}
// fichas de letras para escribir una palabra: las suyas y dos o tres de más
const ABC = 'abcdefghijklmnopqrstuvwxyz';
const TRAPS = { a: 'eu', e: 'ia', i: 'ey', o: 'ua', u: 'oa', c: 'ks', k: 'cq', s: 'cz', z: 's', b: 'v', v: 'bf', f: 'vp', g: 'j', j: 'gy', y: 'ij', w: 'vu', h: 'j', t: 'd', d: 't', m: 'n', n: 'm', r: 'l', l: 'r', p: 'b', q: 'k', x: 's' };
function tiles(src, r, nExtra = null) {
  const chars = [...src.toLowerCase()].filter((c) => /[a-z0-9]/.test(c));
  const n = nExtra ?? Math.min(chars.length > 8 ? 2 : 3, TIER + 1);
  const extra = [];
  for (const c of r.shuffle(chars)) for (const t of r.shuffle([...(TRAPS[c] || '')])) { if (extra.length < n && !chars.includes(t) && !extra.includes(t)) extra.push(t); }
  for (const t of r.shuffle([...ABC])) { if (extra.length >= n) break; if (!chars.includes(t) && !extra.includes(t)) extra.push(t); }
  return r.shuffle([...chars, ...extra]);
}

// ---------------------------------------------------------------- piezas
const ex = {
  intro: (x) => ({ type: 'intro', S: x.s, w: findWord(x.ex).id }),
  group: (ss) => ({ type: 'group', Ss: ss }),
  letters: (g) => ({ type: 'letters', g }),
  listenLetter: (L, r) => ({ type: 'listen_letter', L: L.u, opts: letterOptions(L, r) }),
  letterName: (L, r) => ({ type: 'letter_name', L: L.u, opts: nameOptions(L, r) }),
  letterPairs: (Ls, r) => ({ type: 'pairs', kind: 'letters', ks: r.shuffle(Ls.map((L) => L.u)).slice(0, 5) }),
  soundPairs: (ss, r) => ({ type: 'pairs', kind: 'sounds', ks: r.shuffle(ss).slice(0, 5) }),
  spell: (sp, r) => ({ type: 'build', mode: 'spell', sp: sp.t, key: sp.key, hint: sp.kind, tiles: tiles(sp.t, r, 3).map((c) => c.toUpperCase()) }),
  whichSound: (w, s, r) => ({ type: 'which_sound', w: w.id, S: s, opts: soundOptions(w, s, r) }),
  minimal: (c, i, r) => ({ type: 'minimal', c: c.id, i, t: r.int(2), v: r.int(3) }),
  wordPron: (w, words, r) => ({ type: 'word_pron', w: w.id, opts: pronOptions(w, words, r) }),
  wordMeaning: (w, words, r, sign) => ({ type: 'word_meaning', w: w.id, opts: meaningOptions(w, words, r), sign }),
  listenWord: (w, words, r) => ({ type: 'listen_word', w: w.id, opts: similarWords(w, words, r) }),
  build: (w, r, mode) => ({ type: 'build', w: w.id, tiles: tiles(w.src, r), mode }),
  via: (deck, k) => ({ type: 'choice', kind: 'via', deck, k, w: DECK[deck].items[k].w }),
  stress: (k) => ({ type: 'tap', kind: 'stress', k, w: STRESS[k].w }),
  silent: (k) => ({ type: 'tap', kind: 'silent', k, w: SILENT[k].w }),
  speak: (w) => ({ type: 'speak', w: w.id }),
};
const canSpeak = () => S.set.speak !== false;

// palabras para practicar unos sonidos: mejor las que solo tienen sonidos ya vistos
// al principio, palabras cortas, concretas (con dibujo) y que se parecen al español; después, más largas y abstractas
const MAXLEN = [5, 7, 10];
function pickWords(known, fresh, r, n, filter = () => true) {
  const all = BASE().filter((w) => single(w) && w.ipa && !w.tags.includes('sign') && filter(w));
  const ease = (w) => w.src.length + (w.emoji && !w.tags.includes('fn') ? 0 : 4) - (w.tags.includes('cog') ? 1 : 0) + (readable(w, known) ? 0 : 3) + r.next() * 3;
  const fit = (a) => {
    const ok = a.filter((w) => w.src.length <= MAXLEN[TIER]);
    return TIER < 2 ? ok.sort((x, y) => ease(x) - ease(y)) : r.shuffle(ok);
  };
  const withNew = all.filter((w) => [...w.sounds].some((c) => fresh.has(c)));
  const a = fit(withNew);
  const b = fit(all.filter((w) => !a.includes(w) && readable(w, known)));
  return [...a, ...b].slice(0, n);
}
// una palabra que sirva para preguntar por un sonido: lo tiene y no tiene los que se confunden con él
function wordsFor(s, r, pool = BASE()) {
  const conf = confusables(s);
  const exs = new Set(SOUNDS.map((x) => x.ex));
  return r.shuffle(pool.filter((w) => single(w) && w.sounds.has(s) && w.emoji && w.src.length <= 8 && !exs.has(w.src) && conf.some((c) => !w.sounds.has(c))
    && [...w.sounds].filter((x) => SOUND[x]?.v === SOUND[s].v).length <= 2));
}

// reparte los ejercicios de palabras entre los tipos
// can(w): si la palabra ya se ha enseñado. Si no, en vez de «¿qué significa?» se pregunta cómo se pronuncia,
// y en vez de escribirla desde el español, se escribe lo que se oye (dictado)
const KIND_RANK = { pron: 1, meaning: 2, build: 3, listen: 4, dictation: 5 };
function wordExercises(words, r, kinds, { sorted = false, can = seen } = {}) {
  const all = BASE().filter((w) => single(w) && w.ipa);
  const items = [];
  // de fácil a difícil: primero cómo suena, luego qué significa, escribirla y, al final, oírla y escribir lo que oyes
  if (sorted) { words = words.slice().sort((a, b) => a.src.length - b.src.length); kinds = kinds.slice(0, words.length).sort((a, b) => KIND_RANK[a] - KIND_RANK[b]); }
  words.forEach((w, i) => {
    let k = kinds[i % kinds.length];
    if (k === 'meaning' && (!w.emoji || w.tags.includes('fn')) && TIER < 2) k = 'pron';
    if (k === 'meaning' && !can(w)) k = 'pron';
    if (k === 'build' && !can(w)) k = 'dictation';
    if (k === 'pron') items.push(ex.wordPron(w, all, r));
    else if (k === 'meaning') items.push(ex.wordMeaning(w, all, r));
    else if (k === 'listen') items.push(ex.listenWord(w, all, r));
    else if (k === 'build') items.push(ex.build(w, r, 'es'));
    else if (k === 'dictation') items.push(ex.build(w, r, 'listen'));
  });
  return items;
}

// ---------------------------------------------------------------- Londres: el abecedario
function abcLesson(r, replay) {
  const items = [];
  const byGroup = LETTER_GROUPS.map((g) => [...g.ls].map((u) => LETTER[u]));
  if (!replay) {
    items.push({ type: 'info', id: 'abc' });
    byGroup.forEach((Ls, g) => {
      items.push(ex.letters(g));
      const pick = r.shuffle(Ls);
      items.push(ex.listenLetter(pick[0], r));
      if (Ls.length > 2) items.push(ex.letterName(pick[1], r));
    });
    // las cuatro que más se confunden: A, E, I y R
    r.shuffle(['A', 'E', 'I', 'R', 'G', 'J']).slice(0, 3).forEach((u, i) => items.push(i % 2 ? ex.letterName(LETTER[u], r) : ex.listenLetter(LETTER[u], r)));
    items.push(ex.letterPairs(['A', 'E', 'I', 'G', 'J', 'R', 'Y', 'H', 'W', 'K'].map((u) => LETTER[u]), r));
    items.push({ type: 'info', id: 'spelling' });
    r.shuffle(SPELL.filter((s) => s.t.length <= 5 && s.kind !== 'código')).slice(0, 3).forEach((s) => items.push(ex.spell(s, r)));
  } else {
    const Ls = r.shuffle(LETTERS.slice()).sort((a, b) => dueScore(S.L[`#${b.u}`]) - dueScore(S.L[`#${a.u}`]) + (r.next() - 0.5) * 3);
    Ls.slice(0, 5).forEach((L) => items.push(ex.listenLetter(L, r)));
    Ls.slice(5, 9).forEach((L) => items.push(ex.letterName(L, r)));
    items.push(ex.letterPairs(Ls.slice(0, 8), r));
    r.shuffle(SPELL).slice(0, 4).forEach((s) => items.push(ex.spell(s, r)));
  }
  return items;
}

// ---------------------------------------------------------------- paradas de sonidos
// qué contrastes de «Oído fino» se entrenan en cada parada
const EAR = { stevenage: ['ii', 'uu'], peterborough: ['ae', 'aa', 'ea'], grantham: ['wo', 'oo'], newark: ['ei', 'ou'], doncaster: ['bv', 'sz'],
  york: ['shch', 'ssh', 'chj', 'jy'], darlington: ['tht', 'dh'], durham: ['h', 'ng', 'mn'], newcastle: ['ed'] };
const INFO_FIRST = { stevenage: 'ipa', grantham: 'schwa', newark: 'diph', darlington: 'aspire', durham: 'sliquid' };
const contrast = (id) => CONTRASTS.find((c) => c.id === id);
function minimals(ids, r, n) {
  // repartidos entre los contrastes de la parada: uno de cada antes de repetir
  const by = ids.map((id) => r.shuffle(contrast(id).pairs.map((_, i) => i)).map((i) => [contrast(id), i]));
  const res = [];
  for (let k = 0; res.length < n && k < 9; k++) for (const list of r.shuffle(by)) if (list[k] && res.length < n) res.push(ex.minimal(list[k][0], list[k][1], r));
  return res;
}
function soundsLesson(st, idx, r, replay) {
  const fresh = new Set(st.learn);
  const known = soundsUpTo(idx);
  const NS = st.learn.map((s) => SOUND[s]);
  const items = [];
  const friends = [...(st.friends || []), ...(NS.filter((x) => x.kind === 'amigo').length >= 3 ? NS.filter((x) => x.kind === 'amigo').map((x) => x.s) : [])];
  const solo = NS.filter((x) => !friends.includes(x.s));
  if (!replay) {
    if (INFO_FIRST[st.id]) items.push({ type: 'info', id: INFO_FIRST[st.id] });
    if (friends.length) {
      items.push(ex.group(friends));
      for (const s of r.sample(friends, 2)) { const w = wordsFor(s, r)[0]; if (w) items.push(ex.whichSound(w, s, r)); }
    }
    for (const x of solo) {
      items.push(ex.intro(x));
      const w = wordsFor(x.s, r)[0];
      if (w) items.push(ex.whichSound(w, x.s, r));
    }
  } else {
    for (const x of r.shuffle(NS).slice(0, 4)) { const w = wordsFor(x.s, r)[0]; if (w) items.push(ex.whichSound(w, x.s, r)); }
  }
  // el oído: pares mínimos con los sonidos de la parada
  if (EAR[st.id]) items.push(...minimals(EAR[st.id], r, replay ? 4 : 3));
  const pairSounds = uniq([...solo.map((x) => x.s), ...r.shuffle([...known].filter((s) => !fresh.has(s) && SOUND[s].kind !== 'amigo'))]);
  if (pairSounds.length >= 4) items.push(ex.soundPairs(pairSounds.slice(0, 5), r));
  const words = pickWords(known, fresh, r, replay ? 8 : Math.max(4, Math.min(6, 22 - items.length)));
  const KINDS = [
    ['pron', 'meaning', 'pron', 'meaning', 'listen', 'build', 'meaning', 'pron'],
    ['pron', 'meaning', 'listen', 'pron', 'build', 'dictation', 'meaning', 'listen'],
    ['pron', 'meaning', 'listen', 'dictation', 'pron', 'build', 'meaning', 'dictation'],
  ][TIER];
  // las palabras de la parada se presentan en una tarjeta antes de practicarlas (las ya enseñadas otro día, no)
  const news = words.filter((w) => !seen(w)).slice(0, 6);
  if (news.length) items.push(card(news, 'sounds'));
  items.push(...wordExercises(words, r, KINDS, { sorted: true, can: (w) => seen(w) || news.includes(w) }));
  // y decirlo: una palabra con un sonido nuevo
  if (canSpeak()) { const w = pickWords(known, fresh, r, 12).filter((x) => x.src.length >= 3 && !words.includes(x))[0]; if (w) items.push(ex.speak(w)); }
  return items;
}

// ---------------------------------------------------------------- Newcastle: los finales -ed y -s
function endingsLesson(r, replay) {
  const pick = (deck, n) => { const d = DECK[deck]; const by = d.vias.map((v) => r.shuffle(d.items.map((x, k) => [x, k]).filter(([x]) => x.a === v.id))); const out = []; for (let k = 0; out.length < n; k++) for (const l of by) if (l[k] && out.length < n) out.push(ex.via(deck, l[k][1])); return r.shuffle(out); };
  const items = [];
  if (!replay) items.push({ type: 'info', id: 'ed' });
  items.push(...pick('ed', replay ? 5 : 6));
  items.push(...minimals(['ed'], r, 2));
  if (!replay) items.push({ type: 'info', id: 'es' });
  items.push(...pick('s', replay ? 5 : 6));
  const ws = r.shuffle([...DECK.ed.items, ...DECK.s.items].map((x) => WORDS[x.w]));
  ws.slice(0, 2).forEach((w) => items.push(ex.listenWord(w, ws, r)));
  ws.slice(2, 4).forEach((w) => items.push(ex.wordPron(w, ws, r)));
  if (canSpeak()) items.push(ex.speak(ws[4]));
  return items;
}
// ---------------------------------------------------------------- Alnmouth: letras mudas
function silentLesson(r, replay) {
  const ks = r.shuffle(SILENT.map((_, k) => k));
  const ws = SILENT.map((x) => WORDS[x.w]);
  const items = replay ? [] : [{ type: 'info', id: 'silent' }];
  ks.slice(0, replay ? 7 : 8).forEach((k) => items.push(ex.silent(k)));
  ks.slice(8, 11).forEach((k) => items.push(ex.wordPron(ws[k], ws, r)));
  ks.slice(11, 13).forEach((k) => items.push(ex.listenWord(ws[k], ws, r)));
  ks.slice(13, 15).forEach((k) => items.push(ex.build(ws[k], r, 'listen')));
  if (canSpeak()) items.push(ex.speak(ws[ks[15]]));
  return items;
}
// ---------------------------------------------------------------- Berwick: el acento y el ritmo
const RH = () => BASE().filter((w) => w.tags.includes('rh'));
const listenPhrase = (w, among, r) => ({ type: 'listen_word', w: w.id, opts: r.shuffle([w.id, ...r.sample(among.filter((o) => o.id !== w.id), 3).map((o) => o.id)]) });
function rhythmLesson(r, replay) {
  const ks = r.shuffle(STRESS.map((_, k) => k));
  // repartidas entre primera, segunda y tercera sílaba
  const by = [0, 1, 2].map((a) => ks.filter((k) => STRESS[k].a === a));
  const pick = [...by[0].slice(0, 3), ...by[1].slice(0, 3), ...by[2].slice(0, 2)];
  const items = replay ? [] : [{ type: 'info', id: 'stress' }];
  r.shuffle(pick).forEach((k) => items.push(ex.stress(k)));
  if (!replay) items.push({ type: 'info', id: 'weak' });
  // cinco frases por visita: se presentan, se oyen, se entienden y se montan; luego se dicen
  const rh = r.shuffle(RH()), mine = rh.slice(0, 5);
  const news = mine.filter((w) => !seen(w));
  if (news.length) items.push(card(news, 'phrases'));
  mine.slice(0, 2).forEach((w) => items.push(listenPhrase(w, rh, r)));
  mine.slice(2, 4).forEach((w) => items.push(ex.wordMeaning(w, rh, r)));
  items.push(phraseOrder(mine[4], r, 'es'), phraseOrder(mine[0], r, 'listen'));
  if (canSpeak()) mine.slice(1, 3).forEach((w) => items.push(ex.speak(w)));
  return items;
}
// ordenar las palabras de una frase del primer viaje (las trampas son palabras de otras frases)
function phraseOrder(w, r, mode = 'listen') {
  const ts = sentenceTiles(w.src).map((t, i) => (i === 0 ? lowerFirst(t) : t));
  const own = new Set(ts.map(tileKey));
  const others = uniq(BASE().filter((o) => o.phrase && o.id !== w.id).flatMap((o) => sentenceTiles(o.src).slice(1))).filter((t) => !own.has(tileKey(t)));
  return { type: 'order', w: w.id, mode, tiles: r.shuffle([...ts, ...r.sample(others, 2)]), alts: [] };
}
// ---------------------------------------------------------------- Dunbar: carteles y frases para el viaje
function phrasesLesson(r, replay) {
  const signs = r.shuffle(BASE().filter((w) => w.tags.includes('sign')));
  const fr = BASE().filter((w) => w.phrase && !w.tags.includes('rh') && !w.tags.includes('sign'));
  const items = replay ? [] : [{ type: 'info', id: 'signs' }];
  // los carteles: primero se enseñan (de cuatro en cuatro) y luego se pregunta qué significan
  const sg = signs.slice(0, replay ? 4 : 6);
  const sNews = sg.filter((w) => !seen(w));
  if (sNews.length) items.push(card(sNews, 'signs'));
  r.shuffle(sg).slice(0, replay ? 3 : 4).forEach((w) => items.push(ex.wordMeaning(w, signs, r, true)));
  if (!replay) items.push({ type: 'info', id: 'phrases' });
  // ocho frases por visita: las cuatro imprescindibles y cuatro más, que cambian al repetir la parada
  const first = ['Excuse me.', 'Thank you.', "I don't understand.", 'How much is it?'].map((p) => findWord(p)).filter(Boolean);
  const groups = [first, r.shuffle(fr.filter((w) => !first.includes(w))).slice(0, 4)];
  for (const g of groups) {
    const news = g.filter((w) => !seen(w));
    if (news.length) items.push(card(news, 'phrases'));
    r.shuffle(g).slice(0, 3).forEach((w) => items.push(ex.wordMeaning(w, fr, r)));
  }
  const mine = groups.flat();
  r.shuffle(mine).slice(0, 2).forEach((w) => items.push(listenPhrase(w, mine, r)));
  mine.filter((w) => sentenceTiles(w.src).length >= 3 && sentenceTiles(w.src).length <= 7).slice(0, 2).forEach((w, i) => items.push(phraseOrder(w, r, i ? 'listen' : 'es')));
  if (canSpeak()) r.shuffle(mine.filter((w) => sayable(w, 5))).slice(0, 2).forEach((w) => items.push(ex.speak(w)));
  return items;
}

// ---------------------------------------------------------------- controles y examen final del primer viaje
function examLesson(idx, r, n, final = false) {
  const known = soundsUpTo(idx);
  const sec = STATIONS[idx].sec;
  const mine = STATIONS.filter((s, i) => (final || s.sec === sec) && i <= idx);
  const focus = new Set(mine.flatMap((s) => s.learn || []));
  const ears = mine.flatMap((s) => EAR[s.id] || []);
  const items = [];
  const fs = r.shuffle([...focus].filter((s) => SOUND[s].kind !== 'amigo'));
  fs.slice(0, final ? 3 : 4).forEach((s) => { const w = wordsFor(s, r)[0]; if (w) items.push(ex.whichSound(w, s, r)); });
  items.push(...minimals(ears, r, 4));
  if (final) {
    r.shuffle(LETTERS.slice()).slice(0, 2).forEach((L, i) => items.push(i ? ex.letterName(L, r) : ex.listenLetter(L, r)));
    items.push(ex.spell(r.pick(SPELL), r));
    for (const d of ['ed', 's']) items.push(ex.via(d, r.int(DECK[d].items.length)));
    items.push(ex.stress(r.int(STRESS.length)), ex.silent(r.int(SILENT.length)));
    // una frase: si ya te la enseñaron, qué quiere decir; si no (entras por la prueba de nivel), oírla
    const fr = BASE().filter((w) => w.phrase && !w.tags.includes('sign'));
    const known1 = r.shuffle(fr.filter(seen))[0];
    items.push(known1 ? ex.wordMeaning(known1, fr, r) : listenPhrase(r.pick(fr), fr, r));
  }
  // entran algunas palabras ya enseñadas, para poder preguntar qué significan; de las demás, cómo suenan y cómo se escriben
  const cand = pickWords(known, focus, r, 60);
  const words = r.shuffle(uniq([...cand.filter(seen).slice(0, 4), ...cand]).slice(0, Math.max(3, n - items.length)));
  const KINDS = ['pron', 'meaning', 'listen', 'pron', 'dictation', 'meaning', 'build', 'listen'];
  items.push(...wordExercises(seat(words, KINDS, seen), r, KINDS));
  return r.shuffle(items);
}

// ---------------------------------------------------------------- el curso: A1, A2, B1 y B2
const uniqW = (a) => [...new Map(a.map((w) => [w.id, w])).values()];
let UL = UNITS; // las lecciones entre las que se buscan repasos y opciones falsas (el curso, o un módulo aparte)
function range(from, to) {
  const ids = UL.slice(Math.max(0, from), to + 1);
  return {
    ids,
    words: uniqW(ids.flatMap((u) => COURSE[u].words.map((x) => WORDS[x.id]))),
    sents: uniqW(ids.flatMap((u) => COURSE[u].say.map((i) => WORDS[i]))),
    fills: ids.flatMap((u) => COURSE[u].fill),
    orders: ids.flatMap((u) => COURSE[u].order),
  };
}
// las opciones falsas salen solo de lo ya visto (hasta la lección U_MAX) y, si se puede, de lecciones cercanas
let U_MAX = UNITS.length - 1;
const SEEN = () => range(Math.max(0, Math.min(U_MAX, UL.length - 1) - 11), Math.min(U_MAX, UL.length - 1));
// el vocabulario de las lecciones («términos», aunque tengan varias palabras: «post office», «false alarm») frente a las frases
let TERMS = null, TERMS_N = -1;
function isTerm(w) {
  const n = Object.keys(COURSE).length;
  if (n !== TERMS_N) { TERMS = new Set(Object.values(COURSE).flatMap((U) => U.words.map((x) => x.id))); TERMS_N = n; }
  return TERMS.has(w.id);
}
// opciones del mismo tipo (término con términos, frase con frases): primero las de la misma lección
function uOpts(w, near, r, n = 4) {
  const t = isTerm(w);
  const same = (o) => o.id !== w.id && o.es !== w.es && isTerm(o) === t && o.src.toLowerCase() !== w.src.toLowerCase();
  const far = t ? SEEN().words : SEEN().sents;
  return r.shuffle(uniq([w.id, ...r.shuffle(near.filter(same)).map((o) => o.id), ...r.shuffle(far.filter(same)).map((o) => o.id)]).slice(0, n));
}
function uSimilar(w, near, r, n = 3) {
  const t = isTerm(w);
  const far = t ? SEEN().words : SEEN().sents;
  const score = (o) => { let k = -Math.abs(o.src.length - w.src.length) * 0.5; for (const c of o.letters) if (w.letters.has(c)) k += 0.6; return k + r.next() * 2; };
  const c = uniqW([...near, ...far]).filter((o) => o.id !== w.id && isTerm(o) === t && o.src.toLowerCase() !== w.src.toLowerCase()).sort((a, b) => score(b) - score(a));
  return r.shuffle([w.id, ...c.slice(0, n).map((o) => o.id)]);
}
const cu = {
  // long: se pinta como frase (lista) y no como palabra (rejilla)
  meaning: (w, near, r) => ({ type: 'word_meaning', w: w.id, opts: uOpts(w, near, r), course: true, long: !isTerm(w) }),
  esEn: (w, near, r) => ({ type: 'es_en', w: w.id, opts: uOpts(w, near, r), long: !isTerm(w) }),
  listen: (w, near, r) => ({ type: 'listen_word', w: w.id, opts: uSimilar(w, near, r), long: !isTerm(w) }),
  pron: (w, near, r) => ({ type: 'word_pron', w: w.id, opts: pronOptions(w, near.filter((o) => o.fig && single(o)), r) }),
  pairs: (ws, r) => ({ type: 'wpairs', ws: r.shuffle(ws).slice(0, 5).map((w) => w.id) }),
  fill: (f, r) => ({ type: 'choice', kind: 'fill', w: f.w, text: f.text, opts: r.shuffle(f.opts), a: f.a, tip: f.tip }),
  order: (o, r, mode = 'es') => {
    const ts = sentenceTiles(WORDS[o.w].src).map((t, i) => (i === 0 ? lowerFirst(t) : t));
    return { type: 'order', w: o.w, mode, tiles: r.shuffle([...ts, ...o.extra]), alts: o.alts };
  },
  dictation: (w, r) => ({ type: 'build', w: w.id, tiles: tiles(w.src, r, 3), mode: 'listen' }),
  speak: (w) => ({ type: 'speak', w: w.id }),
  dialog: (u) => ({ type: 'dialog', u }),
};
// lo que más falla o hace más que no ves, primero
const due = (w) => dueScore(S.W[w.plain.toLowerCase()]);
const byDue = (a, r) => a.slice().sort((x, y) => due(WORDS[y.w ?? y.id]) - due(WORDS[x.w ?? x.id]) + (r.next() - 0.5) * 2);

const sayable = (w, max = 6) => { const n = sentenceTiles(w.src).length; return n >= 2 && n <= max; };
function unitLesson(st, r, replay) {
  const U = COURSE[st.id], ui = UL.indexOf(st.id);
  U_MAX = ui;
  // todo el vocabulario de la lección, también lo que tiene varias palabras («post office», «false alarm»)
  const vocab = U.words.map((x) => WORDS[x.id]);
  const xOf = (w) => U.words.find((x) => x.id === w.id).x;
  const vcard = (ws) => card(ws, 'words', ws.map(xOf));
  const terms = vocab.filter((w) => single(w) || !w.phrase);
  const items = [];
  if (!replay) {
    if (U.notes[0]) items.push({ type: 'note', u: st.id, n: 0 });
    // palabras nuevas en tandas de 5 o 6: se presentan y enseguida se practican
    chunks(vocab, 6).forEach((ch, c) => {
      items.push(vcard(ch));
      const [a, b] = r.shuffle(ch);
      items.push(cu.meaning(a, vocab, r));
      if (b && c < 2) items.push(cu.esEn(b, vocab, r));
    });
  } else {
    // al repetir no se vuelven a presentar… salvo las que nunca llegaron a salir en una tarjeta
    chunks(vocab.filter((w) => !seen(w)), 6).forEach((ch) => items.push(vcard(ch)));
    const sm = r.shuffle(vocab).slice(0, 5);
    sm.slice(0, 3).forEach((w) => items.push(cu.meaning(w, vocab, r)));
    sm.slice(3).forEach((w) => items.push(cu.esEn(w, vocab, r)));
  }
  items.push(cu.pairs(vocab, r));
  r.shuffle(vocab).slice(0, replay ? 2 : 1).forEach((w) => items.push(cu.listen(w, vocab, r)));
  // cómo suena: una palabra nueva cuya pronunciación no se adivina por cómo se escribe
  const tricky = r.shuffle(terms.filter((w) => single(w) && w.fig && bare(naive(w.src)) !== bare(w.fig)));
  tricky.slice(0, replay ? 2 : 1).forEach((w) => items.push(cu.pron(w, terms, r)));
  if (!replay) U.notes.slice(1).forEach((_, k) => items.push({ type: 'note', u: st.id, n: k + 1 }));
  // las frases de la lección también se presentan antes de preguntarlas: en tandas, con una pregunta después de cada una
  const sents = U.say.map((i) => WORDS[i]);
  const phrases = uniqW([...sents, ...U.order.map((o) => WORDS[o.w])]);
  const mixed = r.shuffle(sents);
  if (!replay) {
    chunks(phrases, 5).forEach((ch, c) => {
      items.push(card(ch, 'phrases'));
      const own = r.shuffle(ch.filter((w) => sents.includes(w)));
      if (own[0]) items.push(c % 2 ? cu.listen(own[0], sents, r) : cu.meaning(own[0], sents, r));
    });
  } else {
    chunks(phrases.filter((w) => !seen(w)), 5).forEach((ch) => items.push(card(ch, 'phrases')));
    items.push(cu.meaning(mixed[0], sents, r));
    items.push(cu.listen(mixed[1] || mixed[0], sents, r));
  }
  (replay ? r.shuffle(U.fill) : U.fill).slice(0, 4).forEach((f) => items.push(cu.fill(f, r)));
  // hablar: decir en voz alta un par de frases cortas
  if (canSpeak()) mixed.filter((w) => sayable(w)).slice(2, replay ? 3 : 4).forEach((w) => items.push(cu.speak(w)));
  const ords = replay ? r.shuffle(U.order) : U.order;
  if (ords[0]) items.push(cu.order(ords[0], r, 'es'));
  if (ords[1]) items.push(cu.order(ords[1], r, 'listen'));
  // entender: una conversación a dos voces
  if (U.dialog) items.push(cu.dialog(st.id));
  const short = r.shuffle(terms.filter((w) => single(w) && w.src.length <= 9));
  if (short[0]) items.push(cu.dictation(short[0], r));
  // un poco de repaso de las lecciones anteriores
  if (ui > 0) {
    const prev = range(Math.max(0, ui - 12), ui - 1);
    byDue(prev.fills, r).slice(0, replay ? 2 : 1).forEach((x) => items.push(cu.fill(x, r)));
  }
  return items;
}

// controles y examen final de cada nivel, con las partes de un examen de verdad:
// gramática y vocabulario (Use of English), lectura, comprensión auditiva y escritura
function unitExam(st, idx, r, final) {
  const lvl = st.lvl;
  const mine = UNITS.filter((u) => COURSE[u].lvl === lvl);
  const before = STATIONS.slice(0, idx).filter((s) => s.type === 'unit' && s.lvl === lvl).map((s) => UNITS.indexOf(s.id));
  const lastCtl = STATIONS.slice(0, idx).map((s, i) => (s.type === 'ucontrol' && s.lvl === lvl ? i : -1)).filter((i) => i >= 0).pop();
  const last = Math.max(...before);
  // el control repasa desde el control anterior; el examen final, todo su nivel
  const first = UNITS.indexOf(mine[0]);
  const fromU = final || lastCtl == null ? first : first + STATIONS.slice(0, lastCtl).filter((s) => s.type === 'unit' && s.lvl === lvl).length;
  const P = range(Math.min(fromU, last), last);
  U_MAX = last;
  const items = [];
  const sec = (title) => final && items.push({ type: 'info', id: 'usec', title });
  if (final) items.push({ type: 'info', id: 'ufinal', lvl });
  sec('Gramática y vocabulario');
  const fills = r.shuffle(P.fills), nFill = final ? 7 : 5;
  fills.slice(0, nFill).forEach((f) => items.push(cu.fill(f, r)));
  // solo entra lo que se ha enseñado en una tarjeta; lo demás se pide oírlo o completarlo (con la traducción delante)
  const knownW = r.shuffle(P.words.filter(seen));
  knownW.slice(0, 2).forEach((w) => items.push(cu.esEn(w, P.words, r)));
  fills.slice(nFill, nFill + 2 - Math.min(2, knownW.length)).forEach((f) => items.push(cu.fill(f, r)));
  sec('Lectura');
  const nRead = final ? 3 : 2;
  const read = r.shuffle(P.sents.filter(seen)).slice(0, nRead);
  read.forEach((w) => items.push(cu.meaning(w, P.sents, r)));
  fills.slice(nFill + 2, nFill + 2 + nRead - read.length).forEach((f) => items.push(cu.fill(f, r)));
  sec('Comprensión auditiva');
  r.shuffle(P.sents).slice(0, 2).forEach((w) => items.push(cu.listen(w, P.sents, r)));
  const dlg = r.shuffle(P.ids.filter((u) => COURSE[u].dialog));
  if (dlg[0]) items.push(cu.dialog(dlg[0]));
  if (final && dlg[1]) items.push(cu.dialog(dlg[1]));
  sec('Escritura');
  r.shuffle(P.orders).slice(0, final ? 3 : 2).forEach((o, i) => items.push(cu.order(o, r, i % 2 || !seen(WORDS[o.w]) ? 'listen' : 'es')));
  return final ? items : r.shuffle(items);
}
// lo aprendido en el curso, para el reto diario y el repaso
function coursePractice(r, n) {
  const doneU = UNITS.filter((u) => done(u));
  if (!doneU.length) return [];
  U_MAX = UNITS.indexOf(doneU[doneU.length - 1]);
  // sobre todo lo de las últimas lecciones, y algo de todo lo anterior
  const P = range(0, U_MAX), N = range(Math.max(0, U_MAX - 5), U_MAX);
  const out = [];
  byDue(N.fills, r).slice(0, 2).forEach((f) => out.push(cu.fill(f, r)));
  byDue(P.fills, r).slice(0, 1).forEach((f) => out.push(cu.fill(f, r)));
  // qué significa / cómo se dice, solo de lo enseñado; oír, de cualquier frase de tus lecciones
  byDue(P.words.filter(seen), r).slice(0, 2).forEach((w, i) => out.push(i ? cu.esEn(w, P.words, r) : cu.meaning(w, P.words, r)));
  const known1 = byDue(N.sents.filter(seen), r)[0];
  if (known1) out.push(cu.meaning(known1, N.sents, r));
  const hear = byDue(N.sents.filter((w) => w !== known1), r)[0];
  if (hear) out.push(cu.listen(hear, N.sents, r));
  return uniqBy(out).slice(0, n);
}
const uniqBy = (items) => { const seen = new Set(); return items.filter((it) => { const k = `${it.type}:${it.w}`; if (seen.has(k)) return false; seen.add(k); return true; }); };

// ---------------------------------------------------------------- módulos aparte (central de alarmas)
// una lección de un módulo: el mismo motor del curso, pero las opciones falsas y el repaso salen solo de ese módulo
export function extraPlan(id, ids, { replay = false, title = '', sub = '' } = {}) {
  const r = new Rng();
  let items = [];
  UL = ids;
  try { items = unitLesson({ id }, r, replay); } finally { UL = UNITS; U_MAX = UNITS.length - 1; }
  return { kind: 'extra', id, title, sub, items: enforce(items.filter(Boolean)), lives: 0, mode: 'lesson', replay };
}
// una llamada simulada: primero la escuchas entera; luego te toca hacer de operador (elegir qué dices y decirlo)
export function callPlan(call, calls) {
  const r = new Rng();
  const mine = call.lines.map((l, i) => ({ l, i })).filter(({ l }) => l.who === call.op);
  const others = [...new Map(calls.flatMap((c) => c.lines.filter((l) => l.who === c.op)).map((l) => [l.en, l])).values()];
  const pick = (mine.length > 4 ? r.shuffle(mine).slice(0, 4) : mine).sort((a, b) => a.i - b.i);
  const items = [{ type: 'dialog', d: call }];
  for (const { l, i } of pick) {
    const wrong = r.shuffle(others.filter((o) => o.en !== l.en && o.es !== l.es)).slice(0, 2);
    items.push({ type: 'reply', d: call, i, w: l.w, opts: r.shuffle([l, ...wrong].map((o) => ({ en: o.en, es: o.es }))) });
  }
  if (canSpeak()) pick.filter(({ l }) => sayable(WORDS[l.w], 8)).slice(0, 3).forEach(({ l }) => items.push({ type: 'speak', w: l.w, key: l.key }));
  return { kind: 'extra', id: call.id, title: call.title, sub: 'Llamada simulada', items: enforce(items), lives: 0, mode: 'lesson', call: true };
}

export function stationPlan(id, { replay = false, seed } = {}) {
  const idx = STATIONS.findIndex((s) => s.id === id);
  const st = STATIONS[idx];
  const r = new Rng(seed ?? undefined);
  let items, lives = 0, mode = 'lesson';
  TIER = ['abc', 'sounds'].includes(st.type) ? tierOf(idx) : 2;
  NOPT = TIER === 0 ? 3 : 4;
  switch (st.type) {
    case 'abc': items = abcLesson(r, replay); break;
    case 'sounds': items = soundsLesson(st, idx, r, replay); break;
    case 'control': items = examLesson(idx, r, 14); lives = 3; mode = 'exam'; break;
    case 'endings': items = endingsLesson(r, replay); break;
    case 'silent': items = silentLesson(r, replay); break;
    case 'rhythm': items = rhythmLesson(r, replay); break;
    case 'phrases': items = phrasesLesson(r, replay); break;
    case 'final': items = examLesson(idx, r, 20, true); lives = 3; mode = 'exam'; break;
    case 'unit': items = unitLesson(st, r, replay); break;
    case 'ucontrol': items = unitExam(st, idx, r, false); lives = 3; mode = 'exam'; break;
    case 'ufinal': items = unitExam(st, idx, r, true); lives = 3; mode = 'exam'; break;
    default: items = [];
  }
  NOPT = 4; TIER = 2;
  return { kind: 'station', id, idx, title: st.title, items: enforce(items.filter(Boolean)), lives, mode, replay };
}

// sonidos que el jugador ya ha visto (si no ha empezado, los de las primeras paradas)
function poolSounds() { const k = knownSounds(); return k.size >= 4 ? k : soundsUpTo(2); }
const soundsDue = (known, r) => [...known].map((s) => SOUND[s]).filter((x) => x && x.kind !== 'amigo').sort((a, b) => dueScore(S.L[b.s]) - dueScore(S.L[a.s]) + (r.next() - 0.5) * 3);
const earIds = () => uniq(STATIONS.filter((s) => done(s.id)).flatMap((s) => EAR[s.id] || []));

// palabras del primer viaje que ya se pueden practicar: las que ya han salido (en una tarjeta o en un ejercicio) y,
// si no hay bastantes, cualquiera con sonidos ya vistos; lo que más lo pide, primero
function practiceWords(known, r) {
  const pool = BASE().filter((w) => single(w) && w.ipa && readable(w, known));
  const met = pool.filter((w) => seen(w) || S.W[w.plain.toLowerCase()]).sort((a, b) => due(b) - due(a) + (r.next() - 0.5) * 2);
  return [...met, ...r.shuffle(pool.filter((w) => !met.includes(w)))];
}

// reto del día: igual para todo el día, rápido, solo respuestas de un toque
export function dailyPlan() {
  const key = dayKey();
  const r = new Rng(seedFrom('reto' + key));
  const known = poolSounds();
  const words = practiceWords(known, r);
  const items = [];
  soundsDue(known, r).slice(0, 3).forEach((x) => { const w = wordsFor(x.s, r)[0]; if (w) items.push(ex.whichSound(w, x.s, r)); });
  const ears = earIds();
  if (ears.length) items.push(...minimals(ears, r, 2));
  // el significado, solo de palabras ya enseñadas; cómo suena y qué oyes, de cualquiera
  const mean = words.filter(seen).slice(0, 3);
  mean.forEach((w) => items.push(ex.wordMeaning(w, words, r)));
  words.filter((w) => !mean.includes(w)).slice(0, 7 - mean.length).forEach((w, i) => items.push(i % 2 ? ex.listenWord(w, words, r) : ex.wordPron(w, words, r)));
  // si ya vas por el curso, la mitad del reto es gramática y vocabulario de tus lecciones
  const cp = coursePractice(r, 6);
  const mix = cp.length ? [...r.shuffle(items).slice(0, 12 - cp.length), ...cp] : items;
  return { kind: 'daily', id: 'daily', title: 'Reto del día', items: enforce(r.shuffle(mix).slice(0, 12)), lives: 0, mode: 'daily', time: 90 };
}

// repaso: lo que menos dominas o hace más que no ves
export function reviewPlan() {
  const r = new Rng();
  const known = poolSounds();
  const words = practiceWords(known, r).slice(0, 6);
  const items = [];
  soundsDue(known, r).slice(0, 4).forEach((x) => { const w = wordsFor(x.s, r)[0]; if (w) items.push(ex.whichSound(w, x.s, r)); });
  const ears = earIds();
  if (ears.length) items.push(...minimals(ears, r, 2));
  if (done('london')) { const Ls = LETTERS.slice().sort((a, b) => dueScore(S.L[`#${b.u}`]) - dueScore(S.L[`#${a.u}`]) + (r.next() - 0.5)); items.push(ex.listenLetter(Ls[0], r), ex.letterName(Ls[1], r)); }
  const cp = coursePractice(r, 7);
  const soundPart = cp.length ? r.shuffle(items).slice(0, 4) : items;
  // palabras que has practicado pero que nadie te había presentado: van primero en una tarjeta, y entonces sí se preguntan
  const news = words.filter((w) => !seen(w)).slice(0, 4);
  const KINDS = ['pron', 'build', 'meaning', 'listen', 'dictation', 'meaning'];
  const can = (w) => seen(w) || news.includes(w);
  const wordPart = wordExercises(seat(words, KINDS, can), r, KINDS, { can }).slice(0, cp.length ? 3 : 6);
  const shownNow = news.filter((w) => wordPart.some((it) => it.w === w.id && needs(it).length));
  const all = [...(shownNow.length ? [card(shownNow, 'catchup')] : []), ...soundPart, ...wordPart, ...cp];
  return { kind: 'review', id: 'review', title: 'Repaso inteligente', items: enforce(cardsFirst(all, r)), lives: 0, mode: 'lesson' };
}

// lo ya enseñado, para los juegos: palabras del primer viaje y del curso, y frases del curso para montar
export function taughtWords() {
  const doneU = UNITS.filter((u) => done(u));
  const course = doneU.flatMap((u) => COURSE[u].words.map((x) => WORDS[x.id]));
  return uniqW([...BASE().filter((w) => single(w) && seen(w)), ...course.filter(seen)]);
}
// «Frases contrarreloj»: las frases para montar de las lecciones hechas que ya se han presentado en una tarjeta
export function sentencePool() {
  return UNITS.filter((u) => done(u)).flatMap((u) => COURSE[u].order).filter((o) => seen(WORDS[o.w]));
}

// preguntas sueltas para el minijuego «Exprés»: de los sonidos y, si ya estás en el curso, de tu vocabulario
export function quickQuestion(r, known = poolSounds()) {
  const doneU = UNITS.filter((u) => done(u));
  if (doneU.length && r.next() < 0.6) {
    U_MAX = UNITS.indexOf(doneU[doneU.length - 1]);
    const P = range(Math.max(0, U_MAX - 11), U_MAX);
    const ws = P.words.filter(seen);
    if (ws.length >= 4) { const w = r.pick(ws); return r.next() < 0.5 ? cu.meaning(w, P.words, r) : cu.esEn(w, P.words, r); }
  }
  const words = BASE().filter((w) => single(w) && w.ipa && readable(w, known));
  // el significado, solo de palabras ya enseñadas; si aún no hay bastantes, todo es cómo suena y qué oyes
  const taughtW = words.filter(seen);
  if (taughtW.length >= 4 && r.next() < 0.45) return ex.wordMeaning(r.pick(taughtW), words, r);
  const w = r.pick(words);
  return r.next() < 0.6 ? ex.wordPron(w, words, r) : ex.listenWord(w, words, r);
}
export { poolSounds, SECTIONS, findWord, figurada };
