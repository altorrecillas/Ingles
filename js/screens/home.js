// Portada y mapa del viaje: siguiente parada, reto del día, misiones, palabra del día y la vía.
import { STATIONS, SECTIONS, rankOf, LINES, LEVELS } from '../data/route.js';
import { SOUND } from '../data/sounds.js';
import { WORDS, BASE_N, findWord } from '../data/words.js';
import * as store from '../core/store.js';
import { h, $, $$, esc, en, icon, sheet, toast, fmtNum } from '../core/ui.js';
import { say, sfx } from '../core/audio.js';
import { audioKey } from '../core/text.js';
import { Rng, seedFrom } from '../core/rng.js';
import { wordCard } from '../game/exercises.js';
import { heroScene, trainSVG, sectionScene } from './scene.js';

const ring = (pct, label) => `<svg class="ring" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="16" class="ring-bg"/><circle cx="20" cy="20" r="16" class="ring-fg" style="stroke-dasharray:${(pct * 100.5).toFixed(1)} 100.5"/><text x="20" y="25" text-anchor="middle">${label}</text></svg>`;
const isExam = (s) => ['control', 'final', 'ucontrol', 'ufinal'].includes(s.type);
const isFinalT = (s) => s.type === 'final' || s.type === 'ufinal';
// un sonido nuevo, como botón: su símbolo y una palabra que lo lleva
const soundBtn = (s) => { const x = SOUND[s], w = findWord(x.ex); return `<button class="llc" data-say="${esc(w.key)}"><span class="ipa">/${esc(s)}/</span><small>${esc(x.ex)}</small></button>`; };
const LINE_NAMES = { 1: 'Primer viaje', 2: 'Segundo viaje', 3: 'Tercer viaje', 4: 'Cuarto viaje', 5: 'Quinto viaje' };

export function topbar() {
  const rk = rankOf(store.S.xp), streak = store.streakNow();
  return `<header class="topbar">
    <a class="rank-pill" href="#/perfil" aria-label="Tu rango">${ring(rk.pct, rk.level)}<span><b class="en" lang="en">${esc(rk.en)}</b><small>${esc(rk.es)} · ${fmtNum(store.S.xp)} XP</small></span></a>
    <div class="pills">
      <span class="pill flame ${streak ? 'on' : ''}" title="Días seguidos">${icon('flame')}<b>${streak}</b></span>
      <span class="pill gold" title="Estrellas">${icon('star')}<b>${store.totalStars()}</b></span>
    </div></header>`;
}

