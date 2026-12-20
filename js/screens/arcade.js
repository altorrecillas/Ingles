// Minijuegos: Lluvia de letras, Cabinas rojas, Exprés y Concurso de deletreo.
// Regla de la casa (ver js/game/taught.js): solo se pregunta qué significa algo que ya se ha enseñado en una tarjeta.
import { LETTERS, LETTER, letterKey } from '../data/sounds.js';
import { WORDS, BASE_N } from '../data/words.js';
import { SPELL } from '../data/pairs.js';
import * as store from '../core/store.js';
import { h, $, $$, esc, en, icon, sleep, confetti, fmtNum, plural } from '../core/ui.js';
import { say, sfx, vibrate, stopVoice, preload } from '../core/audio.js';
import { Rng } from '../core/rng.js';
import { quickQuestion, taughtWords } from '../game/build.js';
import { wordCard } from '../game/exercises.js';

export const gameHead = (title, extra = '') => `<header class="g-top"><a class="icon-btn" href="#/juegos" aria-label="Volver">${icon('back')}</a><h1>${title}</h1><div class="g-hud">${extra}</div></header>`;

export function endCard(host, { title, big, unit, lines = [], best, again }) {
  const card = h(`<div class="g-end"><div class="g-end-in ticket">
    <div class="t-top"><span>${title}</span><span>${best ? 'Récord' : ''}</span></div>
    <div class="t-score"><b>${big}</b><span>${unit}</span></div>
    ${lines.map((l) => `<p>${l}</p>`).join('')}
    <div class="row end"><a class="btn ghost" href="#/juegos">Salir</a><button class="btn primary again">Otra vez</button></div></div></div>`);
  host.append(card);
  $('.again', card).addEventListener('click', () => { card.remove(); again(); });
  if (best) setTimeout(() => confetti(innerWidth / 2, innerHeight / 3), 300);
}
export function playedGame(xp) { store.track('game'); store.markActive(); store.addXP(xp); }
// un juego que todavía no se puede jugar: por qué y por dónde seguir
export const waitCard = (title, ic, head, text) => `<div class="screen arcade">${gameHead(title)}
  <div class="g-wait card"><span class="gw-ic">${icon(ic)}</span><h2>${head}</h2><p>${text}</p><a class="btn primary" href="#/viaje">Ir al mapa</a></div></div>`;

