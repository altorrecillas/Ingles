// Los ejercicios. Cada uno pinta su pregunta en api.body y avisa con api.answer(acierto, explicación)
// o api.done() (presentaciones) cuando el jugador ha terminado.
import { SOUND, KINDS, LETTER, LETTER_GROUPS, letterKey } from '../data/sounds.js';
import { WORDS, BASE_N, findWord, byKey } from '../data/words.js';
import { COURSE, sentenceTiles, tileKey } from '../data/course.js';
import { LEVELS } from '../data/route.js';
import { CONTRASTS, pairKey, DECK, STRESS, SILENT, viaSub } from '../data/pairs.js';
import { h, esc, en, pron, icon, $, $$ } from '../core/ui.js';
import { wordsOf } from '../core/text.js';
import { track, S } from '../core/store.js';
import { sfx, say, stopVoice } from '../core/audio.js';
import { burstAt } from '../core/fx.js';
import { markSeen } from './taught.js';

const W = (id) => WORDS[id];
const sayBtn = (key, cls = '') => `<button class="say ${cls}" data-say="${esc(key)}" aria-label="Escuchar">${icon('speaker')}</button>`;
const slowBtn = (key) => `<button class="say slow" data-say="${esc(key)}" data-slow="1" aria-label="Escuchar despacio">${icon('turtle')}</button>`;
const title = (t, sub = '') => `<h2 class="ex-title">${t}</h2>${sub ? `<p class="ex-sub">${sub}</p>` : ''}`;
const ipa = (s) => `<span class="ipa">/${esc(s)}/</span>`;
const hint = (w) => `<p class="build-hint">${w.emoji ? `<span class="emo">${w.emoji}</span>` : ''}${esc(w.es)}</p>`;

// tarjeta de una palabra: emoji, inglés, cómo se pronuncia, significado y altavoz (y su apunte: plural, pasado…)
// de las frases solo se enseña la pronunciación figurada, y solo si son cortas: la de una frase larga no ayuda
export function wordCard(w, { big = false, x = '' } = {}) {
  const how = w.phrase ? (S.set.fig !== false && w.fig && wordsOf(w.src).length <= 7 ? `<b class="fig">${esc(w.fig)}</b>` : '') : pron(w);
  return `<div class="wcard ${big ? 'big' : ''} ${w.phrase ? 'phrase' : ''}">${w.emoji ? `<span class="wemoji">${w.emoji}</span>` : ''}
    <div class="wtext"><span class="wen" lang="en">${en(w.src)}${x ? ` <span class="wx">${esc(x)}</span>` : ''}</span>${how ? `<span class="wlat">${how}</span>` : ''}<span class="wes">${esc(w.es)}</span></div>
    ${sayBtn(w.key)}</div>`;
}
// {inglés|español} en las explicaciones: un botón que se oye
const chipHtml = (src, es, extra = '') => { const w = byKey(src); return `<button class="pchip" data-say="${w ? esc(w.key) : ''}"><span class="en" lang="en">${en(src)}</span><i>${esc(es)}</i>${extra}</button>`; };
const noteHtml = (p) => p.replace(/\{([^|}]+)\|([^}]*)\}/g, (_, src, es) => chipHtml(src.trim(), es.trim()));
// una palabra del vocabulario como botón: inglés, cómo suena y (si se pide) qué significa
const chip = (src, { es = false, wide = false } = {}) => {
  const w = findWord(src) || byKey(src);
  return `<button class="pchip ${wide ? 'wide' : ''}" data-say="${esc(w.key)}"><span class="en" lang="en">${en(w.src)}</span>${es ? `<i>${esc(w.es)}</i>` : ''}<b class="fig">${esc(w.fig)}</b></button>`;
};
const soundTip = (x) => `${ipa(x.s)} se escribe <b>«${esc(x.fig)}»</b> en la pronunciación figurada. ${x.tip}`;
const letterTip = (L) => `La <b class="en">${L.u}</b> se llama <b>«${esc(L.fig)}»</b>. ${L.tip}`;

// botones de respuesta: el primero que se toca es la respuesta
function choices(api, opts, { render, isRight, cls = 'list', onAnswer }) {
  const box = h(`<div class="opts ${cls}" role="group"></div>`);
  opts.forEach((o, i) => {
    const b = h(`<button class="opt" data-i="${i}"><kbd>${i + 1}</kbd>${render(o)}</button>`);
    b.addEventListener('click', () => {
      if (box.classList.contains('locked')) return;
      box.classList.add('locked');
      const ok = isRight(o);
      b.classList.add(ok ? 'right' : 'wrong');
      if (!ok) $$('.opt', box).forEach((x, j) => { if (isRight(opts[j])) x.classList.add('reveal'); });
      onAnswer(ok, o);
    });
    box.append(b);
  });
  api.keys((k) => { const b = box.children[k - 1]; if (b) b.click(); });
  return box;
}

