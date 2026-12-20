// Perfil: rango, estadísticas, sellos del pasaporte (logros), ajustes, instalar, copia del progreso y créditos.
import { ACHIEVEMENTS, rankOf, RANKS, STATIONS } from '../data/route.js';
import * as store from '../core/store.js';
import { h, $, $$, esc, en, icon, fmtNum, confirmBox, toast, sheet } from '../core/ui.js';
import { say, sfx, englishVoice } from '../core/audio.js';
import { audioKey } from '../core/text.js';
import { SOUNDS } from '../data/sounds.js';
import { seenCount } from '../game/taught.js';
import { VERSION } from '../version.js';
import { refreshFx } from '../core/fx.js';
import { topbar } from './home.js';

export function renderProfile(root, { go }) {
  const S = store.S;
  const rk = rankOf(S.xp);
  const stat = (n, label, ic) => `<div class="stat">${icon(ic)}<b>${n}</b><span>${label}</span></div>`;
  const course = (s) => !!s.lvl;
  const count = (f) => `${STATIONS.filter((s) => f(s) && store.done(s.id)).length}/${STATIONS.filter(f).length}`;
  const toggle = (k, label, desc) => `<label class="toggle"><span><b>${label}</b><small>${desc}</small></span><input type="checkbox" data-set="${k}" ${S.set[k] !== false ? 'checked' : ''}><i></i></label>`;
  const el = h(`<div class="screen profile">
    ${topbar()}
    <section class="card rank-card">
      <button class="rk-name" data-say="${esc(audioKey(rk.en))}"><span class="en" lang="en">${en(rk.en)}</span>${icon('speaker')}</button>
      <p class="rk-es">${esc(rk.es)} · nivel ${rk.level} de ${RANKS.length}${S.name ? ` · ${esc(S.name)}` : ''}</p>
      <div class="xp-track"><i style="width:${rk.pct * 100}%"></i></div>
      <p class="rk-next">${rk.next ? `${fmtNum(rk.next.xp - S.xp)} XP para <span class="en">${esc(rk.next.en)}</span> (${esc(rk.next.es)})` : '¡Rango máximo!'}</p>
    </section>
    <div class="stats">
      ${stat(fmtNum(S.xp), 'XP', 'bolt')}
      ${stat(count((s) => !course(s)), 'paradas de sonidos', 'train')}
      ${stat(count(course), 'paradas del curso', 'flag')}
      ${stat(`${store.masteredSounds()}/${SOUNDS.length}`, 'sonidos dominados', 'ear')}
      ${stat(fmtNum(seenCount()), 'palabras y frases aprendidas', 'book')}
      ${stat(fmtNum(S.tot.read || 0), 'aciertos con palabras', 'star')}
    </div>
    <section class="card passport">
      <h2>Sellos del pasaporte <small>${Object.keys(S.ach).length} de ${ACHIEVEMENTS.length}</small></h2>
      <div class="stamps">${ACHIEVEMENTS.map((a, i) => `<button class="stampbox ${S.ach[a.id] ? 'got' : ''}" data-a="${a.id}" style="--rot:${((i * 37) % 17) - 8}deg">${icon(a.icon)}<span>${esc(a.title)}</span></button>`).join('')}</div>
    </section>
    <section class="card settings">
      <h2>Ajustes</h2>
      <label class="field"><span>Tu nombre</span><input type="text" class="name" maxlength="24" value="${esc(S.name)}" placeholder="Para saludarte en inglés"></label>
      ${toggle('voice', 'Voz inglesa', 'Pronunciación de letras, palabras y frases')}
      ${toggle('sound', 'Efectos y vibración', 'Campanitas, silbato del tren…')}
      ${toggle('fig', 'Pronunciación figurada', 'Cómo suena cada palabra, escrito a la española: house → «jaus». Los símbolos del diccionario (/haʊs/) salen siempre')}
      ${toggle('speak', 'Ejercicios de hablar', 'Decir frases en voz alta con el micrófono')}
      <p class="set-note">Para entender lo que dices se usa el reconocimiento de voz del navegador, que en Chrome y Safari envía el audio a sus servidores. El juego no guarda ni envía tu voz. Si lo prefieres, apágalo: no cambia nada más.</p>
      ${toggle('fx', 'Efectos gráficos', 'Aurora, botones con brillo y partículas. Apágalo si el móvil va justo')}
      <div class="set-actions">
        <button class="btn ghost install">${icon('download')} Instalar app</button>
        <button class="btn ghost backup">Copia del progreso</button>
        <button class="btn ghost danger reset">Borrar progreso</button>
      </div>
    </section>
    <section class="card about">
      <h2>Sobre el juego</h2>
      <p><b class="en">English Express</b> · versión ${VERSION}. Aprende a oír y pronunciar los sonidos del inglés viajando de Londres a Edimburgo y, en los cuatro viajes siguientes, inglés de nivel A1 a B2 con el temario de los exámenes oficiales (el juego no da ningún título: los dan los centros examinadores, como Cambridge).</p>
      <p class="small">Voces: Kokoro-82M (licencia Apache 2.0), con acento británico y, en los viajes por Norteamérica, también norteamericano. Pronunciación: diccionario británico de misaki (Apache 2.0). Tipografías: Unbounded, Golos Text y Noto Sans para los símbolos fonéticos (SIL Open Font License). Todo funciona sin conexión una vez instalado.${englishVoice() ? '' : ' Tu navegador no tiene voz inglesa propia: el pronunciador solo puede leer en voz alta las palabras del juego.'}</p>
    </section>
  </div>`);
  root.replaceChildren(el);
  el.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-say]'); if (b) { say(b.dataset.say); return; }
    const a = e.target.closest('[data-a]');
    if (a) {
      const A = ACHIEVEMENTS.find((x) => x.id === a.dataset.a);
      sheet(`<div class="ach-sheet ${S.ach[A.id] ? 'got' : ''}"><div class="stampbox big ${S.ach[A.id] ? 'got' : ''}">${icon(A.icon)}</div><h3>${esc(A.title)}</h3><p>${esc(A.desc)}</p><p class="small">${S.ach[A.id] ? `Conseguido el ${S.ach[A.id].split('-').reverse().join('/')}` : 'Aún por conseguir'}</p><div class="row end"><button class="btn primary" data-v="ok">Cerrar</button></div></div>`);
      return;
    }
    if (e.target.closest('.install')) { window.__app.installApp(); return; }
    if (e.target.closest('.reset')) {
      if (await confirmBox('¿Borrar todo el progreso?', 'Se pierden las paradas, la XP, la racha, los sellos y lo aprendido. No se puede deshacer.', 'Borrar', 'Cancelar')) { store.reset(); toast('Progreso borrado'); go('viaje'); }
      return;
    }
    if (e.target.closest('.backup')) backup();
  });
  el.addEventListener('change', (e) => {
    const t = e.target;
    if (t.dataset.set) { store.setSetting(t.dataset.set, t.checked); sfx('tap'); if (t.dataset.set === 'fx') refreshFx(); }
  });
  const nameIn = $('.name', el);
  nameIn.addEventListener('change', () => store.setName(nameIn.value));
  return { destroy: () => store.setName(nameIn.value) };
}

function backup() {
  const { el } = sheet(`<h3>Copia del progreso</h3><p>Guarda este texto para pasar tu progreso a otro móvil o navegador, o pega aquí uno que hayas guardado.</p>
    <textarea class="backup-text" rows="5" spellcheck="false">${esc(store.exportData())}</textarea>
    <div class="row end"><button class="btn ghost copyb">${icon('copy')} Copiar</button><button class="btn primary restore">Cargar este texto</button></div>`);
  const ta = $('.backup-text', el);
  $('.copyb', el).addEventListener('click', async () => { try { await navigator.clipboard.writeText(ta.value); toast('Copiado', { icon: 'copy' }); } catch { ta.select(); } });
  $('.restore', el).addEventListener('click', async () => {
    try { store.importData(ta.value); toast('Progreso cargado'); location.hash = '#/viaje'; location.reload(); } catch (err) { toast(esc(err.message || 'Ese texto no es una copia válida'), { icon: 'info' }); }
  });
}