// ---------------------------------------------------------------- Lluvia de letras
// Suena el nombre de una letra (en inglés, la E se llama «i:») y hay que atrapar la gota que la lleva.
export function renderRain(root) {
  const pool = LETTERS.map((L) => L.u);
  preload(pool.map(letterKey));
  const el = h(`<div class="screen arcade snowgame raingame">${gameHead('Lluvia de letras', '<span class="g-score">0</span><span class="g-lives"></span>')}
    <div class="target"><button class="say t-say" aria-label="Escuchar otra vez">${icon('speaker')}</button><div><small>Atrapa la letra que suena</small><b class="t-snd"></b></div></div>
    <div class="snowfield"></div></div>`);
  root.replaceChildren(el);
  const field = $('.snowfield', el), scoreEl = $('.g-score', el), livesEl = $('.g-lives', el), tSnd = $('.t-snd', el);
  const r = new Rng();
  let drops = [], target = null, score = 0, lives = 3, combo = 0, speed = 46, spawnT = 0, interval = 1150, raf = 0, last = 0, over = false, caught = 0;
  const drawLives = () => { livesEl.innerHTML = [0, 1, 2].map((i) => `<i class="${i < lives ? 'on' : ''}">${icon('rain')}</i>`).join(''); };
  // al principio se ve cómo se llama la letra; luego, solo se oye
  const show = () => { tSnd.textContent = caught >= 5 ? '¡Escucha!' : `«${LETTER[target].fig}»`; };
  const newTarget = () => {
    const prev = target;
    do target = r.pick(pool); while (target === prev);
    show();
    say(letterKey(target));
  };
  // las letras que más se confunden salen a menudo junto a la buena: la E con la I, la G con la J…
  const decoy = () => { const near = ({ A: 'EIR', E: 'IAY', I: 'EAY', G: 'J', J: 'G', R: 'AH', Y: 'IWU', U: 'WY', W: 'UV', H: 'AK', K: 'QA', Q: 'KU', V: 'BW', B: 'VP', C: 'SZ', S: 'CZ', Z: 'SC' })[target] || ''; return near && r.next() < 0.5 ? r.pick([...near]) : r.pick(pool); };
  const spawn = (forceTarget = false) => {
    const W = field.clientWidth;
    const u = forceTarget || r.next() < 0.34 ? target : decoy();
    const ch = r.next() < 0.6 ? u : LETTER[u].l;
    const f = { u, x: 24 + r.next() * Math.max(10, W - 88), y: -60, v: speed * (0.8 + r.next() * 0.4), sway: r.next() * 6.28, el: h(`<button class="flake drop en" aria-label="Letra ${ch}">${ch}</button>`) };
    f.el.addEventListener('pointerdown', (e) => { e.preventDefault(); hit(f); });
    field.append(f.el);
    drops.push(f);
  };
  const remove = (f) => { f.el.remove(); drops = drops.filter((x) => x !== f); };
  const hit = (f) => {
    if (over || f.gone) return;
    if (f.u === target) {
      f.gone = true; combo++; caught++;
      score += 10 * Math.min(combo, 10);
      scoreEl.textContent = fmtNum(score);
      store.soundResult(`#${target}`, true);
      sfx('good'); if (combo >= 3) sfx('combo', combo);
      f.el.classList.add('pop');
      setTimeout(() => remove(f), 300);
      speed = Math.min(170, speed + 4); interval = Math.max(480, interval - 25);
      newTarget();
    } else {
      combo = 0; lives--; drawLives(); sfx('bad'); vibrate(60);
      store.soundResult(`#${target}`, false);
      f.el.classList.add('miss'); tSnd.textContent = `«${LETTER[target].fig}»`;
      if (lives <= 0) end();
    }
  };
  const frame = (now) => {
    if (over) return;
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    const H = field.clientHeight;
    spawnT -= dt * 1000;
    if (spawnT <= 0) { spawn(!drops.some((f) => f.u === target && !f.gone)); spawnT = interval; }
    for (const f of [...drops]) {
      if (f.gone) continue;
      f.y += f.v * dt; f.sway += dt * 1.2;
      f.el.style.transform = `translate(${f.x + Math.sin(f.sway) * 6}px, ${f.y}px)`;
      if (f.y > H - 40) {
        if (f.u === target) { lives--; combo = 0; drawLives(); sfx('bad'); tSnd.textContent = `«${LETTER[target].fig}»`; f.el.classList.add('melt'); if (lives <= 0) { end(); return; } newTarget(); }
        f.gone = true; setTimeout(() => remove(f), 350);
      }
    }
    raf = requestAnimationFrame(frame);
  };
  const end = () => {
    over = true; cancelAnimationFrame(raf);
    const best = score > (store.S.best.rain || 0);
    if (best) store.S.best.rain = score;
    playedGame(Math.round(score / 10));
    store.checkAchievements();
    endCard(el, { title: 'Lluvia de letras', big: fmtNum(score), unit: 'puntos', best, lines: [`${caught} letras atrapadas`, best ? '¡Nuevo récord!' : `Récord: ${fmtNum(store.S.best.rain)}`], again: start });
  };
  const start = () => {
    drops.forEach((f) => f.el.remove()); drops = [];
    score = 0; lives = 3; combo = 0; speed = 46; interval = 1150; spawnT = 400; over = false; caught = 0;
    scoreEl.textContent = '0'; drawLives(); newTarget();
    last = performance.now(); raf = requestAnimationFrame(frame);
  };
  $('.t-say', el).addEventListener('click', () => target && say(letterKey(target)));
  start();
  return { destroy: () => { over = true; cancelAnimationFrame(raf); stopVoice(); } };
}

// ---------------------------------------------------------------- Cabinas rojas (parejas)
const booth = (i) => `<svg viewBox="0 0 60 80" aria-hidden="true"><rect x="10" y="10" width="40" height="66" rx="3" fill="${i % 2 ? '#C81E2A' : '#E0323C'}"/><path d="M8 12 Q30 0 52 12Z" fill="#B8202B"/>
  <rect x="14" y="16" width="32" height="7" rx="1.5" fill="#0D1B3D"/><text x="30" y="21.6" text-anchor="middle" font-size="5.2" font-weight="700" fill="#F4F7FD" font-family="sans-serif">TELEPHONE</text>
  ${[0, 1, 2].map((r) => [0, 1, 2].map((c) => `<rect x="${16 + c * 10}" y="${28 + r * 12}" width="8" height="10" rx="1" fill="#FFE9A8" opacity=".8"/>`).join('')).join('')}
  <rect x="10" y="68" width="40" height="8" fill="#8E1520"/></svg>`;
