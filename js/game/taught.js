// Qué se le ha presentado ya al jugador y qué no.
// Regla de la casa: nunca se pregunta algo que no se haya enseñado antes en una tarjeta (inglés, cómo se pronuncia,
// qué significa y su audio). No se pregunta qué significa, ni cómo se dice en inglés, ni se pide escribirlo o
// montarlo a partir del español. Lo que aún no se ha enseñado solo se puede oír, pronunciar o leer, con su
// traducción a la vista.
// Aquí se apunta cada tarjeta que se ve; js/game/build.js lo consulta al montar las lecciones, los controles,
// el reto del día, el repaso y los juegos, y tools/check_taught.mjs comprueba que se cumple.
import { S, save } from '../core/store.js';
import { WORDS } from '../data/words.js';
import '../data/extras.js'; // registra las lecciones de los módulos aparte (central de alarmas)

// la misma palabra inglesa con dos significados (right: correcto / derecha) son dos cosas que enseñar
const keyOf = (w) => `${w.plain.toLowerCase()}|${w.es}`;
function table() {
  if (!S.seen) S.seen = {};
  return S.seen;
}

export const seen = (w) => !!w && !!table()[keyOf(w)];
// se llama al mostrar una tarjeta: admite palabras o sus números
export function markSeen(ws) {
  const T = table();
  let changed = false;
  for (const x of ws) {
    const w = typeof x === 'number' ? WORDS[x] : x;
    if (w && !T[keyOf(w)]) { T[keyOf(w)] = 1; changed = true; }
  }
  if (changed) save();
}
export const seenCount = () => Object.keys(table()).length;

// lo que exige haber aprendido cada ejercicio (lo usan build.js y, escrito aparte a propósito, tools/check_taught.mjs)
export function needs(it) {
  switch (it.type) {
    case 'word_meaning': return it.guess ? [] : [it.w];
    case 'es_en': return [it.w];
    case 'wpairs': return it.ws;
    case 'order': return it.mode === 'es' ? [it.w] : [];
    case 'build': return it.mode === 'es' ? [it.w] : [];
    default: return [];
  }
}
