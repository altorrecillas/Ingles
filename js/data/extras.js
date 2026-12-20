// Módulos aparte del viaje: se registran aquí para que sus palabras y frases tengan audio y se puedan practicar.
import { addUnits, parseDialog, registerPhrase } from './course.js';
import { ALARM } from './course_alarm.js';

addUnits(ALARM.units, 'pro');
const lines = (b) => (b || '').trim().split('\n').map((l) => l.trim()).filter(Boolean);

// central de alarmas: lecciones, guion de llamada (frases sueltas) y llamadas completas
export const ALARM_UNITS = ALARM.units.map((u) => ({ id: u.id, title: u.title, sub: u.sub || '', emoji: u.emoji || '' }));
export const ALARM_BOOK = ALARM.book.map((sec) => ({
  t: sec.t, who: sec.who, note: sec.note || '',
  items: lines(sec.items).map((l) => { const [en, es = ''] = l.split('|').map((x) => x.trim()); return registerPhrase(en, es, ['pro', 'sent', 'book']); }),
}));
export const ALARM_CALLS = ALARM.calls.map((text, i) => {
  const D = parseDialog(text);
  // quién hace de operador: la voz A (hombre) o la B (mujer)
  const op = D.names.findIndex((n) => /operator/i.test(n)) === 1 ? 'B' : 'A';
  // cada línea queda también como frase, para poder practicarla; las de la voz de mujer (fv) solo tienen el audio f_…
  for (const l of D.lines) {
    const w = registerPhrase(l.en, l.es, ['pro', 'dlg', ...(l.who === 'B' ? ['fv'] : [])]);
    // una frase que solo existe con la voz de mujer suena siempre con ese clip (también al repasarla o decirla en voz alta)
    if (l.who === 'B' && l.key && w.tags.includes('fv') && !w.tags.includes('book') && !w.tags.includes('sent')) w.key = l.key;
    l.w = w.id;
  }
  return { id: `al_call${i + 1}`, op, ...D };
});
