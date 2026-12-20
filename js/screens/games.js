// Pestaña de juegos: para afianzar lo aprendido (oído, finales y preposiciones, frases), minijuegos y repaso.
import * as store from '../core/store.js';
import { h, esc, icon, fmtNum } from '../core/ui.js';
import { CONTRASTS, DECKS } from '../data/pairs.js';
import { SOUNDS } from '../data/sounds.js';
import { UNITS } from '../data/course.js';
import { topbar } from './home.js';

export function renderGames(root) {
  const S = store.S;
  const due = SOUNDS.filter((x) => S.L[x.s] && store.soundBox(x.s) < 3).length;
  const units = UNITS.filter((u) => store.done(u)).length;
  const tried = CONTRASTS.filter((c) => S.ear?.[c.id]?.[1]).length;
  const card = (href, ic, cls, title, text, meta) => `<a class="game-card ${cls}" href="#/${href}"><span class="gc-ic">${icon(ic)}</span><span class="gc-txt"><b>${title}</b><span>${text}</span>${meta ? `<small>${meta}</small>` : ''}</span></a>`;
  const el = h(`<div class="screen games">
    ${topbar()}
    <header class="screen-head"><h1>Juegos</h1><p>Diez minutos de juego fijan lo que has aprendido en el viaje. Cada uno trabaja una cosa distinta.</p></header>

    <h2 class="gsec">Oído y pronunciación<small>lo que más cuesta a quien habla español</small></h2>
    <div class="game-grid">
      ${card('juego/oido', 'ear', 'g-ear', 'Oído fino', 'Dos palabras casi iguales y varias voces: ¿cuál has oído? ship o sheep, cat o cut, very o berry.', S.best.ear ? `Récord: ${S.best.ear}/12 · ${tried} de ${CONTRASTS.length} contrastes probados` : `${CONTRASTS.length} parejas de sonidos`)}
      ${card('juego/vias', 'shapes', 'g-gen', 'Tres vías', `60 segundos para mandar cada tarjeta a su vía: ${DECKS.map((d) => esc(d.name.replace(/^El |^La /, ''))).join(', ')}.`, S.best.vias ? `Récord: ${S.best.vias} tarjetas` : '')}
      ${card('juego/deletreo', 'pen', 'g-pen', 'Concurso de deletreo', 'Oyes una palabra, un nombre o un código, y lo escribes. Como por teléfono: «double L», «at», «dot».', S.best.spell ? `Récord: ${S.best.spell}/10` : '')}
      ${card('repaso', 'brain', 'g-brain', 'Repaso inteligente', 'Una lección con lo que más te cuesta o hace más que no ves.', due ? `${due} sonidos por afianzar` : '')}
    </div>

    <h2 class="gsec">Palabras y frases<small>solo con lo que ya te he enseñado</small></h2>
    <div class="game-grid">
      ${card('juego/frases', 'chat', 'g-sent', 'Frases contrarreloj', 'Monta en inglés las frases de tus lecciones antes de que se acabe el tiempo.', S.best.sent ? `Récord: ${S.best.sent} frases` : units ? `Con las frases de ${units} ${units === 1 ? 'lección' : 'lecciones'}` : 'Se abre con la primera lección del curso')}
      ${card('juego/expres', 'bolt', 'g-bolt', 'Exprés', '60 segundos: cómo suena, qué significa, qué palabra oyes.', S.best.express ? `Récord: ${S.best.express} aciertos` : '')}
      ${card('juego/cabinas', 'booth', 'g-doll', 'Cabinas rojas', 'Abre las cabinas de teléfono y encuentra las parejas.', S.best.memory ? `Mejor tiempo: ${S.best.memory} s` : '')}
      ${card('juego/lluvia', 'rain', 'g-snow', 'Lluvia de letras', 'Suena el nombre de una letra: atrápala antes de que llegue al suelo. La E se llama «i:».', S.best.rain ? `Récord: ${fmtNum(S.best.rain)}` : '')}
    </div>

    <h2 class="gsec">Inglés para CRAs<small>un apartado aparte del viaje</small></h2>
    <div class="game-grid">
      ${card('central', 'shield', 'g-pro', 'Central de alarmas', 'Vocabulario, guion de llamada y conversaciones con clientes que hablan inglés, para operadores.', `${Object.keys(S.X || {}).length ? `${Object.keys(S.X).length} lecciones y llamadas hechas` : '6 lecciones · 8 llamadas'}`)}
    </div>
  </div>`);
  root.replaceChildren(el);
  return {};
}