export function renderHome(root, { go }) {
  const S = store.S;
  const cur = store.currentIndex();
  const st = STATIONS[cur];
  const allDone = STATIONS.every((s) => store.done(s.id));
  const fresh = !store.done(STATIONS[0].id);
  const hello = findWord('Hello!');
  const greet = S.name ? `Hello, ${esc(S.name)}!` : 'Hello!';
  const stName = st.name ? `<h1 class="st-name en" lang="en">${en(st.name)}</h1>${st.es && st.es !== st.name ? `<p class="decode">${esc(st.es)}</p>` : ''}` : `<h1 class="st-name">${esc(st.title)}</h1><p class="decode">${st.type === 'ucontrol' ? 'Control del nivel' : 'Examen del tramo'}</p>`;
  const isCourse = st.lvl && LEVELS[st.lvl];
  const learn = st.learn ? `<div class="learn-chips">${st.learn.map((s) => `<span class="ipa">${esc(s)}</span>`).join('')}</div>`
    : isCourse ? `<p class="a1-tag"><span class="badge a1">${LEVELS[st.lvl].short}</span><span>${esc(LEVELS[st.lvl].name)}</span></p>` : '';
  const line = LINES.find((l) => l.first === st.id && !store.done(st.id));

  // reto del día y semana
  const d = S.days[store.dayKey()] || {};
  const todayN = store.dayNum();
  const week = Array.from({ length: 7 }, (_, i) => {
    const n = todayN - 6 + i, k = store.keyOfNum(n), dd = S.days[k];
    const wd = ['D', 'L', 'M', 'X', 'J', 'V', 'S'][new Date(n * 864e5).getUTCDay()];
    return `<span class="wd ${dd && dd.active ? 'on' : ''} ${n === todayN ? 'today' : ''}"><i>${icon('flame')}</i><small>${wd}</small></span>`;
  }).join('');
  const missions = store.missionsToday();

  // palabra del día: del vocabulario del primer viaje, con dibujo
  const r = new Rng(seedFrom('palabra' + store.dayKey()));
  const wod = r.pick(WORDS.slice(0, BASE_N).filter((w) => w.emoji && !w.phrase && !w.tags.includes('sign') && w.src.length >= 3 && w.ipa));

  const el = h(`<div class="screen home">
    ${topbar()}
    <section class="hero">
      ${heroScene()}
      <div class="train-track">${trainSVG('moving')}</div>
      <div class="hero-in">
        <p class="greet" ${hello ? `data-say="${esc(hello.key)}"` : ''}><span class="en" lang="en">${greet}</span><small>«¡Hola!»</small></p>
        <div class="next-stop">
          <p class="ns-label">${allDone ? 'Has llegado al final del trayecto' : fresh ? 'Primera parada' : line && line.n > 1 ? `${LINE_NAMES[line.n]} · primera parada` : 'Siguiente parada'}${st.mi != null ? ` · milla ${fmtNum(st.mi)}` : ''}</p>
          ${stName}
          ${st.name ? `<p class="st-title">${esc(st.title)}</p>` : ''}
          ${learn}
          <button class="btn primary big go-on">${allDone ? 'Repasar' : fresh ? 'Empezar el viaje' : 'Continuar el viaje'}</button>
        </div>
      </div>
    </section>

    <section class="card daily-card">
      <div class="dc-main">
        <div class="dc-ic">${icon('calendar')}</div>
        <div class="dc-txt"><h2>Reto del día</h2><p>${d.daily ? `Hecho · tu mejor marca: <b>${fmtNum(d.dailyBest || 0)}</b>` : '12 preguntas contra el reloj · +40 XP'}</p></div>
        <a class="btn ${d.daily ? 'ghost' : 'primary'}" href="#/reto">${d.daily ? 'Mejorar' : 'Jugar'}</a>
      </div>
      <div class="week" aria-label="Tu semana">${week}</div>
    </section>

    <section class="card missions">
      <h2>Misiones de hoy</h2>
      ${missions.map((m) => `<div class="mission ${m.claimed ? 'done' : ''}"><span class="m-ic">${icon(m.claimed ? 'check' : 'target')}</span>
        <div class="m-txt"><span>${esc(m.text)}</span><div class="m-bar"><i style="width:${(m.have / m.goal) * 100}%"></i></div></div><b class="m-xp">${m.claimed ? 'Hecha' : `${Math.min(m.have, m.goal)}/${m.goal}`}</b></div>`).join('')}
    </section>

    <section class="card wod">
      <h2>Palabra del día</h2>
      ${wordCard(wod, { big: true })}
      <p class="wod-note">Escúchala y repítela en voz alta tres veces. La <b>pronunciación figurada</b> se lee como en español; entre barras, los símbolos del diccionario.</p>
    </section>

    <a class="card pro-card" href="#/central">
      <span class="pc-ic" data-skin="ruby">${icon('shield')}</span>
      <span class="pc-txt"><small>Inglés para CRAs</small><b>Central de alarmas</b><span>Vocabulario, guion de llamada y conversaciones con clientes que hablan inglés.</span></span>
      <span class="pc-go">${icon('next')}</span>
    </a>

    <section class="install-card card">
      <div>${icon('download')}</div><p><b>Instálala como app</b><span>Ábrela desde tu pantalla de inicio y juega sin conexión.</span></p>
      <button class="btn ghost install">Instalar</button>
    </section>

    <section class="map" aria-label="Mapa del viaje">
      <svg class="rails" aria-hidden="true"></svg>
      ${SECTIONS.map((sec) => {
        const list = STATIONS.map((s, i) => ({ s, i })).filter(({ s }) => s.sec === sec.id);
        if (!list.length) return '';
        return `<div class="sec"><div class="sec-head">${sectionScene(sec.scene)}<div><span class="en" lang="en">${en(sec.en)}</span><b>${esc(sec.es)}</b></div></div>
          ${list.map(({ s, i }) => node(s, i)).join('')}</div>`;
      }).join('')}
      <p class="map-end"><span class="en" lang="en">${en(STATIONS[STATIONS.length - 1].name || 'Edinburgh')}</span> · fin de la línea</p>
    </section>
  </div>`);

  function node(s, i) {
    const done = store.done(s.id), open = store.unlocked(i), isCur = i === cur && !allDone;
    const control = isExam(s);
    const stars = store.stars(s.id);
    const off = [0.18, 0.62, 0.84, 0.42, 0.1, 0.7][i % 6];
    const side = off > 0.5 ? 'r' : 'l'; // el nombre va al lado con más sitio
    const discIn = control ? icon(isFinalT(s) ? 'flag' : 'ticket')
      : s.disc ? `<span class="dw" lang="en">${en(s.disc)}</span>`
      : s.learn ? `<span class="ipa">${esc(s.learn.slice(0, 2).join(' '))}</span>`
      : icon({ abc: 'abc', endings: 'speaker', silent: 'eye', rhythm: 'speaker', phrases: 'book' }[s.type] || 'speaker');
    const name = s.name ? `<b class="en" lang="en">${en(s.name)}</b><small>${s.es && s.es !== s.name ? `${esc(s.es)} · ` : ''}milla ${fmtNum(s.mi)}</small>`
      : `<b>${esc(s.title)}</b><small>${s.type === 'ucontrol' ? `Control · ${LEVELS[s.lvl].short}` : 'Examen del tramo'} · 3 vidas</small>`;
    return `<div class="stn-row ${side}" style="--off:${off}">
      <button class="stn ${done ? 'done' : ''} ${open ? 'open' : 'locked'} ${isCur ? 'current' : ''} ${control ? 'control' : ''}" data-i="${i}" aria-label="${esc(s.es || s.title)}">
        ${isCur ? `<span class="here">${trainSVG('mini')}</span>` : ''}
        <span class="disc">${open ? discIn : icon('lock')}</span>
        <span class="lbl">${name}<span class="st-sub">${esc(s.name ? s.title : '')}</span>${done ? `<span class="mini-stars">${[1, 2, 3].map((k) => `<i class="${k <= stars ? 'on' : ''}">${icon('star')}</i>`).join('')}</span>` : ''}</span>
      </button></div>`;
  }

  root.replaceChildren(el);

  // la vía: una curva que pasa por todas las paradas; el tramo recorrido, en dorado
  const map = $('.map', el), svg = $('.rails', el);
  const drawRails = () => {
    const mr = map.getBoundingClientRect();
    const pts = $$('.disc', map).map((dd) => { const rr = dd.getBoundingClientRect(); return [rr.left + rr.width / 2 - mr.left, rr.top + rr.height / 2 - mr.top]; });
    if (pts.length < 2) return;
    svg.setAttribute('viewBox', `0 0 ${mr.width} ${mr.height}`);
    svg.style.height = mr.height + 'px';
    const path = (P) => P.map((p, k) => {
      if (!k) return `M${p[0]} ${p[1]}`;
      const a = P[k - 1], my = (a[1] + p[1]) / 2;
      return `C${a[0]} ${my} ${p[0]} ${my} ${p[0]} ${p[1]}`;
    }).join(' ');
    const doneN = allDone ? pts.length : cur + 1;
    svg.innerHTML = `<path d="${path(pts)}" class="rail-bed"/><path d="${path(pts)}" class="rail-ties"/><path d="${path(pts.slice(0, doneN))}" class="rail-done"/>`;
  };
  const ro = new ResizeObserver(drawRails);
  ro.observe(map);
  requestAnimationFrame(drawRails);

  el.addEventListener('click', (e) => {
    const b = e.target.closest('[data-say]');
    if (b) { say(b.dataset.say); return; }
    if (e.target.closest('.go-on')) { sfx('tap'); go(allDone ? 'repaso' : 'leccion/' + st.id); return; }
    if (e.target.closest('.install')) { window.__app.installApp(); return; }
    const n = e.target.closest('.stn');
    if (n) stationSheet(+n.dataset.i, go);
  });
  if (!store.S.intro) setTimeout(() => welcome(go), 400);
  return { destroy: () => ro.disconnect() };
}