export function renderMemory(root) {
  const el = h(`<div class="screen arcade memory">${gameHead('Cabinas rojas', '<span class="g-time">0 s</span><span class="g-moves">0 jugadas</span>')}
    <p class="g-sub"></p><div class="mem-grid"></div></div>`);
  root.replaceChildren(el);
  const grid = $('.mem-grid', el), timeEl = $('.g-time', el), movesEl = $('.g-moves', el), sub = $('.g-sub', el);
  let timer = 0, t0 = 0, moves = 0, open = [], found = 0, busy = false, sayOf = {};
  const start = () => {
    const r = new Rng();
    // con tus palabras (las que ya te he enseñado, con dibujo): cada una con su dibujo.
    // Si aún no tienes seis, con las letras: cada letra con su nombre en inglés
    const ws = taughtWords().filter((w) => w.emoji && !w.phrase && w.src.length <= 12);
    let cards;
    if (ws.length >= 6) {
      const pick = r.sample(ws, 6);
      sub.textContent = 'Cada palabra tiene su pareja: su dibujo. Abre dos cabinas a la vez.';
      sayOf = Object.fromEntries(pick.map((w) => [w.id, w.key]));
      cards = r.shuffle(pick.flatMap((w) => [{ k: w.id, face: `<span class="en" lang="en">${en(w.src)}</span>` }, { k: w.id, face: `<span class="emo big">${w.emoji}</span>` }]));
    } else {
      const pick = r.sample(LETTERS, 6);
      sub.textContent = 'Cada letra tiene su pareja: cómo se llama en inglés. Abre dos cabinas a la vez.';
      sayOf = Object.fromEntries(pick.map((L) => [L.u, letterKey(L.u)]));
      cards = r.shuffle(pick.flatMap((L) => [{ k: L.u, face: `<span class="en">${L.u}${L.l}</span>` }, { k: L.u, face: `<span class="snd">${esc(L.fig)}</span>` }]));
    }
    preload(Object.values(sayOf));
    grid.innerHTML = cards.map((c, i) => `<button class="mem" data-u="${c.k}" data-i="${i}" aria-label="Cabina ${i + 1}"><span class="back">${booth(i)}</span><span class="front">${c.face}</span></button>`).join('');
    moves = 0; found = 0; open = []; busy = false; movesEl.textContent = '0 jugadas';
    clearInterval(timer); t0 = performance.now(); timeEl.textContent = '0 s';
    timer = setInterval(() => { timeEl.textContent = `${Math.round((performance.now() - t0) / 1000)} s`; }, 500);
  };
  grid.addEventListener('click', async (e) => {
    const c = e.target.closest('.mem');
    if (!c || busy || c.classList.contains('up')) return;
    sfx('pop'); c.classList.add('up'); open.push(c);
    if (open.length < 2) return;
    moves++; movesEl.textContent = plural(moves, 'jugada', 'jugadas');
    const [a, b] = open; open = [];
    if (a.dataset.u === b.dataset.u) {
      a.classList.add('ok'); b.classList.add('ok'); sfx('good'); say(sayOf[a.dataset.u]); found++;
      if (found === 6) {
        clearInterval(timer);
        const secs = Math.round((performance.now() - t0) / 1000);
        const best = !store.S.best.memory || secs < store.S.best.memory;
        if (best) store.S.best.memory = secs;
        store.track('memoryWin'); playedGame(30); store.checkAchievements();
        await sleep(600);
        endCard(el, { title: 'Cabinas rojas', big: secs, unit: 'segundos', best, lines: [plural(moves, 'jugada', 'jugadas'), best ? '¡Tu mejor tiempo!' : `Mejor tiempo: ${store.S.best.memory} s`], again: start });
      }
    } else {
      busy = true; sfx('bad');
      await sleep(850);
      a.classList.remove('up'); b.classList.remove('up'); busy = false;
    }
  });
  start();
  return { destroy: () => clearInterval(timer) };
}