// ---------------------------------------------------------------- textos de las tarjetas informativas
const INFO = {
  abc: () => `${title('El abecedario', 'Las letras son las de siempre, pero se llaman de otra manera. Las necesitas para deletrear tu nombre, tu correo o una matrícula.')}
    <div class="signs-demo"><span class="street-sign">A = ei</span><span class="street-sign">E = i:</span><span class="street-sign">I = ai</span></div>
    <p class="ex-p">Vas a aprenderlas por grupos que riman. Las vocales son la trampa: la <b class="en">A</b> se llama «ei», la <b class="en">E</b> se llama «i:» y la <b class="en">I</b>, «ai». Los dos puntos (<b>i:</b>) quieren decir que la vocal es larga.</p>`,
  spelling: () => `${title('Can you spell that, please?', '«¿Me lo deletrea, por favor?» Te lo van a pedir en hoteles, aeropuertos y por teléfono.')}
    <p class="ex-p">Ahora te deletrean a ti: escucha las letras y escribe la palabra. Por teléfono, dos letras iguales seguidas se suelen decir con <b class="en">double</b> («double L»); en un correo, @ es <b class="en">at</b> y el punto, <b class="en">dot</b>.</p>`,
  ipa: () => `${title('Así te enseñamos a pronunciar', 'El inglés no se lee como se escribe. Por eso cada palabra lleva dos ayudas:')}
    <div class="chips">${chip('house')}${chip('tree')}${chip('fish')}</div>
    <p class="ex-p"><b>«jaus»</b> es la <b>pronunciación figurada</b>: léela como si fuera español. Solo tiene dos señales nuevas: los dos puntos alargan la vocal (<b>i:</b>) y <b>ə</b> es una vocal que no tenemos (la verás pronto). La tilde marca la sílaba fuerte.</p>
    <p class="ex-p">${ipa('haʊs')} son los <b>símbolos fonéticos</b> de los diccionarios: lo exacto. Irás aprendiéndolos sin darte cuenta.</p>
    <p class="ex-p">Primera parada: el español tiene una i y una u. El inglés tiene dos de cada, una corta y una larga, y cambian el significado.</p>`,
  schwa: () => `${title('La schwa', `Es el sonido más frecuente del inglés y no tiene letra propia: ${ipa('ə')}. Boca medio abierta, sin tensión. Ni a, ni e, ni o.`)}
    <div class="chips">${chip('banana')}${chip('teacher')}${chip('sofa')}${chip('problem')}</div>
    <p class="ex-p">Nunca lleva el acento: es en lo que se quedan las vocales de las sílabas débiles. Por eso «banana» no suena ba-na-na, sino <b>bə-ná:-nə</b>. Si pronuncias todas las vocales claras, como en español, sonará raro y les costará entenderte.</p>`,
  diph: () => `${title('Diptongos: dos vocales en una', 'Cuatro los tienes ya: suenan como en «ley», «hay», «hoy» y «causa».')}
    <div class="chips">${chip('day')}${chip('time')}${chip('boy')}${chip('house')}</div>
    <p class="ex-p">Los otros cuatro son nuevos: el de <b class="en">phone</b>, que empieza en la schwa, y tres que acaban en ella. En todos, la primera vocal es la fuerte y la segunda solo se insinúa.</p>
    <div class="chips">${chip('phone')}${chip('ear')}${chip('hair')}${chip('tour')}</div>`,
  aspire: () => `${title('Consonantes con soplo', 'P, T y K, al principio de palabra, sueltan un soplo de aire. Pon la mano delante de la boca: tienes que notarlo.')}
    <div class="chips">${chip('pen')}${chip('tea')}${chip('key')}</div>
    <p class="ex-p">La <b class="en">t</b> y la <b class="en">d</b> se hacen con la punta de la lengua en las encías, no en los dientes. Y la <b class="en">d</b> y la <b class="en">g</b> son siempre fuertes: nunca las suaves de «nada» o «lago».</p>
    <p class="ex-p">Esa d suave de «nada» existe en inglés, pero es otro sonido y se escribe <b class="en">th</b>: ${ipa('ð')}.</p>
    <div class="chips">${chip('dog')}${chip('this')}${chip('mother')}</div>`,
  sliquid: () => `${title('La «s» de Spain', 'En español ninguna palabra empieza por s + consonante, y por eso se nos escapa una e: «Espain», «estop», «eschool».')}
    <div class="chips">${chip('Spain')}${chip('stop')}${chip('school')}${chip('street')}</div>
    <p class="ex-p">Truco: alarga la s como una serpiente (<b>sss</b>) y, sin parar, di el resto: <b>sss-pein</b>. Nada delante.</p>`,
  ed: () => `${title('El pasado en -ed', 'Casi nunca es una sílaba más: es solo una t o una d pegada al final. Suena de tres maneras.')}
    <div class="chips">${chip('worked')}${chip('played')}${chip('wanted')}</div>
    <p class="ex-p">Detrás de un sonido sin voz (p, k, f, s, sh, ch) suena <b>t</b>. Detrás de vocal o de un sonido con voz, <b>d</b>. Y solo detrás de t o de d es una sílaba: <b>id</b>. Nada de «work-ed».</p>`,
  es: () => `${title('El final -s', 'La -s del plural y la de «he works» también suena de tres maneras.')}
    <div class="chips">${chip('cats')}${chip('dogs')}${chip('watches')}</div>
    <p class="ex-p">Detrás de p, t, k, f: una <b>s</b> normal. Detrás de vocal o de un sonido con voz: una s que zumba, ${ipa('z')}. Y detrás de s, z, sh, ch o j, una sílaba más: <b>is</b>.</p>`,
  silent: () => `${title('Letras mudas', 'Muchas palabras llevan letras que se escriben y no suenan. No hay regla: hay que haberlas oído.')}
    <div class="chips">${chip('knife')}${chip('listen')}${chip('island')}${chip('Wednesday')}</div>
    <p class="ex-p">Escucha cada palabra y toca la letra que <b>no</b> se pronuncia.</p>`,
  stress: () => `${title('El acento de la palabra', 'En inglés no hay tildes, pero cada palabra tiene una sílaba fuerte. Si la cambias, no te entienden.')}
    <div class="chips">${chip('hotel')}${chip('animal')}${chip('hospital')}${chip('computer')}</div>
    <p class="ex-p">Cuidado con las palabras que se parecen al español: casi nunca llevan el acento donde esperas. La sílaba fuerte suena más larga y más clara; las demás se encogen y muchas se quedan en schwa.</p>`,
  weak: () => `${title('El ritmo: palabras fuertes y débiles', 'En una frase solo suenan claras las palabras que dan información. Las pequeñas (a, of, to, and, can, was) se dicen deprisa y con schwa.')}
    <div class="chips col">${['A cup of tea, please.', 'Fish and chips.', 'I want to go home.', 'I can swim.', "I can't swim."].map((s) => chip(s, { es: true, wide: true })).join('')}</div>
    <p class="ex-p">Fíjate en las dos últimas: la diferencia no está en la t. <b class="en">can</b> es débil (<b>kən</b>) y <b class="en">can't</b> es fuerte y larga (<b>ka:nt</b>).</p>`,
  signs: () => `${title('Carteles', 'Los vas a ver en estaciones, tiendas y calles. Van en mayúsculas.')}
    <div class="signs-demo"><span class="street-sign">WAY OUT</span><span class="street-sign">PUSH</span><span class="street-sign">MIND THE GAP</span></div>
    <p class="ex-p">Lee cada cartel y elige qué significa.</p>`,
  phrases: () => `${title('Frases para el viaje', 'Las primeras que vas a necesitar. Tócalas para oírlas y repítelas en voz alta.')}
    <div class="chips col">${['Excuse me.', 'Thank you.', "I don't understand.", 'How much is it?'].map((s) => chip(s, { es: true, wide: true })).join('')}</div>`,
  ufinal: (it) => {
    const L = LEVELS[it.lvl];
    return `${title(L.final, 'Con las partes de un examen oficial: gramática y vocabulario, lectura, comprensión auditiva y escritura. Entra todo el viaje. Tienes 3 vidas.')}
    <p class="ex-p">Este juego no da ningún título: los certificados oficiales${L.cert ? ` (como el ${L.cert})` : ''} los dan los centros examinadores. Pero si apruebas aquí, sabes la gramática del nivel ${it.lvl.toUpperCase()} del Marco Europeo y sus palabras más útiles: la base para ${L.can}. El vocabulario se termina de ganar leyendo y escuchando inglés de verdad.</p>
    <p class="ex-p">¿Ya sabes inglés? Este examen está siempre abierto: si lo apruebas, todo lo anterior se da por hecho.</p>`;
  },
  usec: (it) => `${title(esc(it.title), 'Sección del examen')}`,
};