function stationSheet(i, go) {
  const s = STATIONS[i];
  const open = store.unlocked(i), done = store.done(s.id);
  sfx('tap');
  if (!open) {
    const prev = STATIONS[i - 1];
    toast(`Primero termina <b>${prev.name ? `<span class="en">${en(prev.name)}</span>` : esc(prev.title)}</b>`, { icon: 'lock' });
    return;
  }
  const stars = store.stars(s.id);
  const sounds = s.learn ? `<div class="sh-letters">${s.learn.map(soundBtn).join('')}</div>` : '';
  const what = {
    abc: 'El abecedario y deletrear', sounds: 'Sonidos nuevos, pares de palabras y pronunciación', control: 'Examen con 3 vidas', endings: 'Cómo suenan -ed y -s',
    silent: 'Letras que no suenan', rhythm: 'El acento y el ritmo', phrases: 'Carteles y frases para el viaje', final: 'Examen final con 3 vidas',
    unit: s.lvl ? LEVELS[s.lvl].name : '', ucontrol: `Control de ${s.lvl ? LEVELS[s.lvl].short : ''} con 3 vidas`,
    ufinal: 'Examen final con las partes de un examen oficial, con 3 vidas',
  }[s.type];
  const skip = !done && STATIONS.slice(0, i).some((x) => !store.done(x.id));
  const placement = s.type === 'final' && skip
    ? '<p class="sh-place">¿Ya pronuncias bien el inglés? Este examen también es una <b>prueba de nivel</b>: si lo apruebas, das por hecho el primer viaje y pasas al inglés A1.</p>'
    : s.type === 'ufinal' && skip ? `<p class="sh-place">¿Ya tienes nivel ${s.lvl.toUpperCase()}? Este examen también es una <b>prueba de nivel</b>: si lo apruebas, todo lo anterior se da por hecho y pasas al viaje siguiente.</p>` : '';
  const { el } = sheet(`
    <div class="sh-station">
      ${s.name ? `<button class="sh-name en" lang="en" data-say="${esc(audioKey(s.name))}">${en(s.name)} ${icon('speaker')}</button><p class="sh-sub">${[s.es && s.es !== s.name ? esc(s.es) : '', s.mi != null ? `milla ${fmtNum(s.mi)}` : ''].filter(Boolean).join(' · ')}</p>` : `<h3>${esc(s.title)}</h3>`}
      <p class="sh-what">${s.name ? `<b>${esc(s.title)}</b> · ` : ''}${what}</p>${placement}
      ${sounds}
      ${done ? `<div class="sh-stars">${[1, 2, 3].map((k) => `<i class="${k <= stars ? 'on' : ''}">${icon('star')}</i>`).join('')}</div><p class="sh-fact">${esc(s.fact)}</p>` : ''}
      <div class="row end"><button class="btn ghost" data-v="close">Cerrar</button><button class="btn primary" data-v="go">${done ? 'Repetir' : 'Empezar'}</button></div>
    </div>`);
  el.addEventListener('click', (e) => { const b = e.target.closest('[data-say]'); if (b) say(b.dataset.say); });
  el.closest('.sheet-wrap').addEventListener('click', (e) => { if (e.target.closest('[data-v="go"]')) setTimeout(() => go('leccion/' + s.id), 120); });
}