// ---------------------------------------------------------------- Exprés (60 segundos)
const QTITLE = { word_pron: '¿Cómo se pronuncia?', word_meaning: '¿Qué significa?', listen_word: '¿Qué palabra oyes?', es_en: '¿Cómo se dice en inglés?' };
export function renderExpress(root) {
  const el = h(`<div class="screen arcade express">${gameHead('Exprés', '<span class="g-time">60</span><span class="g-score">0</span>')}
    <div class="xp-bar"><i></i></div><div class="xp-q"></div></div>`);
  root.replaceChildren(el);
  const q = $('.xp-q', el), timeEl = $('.g-time', el), scoreEl = $('.g-score', el), bar = $('.xp-bar i', el);
  let left = 60, score = 0, streak = 0, timer = 0, over = false, last = 0;
  const r = new Rng();
  const ask = () => {
    const it = quickQuestion(r);
    const w = WORDS[it.w];
    const right = it.type === 'word_pron' ? w.fig : w.id;
    const hero = it.type === 'listen_word' ? `<div class="listen-row"><button class="say huge" data-say="${esc(w.key)}">${icon('speaker')}</button></div>`
      : it.type === 'es_en' ? `<div class="es-hero">${w.emoji ? `<span class="emo">${w.emoji}</span>` : ''}<span>${esc(w.es)}</span></div>`
      : `<div class="word-hero" lang="en">${en(w.src)}</div>`;
    const render = (o) => (it.type === 'word_pron' ? `<span class="lat">${esc(o)}</span>`
      : it.type === 'word_meaning' ? `<span class="emo">${WORDS[o].emoji || '·'}</span><span>${esc(WORDS[o].es)}</span>`
      : `<span class="en" lang="en">${en(WORDS[o].src)}</span>`);
    q.innerHTML = `<p class="ex-title">${QTITLE[it.type]}</p>${hero}
      <div class="opts ${it.type === 'word_pron' ? 'list' : it.type === 'word_meaning' ? 'grid meanings' : 'grid words'}">${it.opts.map((o, i) => `<button class="opt" data-i="${i}">${render(o)}</button>`).join('')}</div>`;
    if (it.type === 'listen_word') say(w.key);
    q.onclick = (e) => {
      const s = e.target.closest('[data-say]'); if (s) { say(s.dataset.say); return; }
      const b = e.target.closest('.opt');
      if (!b || over || q.classList.contains('locked')) return;
      const o = it.opts[+b.dataset.i];
      const ok = o === right;
      store.wordResult(w.plain, ok);
      q.classList.add('locked');
      b.classList.add(ok ? 'right' : 'wrong');
      if (ok) { score++; streak++; left = Math.min(60, left + (streak % 5 === 0 ? 3 : 0)); sfx('good'); if (streak >= 3) sfx('combo', streak); store.track('correct'); }
      else { streak = 0; left = Math.max(0, left - 3); sfx('bad'); vibrate(40); $$('.opt', q)[it.opts.indexOf(right)].classList.add('reveal'); }
      if (it.type !== 'listen_word') say(w.key);
      scoreEl.textContent = score;
      setTimeout(() => { q.classList.remove('locked'); if (!over) ask(); }, ok ? 450 : 1100);
    };
  };
  const tick = () => {
    const now = performance.now(); left = Math.max(0, left - (now - last) / 1000); last = now;
    timeEl.textContent = Math.ceil(left); bar.style.width = `${(left / 60) * 100}%`;
    el.classList.toggle('hurry', left <= 10);
    if (left <= 0) end();
  };
  const end = () => {
    over = true; clearInterval(timer); stopVoice();
    const best = score > (store.S.best.express || 0);
    if (best) store.S.best.express = score;
    playedGame(score * 5); store.checkAchievements();
    endCard(el, { title: 'Exprés', big: score, unit: score === 1 ? 'acierto' : 'aciertos', best, lines: [best ? '¡Nuevo récord!' : `Récord: ${store.S.best.express}`], again: start });
  };
  const start = () => { left = 60; score = 0; streak = 0; over = false; scoreEl.textContent = '0'; last = performance.now(); clearInterval(timer); timer = setInterval(tick, 100); ask(); };
  start();
  return { destroy: () => { over = true; clearInterval(timer); stopVoice(); } };
}