// ---------------------------------------------------------------- emparejar (dos columnas)
function matchGame(api, ex, { left, onMatch, onPick }) {
  let selL = null, selR = null, miss = 0, rest = left;
  const tryMatch = () => {
    if (!selL || !selR) return;
    const a = selL, b = selR; selL = selR = null;
    if (a.dataset.u === b.dataset.s) {
      a.classList.add('done'); b.classList.add('done'); a.classList.remove('sel'); b.classList.remove('sel');
      sfx('good'); onMatch?.(a.dataset.u);
      if (--rest === 0) setTimeout(() => api.answer(miss === 0, { soft: true, tip: miss ? 'Has encontrado todas las parejas.' : '' }), 400);
    } else {
      miss++; api.mistake(); sfx('bad');
      a.classList.add('bad'); b.classList.add('bad');
      setTimeout(() => { a.classList.remove('bad', 'sel'); b.classList.remove('bad', 'sel'); }, 450);
    }
  };
  ex.addEventListener('click', (e) => {
    const b = e.target.closest('.pc');
    if (!b || b.classList.contains('done')) return;
    sfx('pick');
    if (b.dataset.u != null) { selL?.classList.remove('sel'); selL = b; onPick?.(b.dataset.u); } else { selR?.classList.remove('sel'); selR = b; }
    b.classList.add('sel');
    tryMatch();
  });
}