function welcome(go) {
  const { el, done } = sheet(`<div class="welcome">
    <div class="w-train">${trainSVG('moving')}</div>
    <h3><span class="en" lang="en">Welcome aboard!</span><small>¡Bienvenido a bordo!</small></h3>
    <p>Sales de Londres hacia Edimburgo. En cada parada aprendes unos <b>sonidos del inglés</b>: a oírlos, a distinguirlos y a decirlos. Es lo que más cuesta a quien habla español, porque el inglés no se lee como se escribe.</p>
    <p>Después siguen cuatro viajes más (Gran Bretaña, Irlanda, Estados Unidos y Canadá) para aprender el idioma: <b>A1, A2, B1 y B2</b>, con el temario del Marco Común Europeo. Primero se enseña cada cosa y después se pregunta.</p>
    <label class="field"><span>¿Cómo te llamas? (opcional)</span><input type="text" maxlength="24" autocomplete="given-name" placeholder="Tu nombre"></label>
    <p class="w-name" aria-live="polite"></p>
    <div class="row end"><button class="btn primary" data-v="go">Subir al tren</button></div>
  </div>`, { dismiss: false });
  const inp = $('input', el), out = $('.w-name', el);
  inp.addEventListener('input', () => { out.innerHTML = inp.value.trim() ? `En inglés te presentarás así: <b class="en">My name is ${esc(inp.value.trim())}.</b>` : ''; });
  done.then(() => {
    store.setName(inp.value);
    store.S.intro = true; store.save(true);
    go('viaje'); dispatchEvent(new HashChangeEvent('hashchange'));
  });
}