// ---------------------------------------------------------------- Concurso de deletreo (spelling bee)
// Como en los concursos de los colegios ingleses: oyes la palabra y la escribes letra a letra.
// Salen tus palabras (las ya enseñadas) y nombres, siglas y códigos deletreados, como te los dirían por teléfono.
export function renderSpell(root) {
  const S = store.S;
  const ROUNDS = 10;
  const el = h(`<div class="screen arcade spell">${gameHead('Concurso de deletreo', '<span class="g-step"></span><span class="g-score">0</span>')}
    <div class="sp-stage card">
      <p class="sp-kind"></p>
      <div class="listen-row"><button class="say huge sp-play" aria-label="Escuchar otra vez">${icon('speaker')}</button><button class="say slow sp-slow" aria-label="Escuchar despacio">${icon('turtle')}</button></div>
      <p class="sp-es"></p>
      <input class="sp-in en" type="text" inputmode="latin" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Escribe la palabra" placeholder="Escribe lo que oyes">
      <div class="row center"><button class="btn primary sp-ok">Comprobar</button></div>
      <div class="sp-fb" aria-live="polite"></div>
    </div></div>`);
  root.replaceChildren(el);
  const input = $('.sp-in', el), fb = $('.sp-fb', el), kind = $('.sp-kind', el), esEl = $('.sp-es', el), stepEl = $('.g-step', el), scoreEl = $('.g-score', el), okBtn = $('.sp-ok', el);
  const r = new Rng();
  let plan = [], n = 0, score = 0, cur = null, locked = false, alive = true;
  const mine = () => taughtWords().filter((w) => !w.phrase && /^[a-z]+$/i.test(w.src) && w.src.length >= 3);
  const makePlan = () => {
    const ws = r.shuffle(mine()).slice(0, 6).map((w) => ({ w }));
    const sp = r.shuffle(SPELL).slice(0, ROUNDS - ws.length).map((x) => ({ sp: x }));
    return r.shuffle([...ws, ...sp]);
  };
  const keyOf = (q) => (q.w ? q.w.key : q.sp.key);
  const answer = (q) => (q.w ? q.w.src : q.sp.t);
  const ask = () => {
    if (!alive) return;
    if (n >= plan.length) return end();
    cur = plan[n]; locked = false;
    stepEl.textContent = `${n + 1}/${plan.length}`;
    kind.textContent = cur.w ? 'Escribe la palabra' : cur.sp.kind === 'palabra' ? 'Te deletrean una palabra: escríbela' : `Te deletrean un ${cur.sp.kind}: escríbelo`;
    esEl.textContent = cur.w ? cur.w.es : '';
    input.value = ''; input.disabled = false; okBtn.disabled = false; fb.innerHTML = '';
    input.focus({ preventScroll: true });
    say(keyOf(cur));
  };
  const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
  const check = () => {
    if (locked || !cur || !input.value.trim()) return;
    locked = true; input.disabled = true; okBtn.disabled = true;
    const ok = norm(input.value) === norm(answer(cur));
    if (cur.w) store.wordResult(cur.w.plain, ok);
    if (ok) { score++; scoreEl.textContent = score; sfx('good'); store.track('correct'); }
    else { sfx('bad'); vibrate(40); }
    const letters = [...answer(cur)].map((c) => (LETTER[c.toUpperCase()] ? `«${esc(LETTER[c.toUpperCase()].fig)}»` : esc(c))).join(' ');
    fb.innerHTML = `<div class="fb-card ${ok ? 'good' : 'bad'}"><b>${ok ? 'Correct!' : 'Not quite.'}</b>${cur.w ? wordCard(cur.w) : `<p class="en big">${esc(cur.sp.t)}</p>`}<p class="fb-tip">${letters}</p></div><div class="row center"><button class="btn primary sp-next">Siguiente</button></div>`;
    $('.sp-next', fb).focus({ preventScroll: true });
  };
  function end() {
    const best = score > (S.best.spell || 0);
    if (best) S.best.spell = score;
    playedGame(score * 6); store.checkAchievements(); store.save(true);
    endCard(el, { title: 'Concurso de deletreo', big: `${score}/${plan.length}`, unit: 'bien escritas', best, lines: [best ? '¡Nuevo récord!' : `Récord: ${S.best.spell}`], again: start });
  }
  function start() { stopVoice(); n = 0; score = 0; scoreEl.textContent = '0'; plan = makePlan(); preload(plan.map(keyOf)); ask(); }
  el.addEventListener('click', (e) => {
    if (e.target.closest('.sp-play')) { if (cur) say(keyOf(cur)); return; }
    if (e.target.closest('.sp-slow')) { if (cur) say(keyOf(cur), { slow: true }); return; }
    if (e.target.closest('.sp-ok')) { check(); return; }
    if (e.target.closest('.sp-next')) { n++; ask(); }
  });
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); check(); } });
  el.addEventListener('keydown', (e) => { if (e.key === 'Enter' && locked && $('.sp-next', fb)) { e.preventDefault(); n++; ask(); } });
  start();
  return { destroy: () => { alive = false; stopVoice(); } };
}
export { BASE_N };
