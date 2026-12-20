// Pronunciador: escribe cualquier palabra o frase en inglés y mira cómo se pronuncia (símbolos del diccionario y
// pronunciación figurada); o escribe en español y, si está en el vocabulario del juego, cómo se dice en inglés.
// El diccionario (85.000 palabras, británico) se descarga la primera vez que se usa: assets/pron/dict.json.
import { WORDS, findWord, byKey } from '../data/words.js';
import * as store from '../core/store.js';
import { h, $, esc, en, icon } from '../core/ui.js';
import { say, sayChain, speak, englishVoice, sfx } from '../core/audio.js';
import { audioKey, figurada, stripEs } from '../core/text.js';
import { wordCard } from '../game/exercises.js';
import { topbar } from './home.js';

let DICT = null, loading = null;
const loadDict = () => loading || (loading = fetch('./assets/pron/dict.json').then((r) => r.json()).then((d) => { DICT = d; return d; }).catch(() => { loading = null; return null; }));

// español → palabra del vocabulario (gato → cat, gracias → thank you)
const ARTICLES = /^(el|la|los|las|un|una|unos|unas) /;
let ES_INDEX = null;
function esIndex() {
  if (ES_INDEX) return ES_INDEX;
  ES_INDEX = new Map();
  for (const w of WORDS) {
    if (!w.es) continue;
    for (const part of w.es.split(/,|·|\(|\)|;/)) {
      const k = stripEs(part).replace(ARTICLES, '').replace(/…/g, '').trim();
      if (k && !ES_INDEX.has(k)) ES_INDEX.set(k, w);
    }
  }
  return ES_INDEX;
}
function esMatches(text) {
  const words = stripEs(text).replace(/…/g, ' ').split(/\s+/).filter(Boolean);
  const idx = esIndex(), found = [], used = new Set();
  for (let n = 5; n >= 1; n--) {
    for (let i = 0; i + n <= words.length; i++) {
      if ([...Array(n).keys()].some((k) => used.has(i + k))) continue;
      const g = words.slice(i, i + n).join(' ');
      const w = idx.get(g) || (n === 1 && g.length > 3 && g.endsWith('s') ? idx.get(g.slice(0, -1)) || idx.get(g.replace(/es$/, '')) : null);
      if (w && !found.includes(w)) { found.push(w); for (let k = 0; k < n; k++) used.add(i + k); }
    }
  }
  return found.slice(0, 12);
}
// palabras inglesas de un texto, con sus formas del diccionario (una palabra puede tener dos: read /riːd/ y /red/)
const tokens = (t) => t.replace(/[’]/g, "'").match(/[A-Za-z]+(?:['-][A-Za-z]+)*/g) || [];
function lookup(tok) {
  const k = tok.toLowerCase();
  const raw = DICT?.[k] || DICT?.[k.replace(/'s$/, '')] && `${DICT[k.replace(/'s$/, '')]}z`;
  return raw ? raw.split('|') : [];
}
const EXAMPLES = ['Wednesday', 'thought', 'Can you spell that?', 'comfortable', 'colleague', 'I read it yesterday.', 'gato', 'buenos días'];
const looksSpanish = (t) => /[áéíóúñ¿¡]/i.test(t) || (/\b(el|la|los|las|de|que|y|en|por|para|una?|es)\b/i.test(t) && !/\b(the|is|are|you|of|and|to)\b/i.test(t));

export function renderPronounce(root) {
  const el = h(`<div class="screen converter pronounce">
    ${topbar()}
    <header class="screen-head"><h1>Pronunciador</h1><p>Escribe una palabra o una frase en inglés y te digo cómo se pronuncia. O escríbela en español y, si la tengo en el juego, te digo cómo se dice.</p></header>
    <section class="card conv-card">
      <label class="conv-in"><textarea rows="2" maxlength="160" spellcheck="false" autocapitalize="off" placeholder="Wednesday, thought, comfortable…" aria-label="Texto"></textarea></label>
      <div class="conv-ex">${EXAMPLES.map((x) => `<button class="chip" data-ex="${esc(x)}">${esc(x)}</button>`).join('')}</div>
    </section>
    <div class="pr-out" aria-live="polite"></div>
    <p class="small pr-note">Pronunciación británica, la del diccionario. Los símbolos entre barras son los del alfabeto fonético; la figurada (en negrita) se lee como en español. Las palabras del juego suenan con su voz; las demás, con la voz inglesa de tu dispositivo${englishVoice() ? '' : ' (este no tiene: solo verás cómo se escriben)'}.</p>
  </div>`);
  root.replaceChildren(el);
  const ta = $('textarea', el), out = $('.pr-out', el);
  let timer = 0, tracked = '';

  async function draw() {
    const text = ta.value.trim();
    if (!text) { out.innerHTML = ''; return; }
    // ¿es una palabra o frase del juego? Entonces, su tarjeta y su audio
    const whole = findWord(text) || findWord(text.replace(/[.!?]*$/, '')) || byKey(audioKey(text));
    const spanish = looksSpanish(text), es = spanish ? esMatches(text) : [];
    if (spanish && !whole) {
      // en español: solo lo que el juego sabe decir en inglés (leerlo como si fuera inglés no tendría sentido)
      out.innerHTML = es.length ? `<h2 class="pr-h">Cómo se dice en inglés</h2><div class="wlist">${es.map((w) => wordCard(w)).join('')}</div>`
        : '<p class="pr-wait">Eso parece español y no lo tengo entre las palabras del juego. Prueba con otra, o escríbela en inglés para ver cómo se pronuncia.</p>';
      if (es.length && text !== tracked) { tracked = text; store.track('pron'); store.checkAchievements(); }
      return;
    }
    if (!DICT && !es.length && !whole) { out.innerHTML = '<p class="pr-wait">Cargando el diccionario…</p>'; await loadDict(); if (ta.value.trim() !== text) return; }
    const toks = tokens(text);
    const rows = toks.map((t) => {
      const w = findWord(t) || findWord(t.toLowerCase());
      const vs = lookup(t);
      const forms = vs.length ? vs : w?.ipa ? [w.ipa] : [];
      return { t, w, forms };
    });
    const found = rows.filter((x) => x.forms.length);
    const line = found.length ? `<div class="pr-line">
        <p class="en pr-src" lang="en">${en(text)}</p>
        <p class="ipa pr-ipa">/${esc(rows.map((x) => x.forms[0] || '?').join(' '))}/</p>
        <p class="fig pr-fig">${esc(rows.map((x) => (x.forms[0] ? figurada(x.forms[0]) : '?')).join(' '))}</p>
        <button class="btn primary pr-say">${icon('speaker')} Escuchar</button></div>` : '';
    const words = rows.length > 1 || (rows[0] && rows[0].forms.length > 1) ? `<div class="pr-words">${rows.map((x) => `<div class="pr-w ${x.forms.length ? '' : 'miss'}">
        <b class="en" lang="en">${en(x.t)}</b>${x.forms.length ? x.forms.map((f, i) => `<span class="ipa">/${esc(f)}/</span><span class="fig">${esc(figurada(f))}</span>${x.forms.length > 1 && i === 0 ? '<small>o bien</small>' : ''}`).join('') : '<small>no la tengo en el diccionario</small>'}
      </div>`).join('')}</div>${rows.some((x) => x.forms.length > 1) ? '<p class="small">Algunas palabras se dicen de dos maneras según lo que signifiquen: <b class="en">read</b> (leer) y <b class="en">read</b> (leí), <b class="en">live</b> (vivir) y <b class="en">live</b> (en directo).</p>' : ''}` : '';
    const game = whole ? `<h2 class="pr-h">En el juego</h2>${wordCard(whole, { big: true })}` : '';
    const fromEs = es.length ? `<h2 class="pr-h">Cómo se dice en inglés</h2><div class="wlist">${es.map((w) => wordCard(w)).join('')}</div>` : '';
    out.innerHTML = fromEs + game + (es.length && !found.length ? '' : line + words) || '<p class="pr-wait">No lo encuentro. Prueba con otra palabra.</p>';
    if (text !== tracked && (found.length || es.length)) { tracked = text; store.track('pron'); store.checkAchievements(); }
  }
  const playAll = () => {
    const text = ta.value.trim();
    const whole = findWord(text) || findWord(text.replace(/[.!?]*$/, '')) || byKey(audioKey(text));
    if (whole) return say(whole.key);
    const ws = tokens(text).map((t) => findWord(t) || findWord(t.toLowerCase()));
    if (!speak(text) && ws.every(Boolean)) sayChain(ws.map((w) => w.key));
  };
  ta.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(draw, 220); });
  el.addEventListener('click', (e) => {
    const x = e.target.closest('[data-ex]');
    if (x) { ta.value = x.dataset.ex; sfx('tap'); draw(); return; }
    const b = e.target.closest('[data-say]');
    if (b) { say(b.dataset.say); return; }
    if (e.target.closest('.pr-say')) playAll();
  });
  loadDict();
  return { destroy: () => clearTimeout(timer) };
}
