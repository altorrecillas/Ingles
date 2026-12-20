// Los sonidos del inglés: los 44, con su símbolo, cómo los escribimos y cuánto los dominas; y el abecedario.
// Al tocar uno, su ficha: el truco para decirlo, palabras de ejemplo y con qué se confunde.
import { SOUNDS, SOUND, KINDS, LETTERS, LETTER, letterKey, confusables } from '../data/sounds.js';
import { CONTRASTS } from '../data/pairs.js';
import { WORDS, BASE_N, findWord } from '../data/words.js';
import * as store from '../core/store.js';
import { h, $, $$, esc, en, icon, sheet } from '../core/ui.js';
import { say, sfx } from '../core/audio.js';
import { wordCard } from '../game/exercises.js';
import { topbar } from './home.js';

const level = (b) => (b >= 5 ? 'gold' : b >= 3 ? 'green' : b >= 1 ? 'amber' : 'none');
const FILTERS = [['all', 'Todos'], ['v', 'Vocales'], ['c', 'Consonantes'], ['amigo', 'Amigos'], ['parecido', 'Parecidos'], ['nuevo', 'Nuevos'], ['abc', 'Abecedario']];
let filter = 'all';

export function renderSounds(root, { go }, open = '') {
  const known = store.knownSounds();
  const el = h(`<div class="screen alphabet sounds">
    ${topbar()}
    <header class="screen-head"><h1>Sonidos</h1><p>${store.masteredSounds()} de ${SOUNDS.length} sonidos dominados. El español tiene 5 vocales; el inglés, 12 y 8 diptongos. Toca uno para oírlo en una palabra.</p></header>
    <div class="filters" role="tablist">${FILTERS.map(([k, t]) => `<button class="chip ${k === filter ? 'on' : ''}" data-f="${k}">${t}</button>`).join('')}</div>
    <p class="filter-desc"></p>
    <div class="abc-grid"></div>
    <div class="legend"><span><i class="lv none"></i>Sin ver</span><span><i class="lv amber"></i>Aprendiendo</span><span><i class="lv green"></i>Dominado</span><span><i class="lv gold"></i>Perfecto</span></div>
  </div>`);
  const grid = $('.abc-grid', el), desc = $('.filter-desc', el);
  const draw = () => {
    if (filter === 'abc') {
      grid.innerHTML = LETTERS.map((L) => `<button class="abc letter" data-l="${L.u}" aria-label="Letra ${L.u}">
        <span class="lv ${level(store.soundBox(`#${L.u}`))}"></span><span class="up en">${L.u}</span><span class="lo en">${L.l}</span><span class="snd">${esc(L.fig)}</span></button>`).join('');
      desc.textContent = 'Así se llaman las letras en inglés: lo que oirás cuando te deletreen un nombre o un correo.';
      return;
    }
    const list = SOUNDS.filter((x) => filter === 'all' || (filter === 'v' ? x.v : filter === 'c' ? !x.v : x.kind === filter));
    grid.innerHTML = list.map((x) => `<button class="abc ${known.has(x.s) ? '' : 'unknown'} k-${x.kind}" data-s="${esc(x.s)}" aria-label="Sonido ${esc(x.s)}">
        <span class="lv ${level(store.soundBox(x.s))}"></span><span class="up ipa">${esc(x.s)}</span><span class="lo en">${en(x.ex)}</span><span class="snd">${esc(x.fig)}</span></button>`).join('');
    desc.textContent = KINDS[filter]?.desc || (filter === 'v' ? 'Las vocales y los diptongos: aquí está lo difícil. Las largas llevan dos puntos (iː).' : filter === 'c' ? 'Casi todas las consonantes son como las nuestras. Cuidado con v, z, sh, th, la h aspirada y la r.' : '');
  };
  draw();
  root.replaceChildren(el);
  el.addEventListener('click', (e) => {
    const f = e.target.closest('[data-f]');
    if (f) { filter = f.dataset.f; $$('.chip', el).forEach((c) => c.classList.toggle('on', c === f)); sfx('tap'); draw(); return; }
    const a = e.target.closest('[data-s]');
    if (a) { soundSheet(a.dataset.s, go); return; }
    const l = e.target.closest('[data-l]');
    if (l) letterSheet(l.dataset.l);
  });
  if (open && SOUND[open]) setTimeout(() => soundSheet(open, go), 100);
  return {};
}

export function soundSheet(s, go) {
  const x = SOUND[s], w = findWord(x.ex), rec = store.S.L[s];
  say(w.key);
  // más palabras del primer viaje con ese sonido (cortas y con dibujo)
  const more = WORDS.slice(0, BASE_N).filter((o) => o.id !== w.id && !o.phrase && o.emoji && o.sounds.has(s) && /^[a-z]+$/.test(o.src) && o.src.length <= 8).slice(0, 6);
  const conf = confusables(s).filter((c) => SOUND[c]);
  const ear = CONTRASTS.filter((c) => c.t.split(' / ').includes(s));
  const { el } = sheet(`<div class="letter-sheet k-${x.kind}">
    <div class="ls-top">
      <button class="ls-glyph" data-say="${esc(w.key)}"><span class="ipa">/${esc(s)}/</span>${icon('speaker')}</button>
      <div class="ls-meta"><span class="badge">${KINDS[x.kind].name}</span><p class="ls-snd">lo escribimos <b>«${esc(x.fig)}»</b></p>
        <p class="ls-name">en inglés se escribe <b class="en">${esc(x.sp)}</b></p></div>
    </div>
    <p class="ls-tip">${x.tip}</p>
    ${wordCard(w)}
    ${more.length ? `<div class="chips">${more.map((o) => `<button class="pchip" data-say="${esc(o.key)}"><span class="en" lang="en">${en(o.src)}</span><i>${esc(o.es)}</i><b class="fig">${esc(o.fig)}</b></button>`).join('')}</div>` : ''}
    ${conf.length ? `<p class="ls-trap">Se confunde con ${conf.map((c) => `<b class="ipa">/${esc(c)}/</b> (${esc(SOUND[c].ex)})`).join(', ')}.</p>` : ''}
    ${rec ? `<p class="ls-stats">Aciertos: ${rec.ok} · Fallos: ${rec.ko}</p>` : ''}
    <div class="row end"><button class="btn ghost" data-v="close">Cerrar</button>${ear.length ? `<button class="btn primary" data-v="ear">${icon('ear')} Entrenar el oído</button>` : ''}</div>
  </div>`);
  el.addEventListener('click', (e) => { const b = e.target.closest('[data-say]'); if (b) say(b.dataset.say); });
  el.closest('.sheet-wrap').addEventListener('click', (e) => { if (e.target.closest('[data-v="ear"]')) setTimeout(() => go('juego/oido'), 120); });
}

function letterSheet(u) {
  const L = LETTER[u];
  say(letterKey(u));
  const { el } = sheet(`<div class="letter-sheet">
    <div class="ls-top">
      <button class="ls-glyph" data-say="${letterKey(u)}"><span class="en">${L.u}</span><span class="en lo">${L.l}</span>${icon('speaker')}</button>
      <div class="ls-meta"><p class="ls-snd">se llama <b>«${esc(L.fig)}»</b></p><p class="ls-name"><span class="ipa">/${esc(L.ipa)}/</span></p></div>
    </div>
    ${L.tip ? `<p class="ls-tip">${L.tip}</p>` : ''}
    <div class="row end"><button class="btn ghost" data-v="close">Cerrar</button></div>
  </div>`);
  el.addEventListener('click', (e) => { const b = e.target.closest('[data-say]'); if (b) say(b.dataset.say); });
}
