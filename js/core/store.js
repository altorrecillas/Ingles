// Progreso del jugador, guardado en el navegador (localStorage): XP, paradas, dominio de cada sonido, letra y palabra,
// racha de días, misiones del día y sellos del pasaporte.
import { STATIONS, STATION, ACHIEVEMENTS, MISSIONS, MISSION_XP, rankOf } from '../data/route.js';
import { SOUNDS } from '../data/sounds.js';
import { Rng, seedFrom } from './rng.js';

const KEY = 'english-express.v1';
const listeners = {};
export const on = (ev, fn) => { (listeners[ev] ||= []).push(fn); };
const emit = (ev, data) => (listeners[ev] || []).forEach((fn) => fn(data));

export const pad = (n) => String(n).padStart(2, '0');
export const dayKey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const dayNum = (key = dayKey()) => { const [y, m, d] = key.split('-').map(Number); return Math.round(Date.UTC(y, m - 1, d) / 864e5); };
export const keyOfNum = (n) => { const d = new Date(n * 864e5); return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`; };

const fresh = () => ({
  v: 1, name: '', created: dayKey(), xp: 0,
  st: {}, L: {}, W: {},
  streak: { n: 0, best: 0, last: -1 },
  days: {}, tot: {}, ach: {},
  best: { rain: 0, express: 0, memory: 0, ear: 0, vias: 0, sent: 0, spell: 0 },
  X: {}, // módulos aparte (central de alarmas): lección o llamada → estrellas
  ear: {}, // «Oído fino»: aciertos e intentos de cada contraste
  set: { sound: true, voice: true, fig: true, fx: true, speak: true },
  intro: false,
});

export let S = load();

function load() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY));
    if (raw && raw.v === 1) {
      const base = fresh();
      return { ...base, ...raw, set: { ...base.set, ...raw.set }, best: { ...base.best, ...raw.best }, streak: { ...base.streak, ...raw.streak } };
    }
  } catch { /* datos dañados: empezamos de cero */ }
  return fresh();
}

let saveTimer = 0;
export function save(now = false) {
  clearTimeout(saveTimer);
  const write = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* sin espacio o modo privado */ } };
  if (now) write(); else saveTimer = setTimeout(write, 250);
}
if (typeof addEventListener === 'function') addEventListener('pagehide', () => save(true));

export function reset() { S = fresh(); save(true); emit('change'); }
export function exportData() { return JSON.stringify(S); }
export function importData(json) {
  const d = JSON.parse(json);
  if (!d || d.v !== 1) throw new Error('No es una copia de English Express');
  localStorage.setItem(KEY, JSON.stringify(d)); S = load(); emit('change');
}

// ---------------------------------------------------------------- día de hoy
export function today() {
  const k = dayKey();
  if (!S.days[k]) {
    S.days[k] = { xp: 0, claimed: [] };
    const keys = Object.keys(S.days).sort();
    while (keys.length > 70) delete S.days[keys.shift()];
  }
  return S.days[k];
}

// racha: días seguidos practicando (una lección, el reto diario o un minijuego cuentan)
export function streakNow() {
  const t = dayNum();
  return S.streak.last >= t - 1 ? S.streak.n : 0;
}
export function markActive() {
  const t = dayNum();
  const before = S.streak.n;
  if (S.streak.last === t) return;
  S.streak.n = S.streak.last === t - 1 ? S.streak.n + 1 : 1;
  S.streak.last = t;
  S.streak.best = Math.max(S.streak.best, S.streak.n);
  today().active = 1;
  const h = new Date().getHours();
  if (h >= 23) unlock('buho');
  if (h < 8 && h >= 4) unlock('alondra');
  if (S.streak.n > before) emit('streak', S.streak.n);
  checkAchievements();
  save();
}

// ---------------------------------------------------------------- XP y eventos
export function addXP(n) {
  if (n <= 0) return;
  const before = rankOf(S.xp).level;
  S.xp += n;
  today().xp += n;
  emit('xp', n);
  const after = rankOf(S.xp);
  if (after.level > before) emit('rank', after);
  checkMissions();
  save();
}

// cuenta algo de hoy (y del total): lesson, correct, listen, game, perfect, spoken, pron, daily…
export function track(ev, n = 1) {
  const d = today();
  d[ev] = (d[ev] || 0) + n;
  S.tot[ev] = (S.tot[ev] || 0) + n;
  checkMissions();
  checkAchievements();
  save();
}

// ---------------------------------------------------------------- dominio (repaso espaciado tipo Leitner)
function bump(map, k, ok) {
  const r = (map[k] ||= { b: 0, ok: 0, ko: 0, t: 0 });
  if (ok) { r.ok++; r.b = Math.min(5, r.b + 1); } else { r.ko++; r.b = Math.max(0, r.b - 2); }
  r.t = dayNum();
}
// k: el símbolo de un sonido («iː», «ʃ») o una letra del abecedario con almohadilla («#A»)
export function soundResult(k, ok) { bump(S.L, k, ok); save(); }
export function wordResult(plainWord, ok) {
  bump(S.W, plainWord.toLowerCase(), ok);
  if (ok) S.tot.read = (S.tot.read || 0) + 1;
  save();
}
export const soundBox = (k) => (S.L[k] ? S.L[k].b : 0);
export const masteredSounds = () => SOUNDS.filter((x) => soundBox(x.s) >= 3).length;

// cuánto «pide repaso» algo: poco dominado y visto hace tiempo
export function dueScore(rec) {
  if (!rec) return 6;
  const days = Math.max(0, dayNum() - rec.t);
  return (5 - rec.b) * 2 + Math.min(days, 14) * 0.6 + (rec.ko > rec.ok ? 1 : 0);
}

// ---------------------------------------------------------------- estaciones
export const stars = (id) => (S.st[id] ? S.st[id].stars : 0);
export const done = (id) => stars(id) > 0;
export function stationResult(id, st) {
  const r = (S.st[id] ||= { stars: 0, plays: 0 });
  const first = r.stars === 0;
  r.plays++;
  r.stars = Math.max(r.stars, st);
  // los exámenes finales sirven de prueba de nivel: si apruebas uno, todo lo anterior cuenta como terminado
  const fin = STATIONS.findIndex((s) => s.id === id);
  if (isFinal(STATIONS[fin])) for (const s of STATIONS.slice(0, fin)) if (!done(s.id)) S.st[s.id] = { stars: 1, plays: 0, skip: true };
  checkAchievements();
  save();
  return first;
}
// índice de la primera estación sin terminar (la «siguiente parada»)
export function currentIndex() {
  const i = STATIONS.findIndex((s) => !done(s.id));
  return i < 0 ? STATIONS.length - 1 : i;
}
export const isFinal = (s) => s?.type === 'final' || s?.type === 'ufinal';
// cada parada se abre al terminar la anterior; los exámenes finales están siempre abiertos (prueba de nivel)
export const unlocked = (i) => i === 0 || done(STATIONS[i - 1].id) || done(STATIONS[i].id) || isFinal(STATIONS[i]);
// hecha de verdad (no dada por sabida al aprobar un examen de nivel)
export const played = (id) => done(id) && !S.st[id].skip;
export function knownSounds() {
  const set = new Set();
  for (const s of STATIONS) if (done(s.id)) for (const u of [...(s.learn || []), ...(s.friends || [])]) set.add(u);
  return set;
}
export const totalStars = () => STATIONS.reduce((a, s) => a + stars(s.id), 0);

// ---------------------------------------------------------------- misiones del día
export function missionsToday() {
  const k = dayKey();
  const r = new Rng(seedFrom('mis' + k));
  const pool = r.shuffle(MISSIONS.filter((m) => !(m.id === 'perfect' && !done('london')) && !(m.speak && (S.set.speak === false || !done('london')))));
  const d = S.days[k] || { claimed: [] };
  const list = [{ id: 'daily', text: 'Completa el reto del día', goal: 1 }, ...pool.slice(0, 2)];
  return list.map((m) => ({ ...m, have: Math.min(m.goal, d[m.id] || 0), claimed: (d.claimed || []).includes(m.id) }));
}
function checkMissions() {
  const d = today();
  for (const m of missionsToday()) {
    if (!m.claimed && m.have >= m.goal) {
      d.claimed.push(m.id);
      S.xp += MISSION_XP; d.xp += MISSION_XP;
      emit('mission', m);
    }
  }
}

// ---------------------------------------------------------------- sellos (logros)
export function unlock(id) {
  if (S.ach[id]) return;
  S.ach[id] = dayKey();
  const a = ACHIEVEMENTS.find((x) => x.id === id);
  if (a) emit('achievement', a);
  save();
}
export function checkAchievements() {
  const c = (id, cond) => { if (cond && !S.ach[id]) unlock(id); };
  c('billete', done('london'));
  c('vocales', done('newark'));
  c('control1', done('control1'));
  c('sonidos', done('durham'));
  c('fin', done('edinburgh'));
  c('a1start', played('glasgow'));
  c('a1', done('cardiff'));
  c('a2start', played('dublin'));
  c('a2', done('belfast'));
  c('b1start', played('newyork'));
  c('b1', done('sanfrancisco'));
  c('b2start', played('halifax'));
  c('b2', done('vancouver'));
  c('oido', (S.best.ear || 0) >= 12);
  c('vias', (S.best.vias || 0) >= 25);
  c('frases', (S.best.sent || 0) >= 8);
  c('voz', (S.tot.spoken || 0) >= 25);
  c('central', Object.keys(S.X || {}).filter((k) => k.startsWith('al_') && !k.startsWith('al_call')).length >= 6);
  c('perfecto', (S.tot.perfect || 0) >= 1);
  c('perfecto5', STATIONS.filter((s) => stars(s.id) === 3).length >= 5);
  c('racha3', S.streak.best >= 3);
  c('racha7', S.streak.best >= 7);
  c('racha30', S.streak.best >= 30);
  c('deletreo', (S.best.spell || 0) >= 8);
  c('lector50', (S.tot.read || 0) >= 50);
  c('lector300', (S.tot.read || 0) >= 300);
  c('lector1000', (S.tot.read || 0) >= 1000);
  c('dominio', masteredSounds() >= SOUNDS.length);
  c('lluvia', S.best.rain >= 500);
  c('cabinas', (S.tot.memoryWin || 0) >= 1);
  c('expres', S.best.express >= 20);
  c('reto7', (S.tot.daily || 0) >= 7);
  c('pron', (S.tot.pron || 0) >= 1);
}

export const settings = () => S.set;
export function setSetting(k, v) { S.set[k] = v; save(); emit('settings', S.set); }
export function setName(n) { S.name = n.trim().slice(0, 24); save(); emit('change'); }
export { STATION, emit };