// ---------------------------------------------------------------- hablar: comparar lo oído con la frase
const NUM = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
const numWords = (n) => (n < 20 ? [NUM[n]] : n < 100 ? [TENS[Math.floor(n / 10)], ...(n % 10 ? [NUM[n % 10]] : [])] : n === 100 ? ['a', 'hundred'] : [String(n)]);
const CONTR = { "i'm": 'i am', "can't": 'can not', cannot: 'can not', "won't": 'will not', "shan't": 'shall not', "let's": 'let us', ok: 'okay', mr: 'mister', "o'clock": 'oclock', gonna: 'going to', wanna: 'want to' };
// sin mayúsculas ni signos, con las contracciones deshechas (it's = it is) y los números en letra (3 = three)
export function spoken(s) {
  const out = [];
  for (let t of wordsOf(s.replace(/&/g, ' and ').replace(/(\d)[.,:](\d)/g, '$1 $2'))) {
    if (CONTR[t]) { out.push(...CONTR[t].split(' ')); continue; }
    if (/^\d+$/.test(t)) { out.push(...numWords(+t)); continue; }
    const m = t.match(/^(.+?)(n't|'re|'ve|'ll|'d|'s|'m)$/);
    if (m) { out.push(m[1], { "n't": 'not', "'re": 'are', "'ve": 'have', "'ll": 'will', "'d": 'would', "'s": 'is', "'m": 'am' }[m[2]]); continue; }
    out.push(t.replace(/'/g, ''));
  }
  return out;
}

// ---------------------------------------------------------------- ejercicios
export const EX = {
  // presentación de un sonido: su símbolo, cómo lo escribimos, el truco y palabras de ejemplo
  intro(it, api) {
    const x = SOUND[it.S], w = findWord(x.ex);
    const more = WORDS.slice(0, BASE_N).filter((o) => o.id !== w.id && !o.phrase && o.emoji && o.sounds.has(x.s) && o.src.length <= 7 && /^[a-z]+$/.test(o.src))
      .sort((a, b) => a.src.length - b.src.length).slice(0, 2);
    api.body.append(h(`<div class="ex ex-intro">
      <div class="intro-card kind-${x.kind}">
        <span class="badge">${KINDS[x.kind].name}</span>
        <button class="glyph snd" data-say="${esc(w.key)}" aria-label="Escuchar el sonido en una palabra"><span class="up ipa">${esc(x.s)}</span>${icon('speaker', 'gs')}</button>
        <div class="snd">lo escribimos <b>«${esc(x.fig)}»</b> · en inglés se escribe con <b class="en">${esc(x.sp)}</b></div>
        <p class="tip">${x.tip}</p>
        <div class="intro-foot">${wordCard(w)}</div>
        ${more.length ? `<div class="chips">${more.map((o) => chip(o.src)).join('')}</div>` : ''}
      </div></div>`));
    api.say(w.key, 350);
    markSeen([w]); // la palabra de ejemplo sale con su significado: queda enseñada
    api.done();
  },

  // sonidos que ya tenemos en español: de un vistazo
  group(it, api) {
    api.body.append(h(`<div class="ex ex-group">${title('Sonidos amigos', 'Estos suenan como en español: no hay que aprender nada. Tócalos para oírlos en una palabra.')}
      <div class="group-grid">${it.Ss.map((s) => { const x = SOUND[s], w = findWord(x.ex); return `<button class="gcard" data-say="${esc(w.key)}"><span class="up ipa">${esc(s)}</span><span class="lo en">${en(x.ex)}</span><span class="snd">${esc(w.fig)}</span></button>`; }).join('')}</div>
      <p class="ex-p">Entre barras verás siempre el símbolo de cada sonido, como en los diccionarios. Dos que despistan: ${ipa('θ')} es la zeta de «zapato» y ${ipa('tʃ')} es nuestra ch.</p></div>`));
    api.done();
  },

  // un grupo de letras del abecedario cuyos nombres riman
  letters(it, api) {
    const g = LETTER_GROUPS[it.g], Ls = [...g.ls].map((u) => LETTER[u]);
    const tips = Ls.filter((L) => L.tip).map((L) => `<b class="en">${L.u}</b>: ${L.tip}`);
    api.body.append(h(`<div class="ex ex-group">${title(`Letras en «${esc(g.v)}»`, `${esc(g.t)}. Tócalas para oír cómo se llaman.`)}
      <div class="group-grid">${Ls.map((L) => `<button class="gcard" data-say="${letterKey(L.u)}"><span class="up en">${L.u}</span><span class="lo en">${L.l}</span><span class="snd">${esc(L.fig)}</span></button>`).join('')}</div>
      ${tips.length ? `<p class="ex-p">${tips.join('<br>')}</p>` : ''}</div>`));
    api.say(letterKey(Ls[0].u), 350);
    api.done();
  },

  info(it, api) {
    api.body.append(h(`<div class="ex ex-info ${it.id === 'usec' ? 'ex-sec' : ''}">${INFO[it.id](it)}</div>`));
    api.done();
  },

  listen_letter(it, api) {
    const L = LETTER[it.L];
    const ex = h(`<div class="ex">${title('¿Qué letra oyes?')}<div class="listen-row">${sayBtn(letterKey(L.u), 'huge')}${slowBtn(letterKey(L.u))}</div></div>`);
    ex.append(choices(api, it.opts, {
      cls: 'grid letters', render: (u) => `<span class="en">${u}<small>${LETTER[u].l}</small></span>`, isRight: (u) => u === L.u,
      onAnswer: (ok) => api.answer(ok, { S: `#${L.u}`, tip: letterTip(L) }),
    }));
    api.body.append(ex);
    api.say(letterKey(L.u), 300);
  },

  letter_name(it, api) {
    const L = LETTER[it.L];
    const ex = h(`<div class="ex">${title('¿Cómo se llama esta letra?')}<div class="hero-letter en">${L.u}<small>${L.l}</small></div></div>`);
    ex.append(choices(api, it.opts, {
      cls: 'grid sounds', render: (s) => `<span>${esc(s)}</span>`, isRight: (s) => s === L.fig,
      onAnswer: (ok) => { api.answer(ok, { S: `#${L.u}`, tip: letterTip(L) }); api.say(letterKey(L.u), 250); },
    }));
    api.body.append(ex);
  },

  // unir: cada letra con su nombre, o cada sonido con una palabra que lo lleva
  pairs(it, api) {
    const letters = it.kind === 'letters';
    const right = [...it.ks].sort(() => Math.random() - 0.5);
    const keyOf = (k) => (letters ? letterKey(k) : findWord(SOUND[k].ex).key);
    const ex = h(`<div class="ex">${title(letters ? 'Une cada letra con su nombre' : 'Une cada sonido con su palabra')}
      <div class="pairs"><div class="col">${it.ks.map((k) => `<button class="pc" data-u="${esc(k)}">${letters ? `<span class="en">${k}<small>${LETTER[k].l}</small></span>` : ipa(k)}</button>`).join('')}</div>
      <div class="col">${right.map((k) => `<button class="pc snd" data-s="${esc(k)}">${letters ? esc(LETTER[k].fig) : `<span class="en">${en(SOUND[k].ex)}</span>`}</button>`).join('')}</div></div></div>`);
    api.body.append(ex);
    matchGame(api, ex, { left: it.ks.length, onMatch: (k) => api.say(keyOf(k)), onPick: (k) => letters && api.say(keyOf(k)) });
  },

  // ¿cuál de estos sonidos tiene la palabra?
  which_sound(it, api) {
    const w = W(it.w), x = SOUND[it.S];
    const ex = h(`<div class="ex">${title(x.v ? '¿Qué vocal suena?' : '¿Qué sonido tiene?', 'Escucha la palabra y elige el sonido que oyes en ella.')}
      <div class="word-hero with-say"><span lang="en">${en(w.src)}</span>${sayBtn(w.key)}</div>${hint(w)}</div>`);
    ex.append(choices(api, it.opts, {
      cls: 'grid letters', render: (s) => `<span class="ipa">${esc(s)}</span><small>como en <b class="en">${en(SOUND[s].ex)}</b></small>`, isRight: (s) => s === it.S,
      onAnswer: (ok) => { api.answer(ok, { S: x.s, w: w.id, card: w, tip: soundTip(x) }); api.say(w.key, 250); },
    }));
    api.body.append(ex);
    api.say(w.key, 300);
  },

  // par mínimo: dos palabras que solo cambian en un sonido. ¿Cuál has oído?
  minimal(it, api) {
    const c = CONTRASTS.find((k) => k.id === it.c), pair = c.pairs[it.i], target = pair[it.t];
    const key = pairKey(c.id, it.i, it.t, it.v);
    const ex = h(`<div class="ex">${title('¿Cuál de las dos oyes?', `Solo cambia un sonido: ${esc(c.name)}.`)}<div class="listen-row">${sayBtn(key, 'huge')}${slowBtn(key)}</div></div>`);
    ex.append(choices(api, pair, {
      cls: 'grid letters', render: (o) => `<span class="en" lang="en">${en(o.en)}</span><small>${esc(o.es)}</small>`, isRight: (o) => o === target,
      onAnswer: (ok) => {
        // después de contestar, las dos se pueden oír y comparar
        $$('.opt', ex).forEach((b, j) => { b.dataset.say = pairKey(c.id, it.i, j, it.v); });
        api.answer(ok, { tip: `Era <b class="en">${en(target.en)}</b> (${esc(target.es)}). ${c.tip} <i>Toca las dos para compararlas.</i>` });
      },
    }));
    api.body.append(ex);
    api.say(key, 300);
  },

  word_pron(it, api) {
    const w = W(it.w);
    const ex = h(`<div class="ex">${title('¿Cómo se pronuncia?', 'Elige cómo suena, escrito «a la española».')}<div class="word-hero" lang="en">${en(w.src)}</div>${hint(w)}</div>`);
    ex.append(choices(api, it.opts, {
      render: (s) => `<span class="lat">${esc(s)}</span>`, isRight: (s) => s === w.fig,
      onAnswer: (ok) => { api.answer(ok, { w: w.id, card: w }); api.say(w.key, 200); },
    }));
    api.body.append(ex);
  },

  word_meaning(it, api) {
    const w = W(it.w);
    const long = it.long ?? w.phrase;
    const ex = h(`<div class="ex">${title(long ? '¿Qué quiere decir?' : '¿Qué significa?')}<div class="word-hero with-say ${it.sign ? 'sign' : ''} ${long ? 'phrase' : ''}"><span lang="en">${en(w.src)}</span>${it.sign ? '' : sayBtn(w.key)}</div></div>`);
    ex.append(choices(api, it.opts, {
      cls: long ? 'list' : 'grid meanings',
      render: (id) => (long ? `<span>${esc(W(id).es)}</span>` : `${W(id).emoji ? `<span class="emo">${W(id).emoji}</span>` : ''}<span>${esc(W(id).es)}</span>`),
      isRight: (id) => id === w.id,
      onAnswer: (ok) => { api.answer(ok, { w: w.id, card: w }); api.say(w.key, 200); },
    }));
    api.body.append(ex);
    if (!it.sign && !long) api.say(w.key, 300);
  },

  listen_word(it, api) {
    const w = W(it.w);
    const long = it.long ?? w.phrase;
    const ex = h(`<div class="ex">${title(long ? '¿Qué frase oyes?' : '¿Qué palabra oyes?')}<div class="listen-row">${sayBtn(w.key, 'huge')}${slowBtn(w.key)}</div></div>`);
    ex.append(choices(api, it.opts, {
      cls: long ? 'list' : 'grid words', render: (id) => `<span class="en" lang="en">${en(W(id).src)}</span>`, isRight: (id) => id === w.id,
      onAnswer: (ok) => api.answer(ok, { w: w.id, card: w }),
    }));
    api.body.append(ex);
    api.say(w.key, 300);
  },

  // escribir con fichas de letras: lo que oyes (dictado), lo que significa, o lo que te deletrean
  build(it, api) {
    const spell = it.mode === 'spell';
    const w = spell ? null : W(it.w);
    const key = spell ? it.key : w.key;
    const target = spell ? [...it.sp] : [...w.src.toLowerCase()].filter((c) => /[a-z0-9]/.test(c));
    const prompt = spell
      ? `<div class="listen-row">${sayBtn(key, 'huge')}${slowBtn(key)}</div><p class="build-hint">${it.hint === 'palabra' ? 'Es una palabra' : `Es un ${esc(it.hint)}`}</p>`
      : it.mode === 'listen'
        ? `<div class="listen-row">${sayBtn(key, 'huge')}${slowBtn(key)}</div>${hint(w)}`
        : `<div class="build-prompt">${w.emoji ? `<span class="emo">${w.emoji}</span>` : ''}<div><span class="es big">${esc(w.es)}</span></div></div>`;
    const ex = h(`<div class="ex ex-build">${title(spell ? 'Te lo deletrean: escríbelo' : it.mode === 'listen' ? 'Escribe lo que oyes' : 'Escríbelo en inglés')}${prompt}
      <div class="slots">${target.map(() => '<span class="slot"></span>').join('')}<button class="say back" aria-label="Borrar">${icon('backspace')}</button></div>
      <div class="tiles">${it.tiles.map((c, i) => `<button class="tile en" data-i="${i}">${esc(c)}</button>`).join('')}</div></div>`);
    api.body.append(ex);
    if (it.mode !== 'es') api.say(key, 300);
    const slots = $$('.slot', ex), tilesEl = $$('.tile', ex);
    const placed = [];
    const render = () => slots.forEach((s, i) => { s.textContent = placed[i] != null ? it.tiles[placed[i]] : ''; s.classList.toggle('filled', placed[i] != null); });
    const check = () => {
      const got = placed.map((i) => it.tiles[i]);
      const ok = got.join('') === target.join('');
      slots.forEach((s, i) => s.classList.add(got[i] === target[i] ? 'ok' : 'ko'));
      ex.classList.add('locked');
      if (spell) api.answer(ok, { tip: `Era <b class="en">${esc(it.sp)}</b>: ${[...it.sp].map((c) => (LETTER[c] ? `«${esc(LETTER[c].fig)}»` : esc(c))).join(', ')}.` });
      else api.answer(ok, { w: w.id, card: w });
      api.say(key, 250);
    };
    ex.addEventListener('click', (e) => {
      if (ex.classList.contains('locked')) return;
      const t = e.target.closest('.tile');
      if (t && !t.disabled) {
        sfx('pick'); placed.push(+t.dataset.i); t.disabled = true; render();
        if (placed.length === target.length) setTimeout(check, 180);
        return;
      }
      if (e.target.closest('.back') || e.target.closest('.slot.filled')) {
        const i = placed.pop(); if (i != null) { tilesEl[i].disabled = false; sfx('tap'); render(); }
      }
    });
    api.keys(null, (k) => {
      if (ex.classList.contains('locked')) return;
      if (k === 'Backspace') { $('.back', ex).click(); return; }
      const t = tilesEl.find((x) => !x.disabled && x.textContent.toLowerCase() === k.toLowerCase());
      if (t) t.click();
    });
  },

  // tocar un trozo de la palabra: la sílaba fuerte o la letra que no suena
  tap(it, api) {
    const stress = it.kind === 'stress';
    const d = stress ? STRESS[it.k] : SILENT[it.k], w = W(d.w);
    const parts = stress ? d.parts : [...w.src];
    const isRight = (i) => (stress ? i === d.a : i >= d.at && i < d.at + d.n);
    const ex = h(`<div class="ex">${title(stress ? '¿Dónde va el acento?' : '¿Qué letra no suena?', stress ? 'Escucha y toca la sílaba que suena más fuerte.' : 'Escucha y toca la letra muda.')}
      <div class="listen-row">${sayBtn(w.key, 'huge')}${slowBtn(w.key)}</div>
      <div class="stress-word ${stress ? 'syl' : ''}" lang="en">${parts.map((c, i) => `<button class="sv" data-i="${i}">${esc(c)}</button>`).join(stress ? '<span class="dot">·</span>' : '')}</div>
      ${hint(w)}</div>`);
    api.body.append(ex);
    api.say(w.key, 300);
    ex.addEventListener('click', (e) => {
      const b = e.target.closest('.sv');
      if (!b || ex.classList.contains('locked')) return;
      ex.classList.add('locked');
      const ok = isRight(+b.dataset.i);
      b.classList.add(ok ? 'right' : 'wrong');
      $$('.sv', ex).forEach((x, i) => { if (isRight(i) && (!ok || !stress)) x.classList.add(ok ? 'right' : 'reveal'); });
      const tip = stress ? '' : `En <b class="en">${en(w.src)}</b> no suena la <b class="en">${esc(w.src.slice(d.at, d.at + d.n))}</b>.`;
      api.answer(ok, { w: w.id, card: w, tip });
      api.say(w.key, 250);
    });
  },

  // ---------------------------------------------------------------- el curso
  note(it, api) {
    const n = COURSE[it.u].notes[it.n];
    api.body.append(h(`<div class="ex ex-info ex-note">${title(n.t)}<div class="note">${noteHtml(n.p)}</div></div>`));
    api.done();
  },

  // tarjeta de presentación: lo que sale aquí queda apuntado como enseñado, y solo entonces se puede preguntar
  vocab(it, api) {
    const cards = it.ws.map((id, i) => wordCard(W(id), { x: it.xs?.[i] })).join('');
    const one = it.ws.length === 1;
    const [t, sub] = {
      sounds: [one ? 'Una palabra con estos sonidos' : 'Palabras con estos sonidos', 'Tócalas para oírlas, repítelas y fíjate en lo que significan: te las voy a preguntar.'],
      signs: [one ? 'Un cartel' : 'Carteles', 'Tócalos para oírlos y fíjate en lo que quieren decir.'],
      phrases: [one ? 'Frase nueva' : 'Frases nuevas', 'Tócalas para oírlas y repítelas en voz alta.'],
      catchup: ['Antes de seguir', one ? 'Esta todavía no te la había enseñado. Tócala para oírla.' : 'Estas todavía no te las había enseñado. Tócalas para oírlas.'],
    }[it.kind] || [one ? 'Palabra nueva' : 'Palabras nuevas', 'Tócalas para oírlas y repítelas en voz alta.'];
    api.body.append(h(`<div class="ex ex-vocab">${title(t, sub)}<div class="vlist">${cards}</div></div>`));
    markSeen(it.ws);
    api.done();
  },

  es_en(it, api) {
    const w = W(it.w);
    const long = it.long ?? w.phrase;
    const ex = h(`<div class="ex">${title('¿Cómo se dice en inglés?')}<div class="es-hero">${w.emoji && !long ? `<span class="emo">${w.emoji}</span>` : ''}<span>${esc(w.es)}</span></div></div>`);
    ex.append(choices(api, it.opts, {
      cls: long ? 'list' : 'grid words', render: (id) => `<span class="en" lang="en">${en(W(id).src)}</span>`, isRight: (id) => id === w.id,
      onAnswer: (ok) => { api.answer(ok, { w: w.id, card: w }); api.say(w.key, 200); },
    }));
    api.body.append(ex);
  },

  wpairs(it, api) {
    const right = [...it.ws].sort(() => Math.random() - 0.5);
    const ex = h(`<div class="ex">${title('Une cada palabra con su significado')}
      <div class="pairs wp"><div class="col">${it.ws.map((id) => `<button class="pc" data-u="${id}"><span class="en" lang="en">${en(W(id).src)}</span></button>`).join('')}</div>
      <div class="col">${right.map((id) => `<button class="pc es" data-s="${id}">${esc(W(id).es)}</button>`).join('')}</div></div></div>`);
    api.body.append(ex);
    matchGame(api, ex, { left: it.ws.length, onPick: (id) => api.say(W(+id).key) });
  },

  // elegir: la palabra que falta en una frase, o la vía que toca (cómo suena -ed, in / on / at, make / do…)
  choice(it, api) {
    const w = W(it.w);
    let head, render, cls = 'grid words', opts = it.opts, right, tip = it.tip, after = null;
    if (it.kind === 'fill') {
      head = `${title('Completa la frase')}<div class="fill-hero" lang="en">${en(it.text).replace('___', '<span class="gap">…</span>')}</div><p class="es-line">${esc(w.es)}</p>`;
      render = (o) => `<span class="en" lang="en">${o === '—' ? '— <small>(nada)</small>' : en(o)}</span>`;
      right = it.a;
      after = (ok) => { const gap = $('.gap', ex); gap.textContent = it.a === '—' ? '∅' : it.a; gap.classList.add(ok ? 'ok' : 'ko'); };
    } else {
      const d = DECK[it.deck], x = d.items[it.k];
      const gap = x.t.includes('___');
      // en las vías de sonido (-ed, -s) la palabra se oye; en las demás, oírla sería dar la respuesta
      const sound = d.id === 'ed' || d.id === 's';
      head = `${title(esc(d.name), esc(d.sub))}<div class="${gap ? 'fill-hero' : 'word-hero with-say'}" lang="en">${gap ? en(x.t).replace('___', '<span class="gap">…</span>') : `<span>${en(x.t)}</span>${sound ? sayBtn(w.key) : ''}`}</div>${gap || sound ? `<p class="es-line">${esc(w.es)}</p>` : ''}`;
      opts = d.vias.map((v) => v.id);
      render = (id) => { const v = d.vias.find((k) => k.id === id); return `<span class="en">${esc(v.label)}</span><small>${esc(viaSub(v, x.t))}</small>`; };
      cls = 'grid letters vias';
      right = x.a;
      tip = d.tip;
      if (sound) api.say(w.key, 300);
      after = (ok) => { const g = $('.gap', ex); if (g) { g.textContent = d.vias.find((k) => k.id === x.a).label.replace(/[-… ]/g, '') || '∅'; g.classList.add(ok ? 'ok' : 'ko'); } };
    }
    const ex = h(`<div class="ex ex-choice">${head}</div>`);
    ex.append(choices(api, opts, {
      cls, render, isRight: (o) => o === right,
      onAnswer: (ok) => { after?.(ok); api.answer(ok, { w: w.id, card: w, tip }); api.say(w.key, 250); },
    }));
    api.body.append(ex);
  },

  // ordenar las palabras de una frase (a partir del español o de lo que se oye)
  order(it, api) {
    const w = W(it.w);
    const target = sentenceTiles(w.src).map(tileKey);
    const valid = [target, ...it.alts.map((a) => sentenceTiles(a).map(tileKey))];
    const listen = it.mode === 'listen';
    const prompt = listen
      ? `<div class="listen-row">${sayBtn(w.key, 'huge')}${slowBtn(w.key)}</div>`
      : `<div class="es-hero"><span>${esc(w.es)}</span></div>`;
    const ex = h(`<div class="ex ex-order">${title(listen ? 'Escribe lo que oyes' : 'Escríbelo en inglés', 'Toca las palabras en orden. Sobra alguna.')}${prompt}
      <div class="oline" aria-live="polite"></div>
      <div class="otiles">${it.tiles.map((t, i) => `<button class="otile en" data-i="${i}" lang="en">${en(t)}</button>`).join('')}</div></div>`);
    api.body.append(ex);
    if (listen) api.say(w.key, 300);
    const line = $('.oline', ex), tilesEl = $$('.otile', ex);
    const placed = [];
    const draw = () => {
      line.innerHTML = placed.map((i, k) => `<button class="oplaced en" data-k="${k}" lang="en">${en(it.tiles[i])}</button>`).join('');
    };
    const check = () => {
      const got = placed.map((i) => tileKey(it.tiles[i]));
      const ok = valid.some((v) => v.length === got.length && v.every((x, k) => x === got[k]));
      ex.classList.add('locked');
      $$('.oplaced', line).forEach((b, k) => b.classList.add(ok || got[k] === target[k] ? 'ok' : 'ko'));
      api.answer(ok, { w: w.id, card: w });
      api.say(w.key, 250);
    };
    ex.addEventListener('click', (e) => {
      if (ex.classList.contains('locked')) return;
      const t = e.target.closest('.otile');
      if (t && !t.disabled) {
        sfx('pick'); placed.push(+t.dataset.i); t.disabled = true; draw();
        if (placed.length === target.length) setTimeout(check, 250);
        return;
      }
      const p = e.target.closest('.oplaced');
      if (p) { const [i] = placed.splice(+p.dataset.k, 1); tilesEl[i].disabled = false; sfx('tap'); draw(); }
    });
    api.keys(null, (k) => {
      if (k === 'Backspace' && placed.length && !ex.classList.contains('locked')) { tilesEl[placed.pop()].disabled = false; draw(); }
    });
  },
  // ---------------------------------------------------------------- entender y hablar
  // diálogo a dos voces: se oye frase a frase y después se pregunta lo que se ha entendido
  dialog(it, api) {
    const D = it.d || COURSE[it.u].dialog;
    // en las llamadas de la central, el operador lleva cascos
    const face = { A: '🧑', B: '👩', ...(D.op ? { [D.op]: '🎧' } : {}) };
    let alive = true, run = 0, shown = 0, asked = false, qi = 0, okAll = true;
    const ex = h(`<div class="ex ex-dialog">${title(esc(D.title), D.op ? 'Escucha la llamada entera. Después te toca a ti.' : 'Escucha la conversación. Después te pregunto.')}
      <div class="chat playing" aria-live="polite"></div>
      <div class="chat-tools"><button class="link tr">${icon('eye')} Traducción</button><button class="link again">${icon('replay')} Otra vez</button><button class="link skip">Saltar audio</button></div>
      <div class="dq"></div></div>`);
    api.body.append(ex);
    const chat = $('.chat', ex), dq = $('.dq', ex);
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const bubble = (l) => h(`<button class="bub ${l.who}" data-say="${esc(l.key)}"><span class="who">${face[l.who]} <b class="en" lang="en">${en(D.names[l.who === 'A' ? 0 : 1])}</b></span>
      <span class="en ben" lang="en">${en(l.en)}</span><span class="bes">${esc(l.es)}</span></button>`);
    const reveal = (n) => { while (shown < n) chat.append(bubble(D.lines[shown++])); };
    async function play() {
      const my = ++run;
      chat.classList.add('playing');
      for (let i = 0; i < D.lines.length; i++) {
        if (!alive || my !== run) return;
        reveal(i + 1);
        const b = chat.children[i], l = D.lines[i];
        b.classList.add('now'); b.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        await (S.set.voice ? Promise.race([say(l.key), wait(1800 + l.en.length * 95)]) : wait(900 + l.en.length * 40));
        b.classList.remove('now');
        if (my === run) await wait(280);
      }
      if (alive && my === run) { chat.classList.remove('playing'); ask(); }
    }
    function ask() {
      if (asked) return;
      asked = true; $('.skip', ex).remove();
      nextQ();
    }
    function nextQ() {
      const q = D.qs[qi];
      const opts = [...q.opts].sort(() => Math.random() - 0.5);
      dq.replaceChildren(h(`<p class="dq-q">${esc(q.q)}</p>`), choices(api, opts, {
        cls: 'list', render: (o) => `<span>${esc(o)}</span>`, isRight: (o) => o === q.a,
        onAnswer: (ok) => {
          if (ok) { sfx('good'); burstAt($('.opt.right', dq), 'gold'); } else { okAll = false; sfx('bad'); }
          if (++qi < Math.min(2, D.qs.length)) setTimeout(() => alive && nextQ(), ok ? 800 : 1700);
          else { ex.classList.add('tr-on'); api.answer(okAll, { tip: okAll ? '' : 'Toca cada frase para oírla otra vez, con la traducción a la vista.' }); }
        },
      }));
      dq.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
    ex.addEventListener('click', (e) => {
      if (e.target.closest('.tr')) ex.classList.toggle('tr-on');
      else if (e.target.closest('.again')) { stopVoice(); play(); }
      else if (e.target.closest('.skip')) { run++; stopVoice(); reveal(D.lines.length); chat.classList.remove('playing'); $$('.bub', chat).forEach((b) => b.classList.remove('now')); ask(); }
    });
    setTimeout(play, 350);
    return () => { alive = false; run++; };
  },

  // llamada simulada: oyes lo que dice la otra persona y eliges qué contestas tú
  reply(it, api) {
    const D = it.d, l = D.lines[it.i], prev = it.i > 0 ? D.lines[it.i - 1] : null;
    const other = prev && prev.who !== D.op ? prev : null;
    const face = { A: '🧑', B: '👩' };
    const ex = h(`<div class="ex ex-reply">${title('Te toca: ¿qué dices?', other ? 'Escucha y elige tu respuesta.' : it.i === 0 ? 'Empieza la llamada.' : 'Sigue la llamada.')}
      ${other ? `<button class="bub ${other.who} ctx" data-say="${esc(other.key)}"><span class="who">${face[other.who]} <b class="en" lang="en">${en(D.names[other.who === 'A' ? 0 : 1])}</b></span>
        <span class="en ben" lang="en">${en(other.en)}</span><span class="bes">${esc(other.es)}</span></button>` : `<p class="reply-cue">🎧 <b>${esc(l.es)}</b></p>`}</div>`);
    ex.append(choices(api, it.opts, {
      cls: 'list replies', render: (o) => `<span class="rp"><span class="en" lang="en">${en(o.en)}</span><small>${esc(o.es)}</small></span>`, isRight: (o) => o.en === l.en,
      onAnswer: (ok) => { ex.classList.add('tr-on'); api.answer(ok, { w: it.w, tip: ok ? '' : `Aquí va: «${esc(l.es)}».` }); api.say(l.key, 250); },
    }));
    api.body.append(ex);
    if (other) api.say(other.key, 350);
  },

  // decir una palabra o una frase en voz alta: con el reconocimiento de voz del navegador si lo hay;
  // si no, te grabas y te comparas
  speak(it, api) {
    const w = { ...W(it.w), ...(it.key ? { key: it.key } : {}) };
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    let alive = true, mode = SR && navigator.onLine !== false ? 'sr' : 'self', rec = null, tries = 0, done = false;
    let stream = null, mr = null, myUrl = null, stopT = 0, recFail = false;
    const figLine = S.set.fig !== false && w.fig && wordsOf(w.src).length <= 8 ? `<span class="sp-lat">${esc(w.fig)}</span>` : '';
    const ex = h(`<div class="ex ex-speak">${title('Dilo en voz alta', 'Escucha primero y repite.')}
      <div class="sp-card"><span class="en sp-en${w.src.length > 44 ? ' xl' : w.src.length > 26 ? ' long' : ''}" lang="en">${en(w.src)}</span>${figLine}<span class="sp-es">${esc(w.es)}</span>
        <div class="listen-row">${sayBtn(w.key)}${slowBtn(w.key)}</div></div>
      <button class="mic" aria-label="Hablar">${icon('mic')}</button>
      <p class="sp-state" aria-live="polite">Toca el micrófono y dilo</p>
      <p class="sp-heard"></p>
      <div class="sp-self" hidden><button class="btn ghost again">Otra vez</button><button class="btn primary good">Me ha salido</button></div>
      <button class="link skip">Ahora no puedo hablar</button></div>`);
    api.body.append(ex);
    api.say(w.key, 350);
    const mic = $('.mic', ex), stateEl = $('.sp-state', ex), heard = $('.sp-heard', ex), selfBox = $('.sp-self', ex);
    const state = (t) => { stateEl.textContent = t; };
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const target = spoken(w.src), shownAs = spoken(w.src);
    const lev = (a, b) => {
      const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
      for (let j = 1; j <= b.length; j++) d[0][j] = j;
      for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      return d[a.length][b.length];
    };
    // un pequeño margen por palabra (colour = color, travelling = traveling), pero no en las cortas: ship no es sheep
    const near = (a, b) => a === b || (Math.max(a.length, b.length) >= 5 && lev(a, b) <= (Math.max(a.length, b.length) >= 8 ? 2 : 1));
    const score = (text) => {
      const hs = spoken(text), used = new Set();
      const hit = target.map((t) => { const j = hs.findIndex((x, k) => !used.has(k) && near(t, x)); if (j >= 0) used.add(j); return j >= 0; });
      return { n: hit.filter(Boolean).length / target.length, hit, text: hs.join(' ') };
    };
    const finish = (ok, info = {}) => {
      if (done) return;
      done = true; mic.disabled = true; selfBox.hidden = true; $('.skip', ex)?.remove();
      if (ok && !info.skipped) track('spoken');   // cuenta para el logro de hablar; saltarse el ejercicio no suma
      api.answer(ok, { w: w.id, card: w, ...info });
    };
    function judge(alts) {
      tries++;
      const best = alts.map(score).sort((a, b) => b.n - a.n)[0];
      heard.innerHTML = `<small>Te he entendido</small> ${shownAs.map((t, i) => `<span class="${best.hit[i] ? 'hit' : 'miss'}">${esc(t)}</span>`).join(' ')}${best.n < 1 && best.text ? `<small class="sp-got">Yo he oído: «${esc(best.text)}»</small>` : ''}`;
      if (best.n >= (target.length <= 2 ? 1 : 0.7)) { burstAt(mic, 'good'); finish(true); }
      else if (tries >= 3) finish(false, { soft: true, tip: 'Las palabras en rojo no las he entendido. Escúchala despacio y repítela cuando puedas.' });
      else { state('Casi. Escúchala otra vez y repite.'); api.say(w.key, 300); }
    }
    function toSelf() { mode = 'self'; mic.classList.remove('on'); state('Sin reconocimiento de voz: grábate y compárate tú.'); }
    function listenSR() {
      try {
        let got = false;
        rec = new SR();
        rec.lang = 'en-GB'; rec.interimResults = false; rec.maxAlternatives = 5;
        rec.onresult = (e) => { got = true; judge([...e.results[0]].map((a) => a.transcript)); };
        rec.onerror = (e) => { if (e.error !== 'no-speech' && e.error !== 'aborted') { got = true; toSelf(); } };
        rec.onend = () => { mic.classList.remove('on'); if (!got && alive && !done) state('No te he oído. Toca el micrófono y habla.'); };
        stopVoice();
        rec.start();
        mic.classList.add('on'); state('Te escucho…');
      } catch { toSelf(); }
    }
    const stopRec = () => { clearTimeout(stopT); if (mr && mr.state === 'recording') mr.stop(); };
    async function recordSelf() {
      if (mr && mr.state === 'recording') return stopRec();
      if (!recFail && navigator.mediaDevices?.getUserMedia && window.MediaRecorder) {
        try {
          stopVoice();
          stream = await navigator.mediaDevices.getUserMedia({ audio: true });
          if (!alive) { stream.getTracks().forEach((t) => t.stop()); return; }
          const chunks = [];
          mr = new MediaRecorder(stream);
          mr.ondataavailable = (e) => chunks.push(e.data);
          mr.onstop = async () => {
            stream.getTracks().forEach((t) => t.stop());
            mic.classList.remove('on');
            if (!alive) return;
            if (myUrl) URL.revokeObjectURL(myUrl);
            myUrl = URL.createObjectURL(new Blob(chunks, { type: mr.mimeType }));
            state('Compara: primero el modelo y luego tú.');
            await Promise.race([say(w.key), wait(4000)]);
            if (!alive) return;
            new Audio(myUrl).play().catch(() => {});
            selfBox.hidden = false;
          };
          mr.start();
          mic.classList.add('on'); state('Grabando… toca otra vez para parar.');
          stopT = setTimeout(stopRec, 7000);
          return;
        } catch { recFail = true; }
      }
      state('Dila en voz alta y decide tú si te ha salido.');
      selfBox.hidden = false;
    }
    mic.addEventListener('click', () => { if (done) return; sfx('tap'); if (mode === 'sr') { if (mic.classList.contains('on')) rec?.stop(); else listenSR(); } else recordSelf(); });
    $('.good', ex).addEventListener('click', () => { burstAt(mic, 'good'); finish(true); });
    $('.again', ex).addEventListener('click', () => { selfBox.hidden = true; state('Escucha y repite.'); api.say(w.key); });
    $('.skip', ex).addEventListener('click', () => {
      done = true; api.drop('speak');
      api.done({ skipped: true, msg: 'Los ejercicios de hablar vuelven en la próxima lección. Puedes quitarlos en tu perfil.' });
      $('.skip', ex).remove(); mic.disabled = true;
    });
    return () => {
      alive = false; clearTimeout(stopT);
      try { rec?.abort(); } catch { /* ya estaba parado */ }
      try { if (mr && mr.state === 'recording') mr.stop(); } catch { /* ya estaba parado */ }
      stream?.getTracks().forEach((t) => t.stop());
      if (myUrl) URL.revokeObjectURL(myUrl);
    };
  },
};
