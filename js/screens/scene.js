// Decorado: la llovizna que cae de fondo (estamos en Gran Bretaña), el tren nocturno de la portada
// y los paisajes de cada tramo del mapa.
import { reduceMotion } from '../core/ui.js';

export function startRain(canvas) {
  const g = canvas.getContext('2d');
  let W = 0, H = 0, drops = [], last = performance.now();
  const resize = () => {
    const dpr = Math.min(2, devicePixelRatio || 1);
    W = innerWidth; H = innerHeight;
    canvas.width = W * dpr; canvas.height = H * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(Math.min(80, (W * H) / 16000));
    drops = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, l: 6 + Math.random() * 10, v: 2.2 + Math.random() * 2.6, a: 0.08 + Math.random() * 0.16 }));
  };
  resize();
  addEventListener('resize', resize);
  const step = (now) => {
    const dt = Math.min(3, (now - last) / 16.7); last = now;
    g.clearRect(0, 0, W, H);
    if (!document.hidden && !document.body.classList.contains('immersive')) {
      g.lineCap = 'round';
      for (const d of drops) {
        d.y += d.v * dt; d.x -= d.v * 0.18 * dt;
        if (d.y > H + 12) { d.y = -12; d.x = Math.random() * (W + 60); }
        g.globalAlpha = d.a;
        g.strokeStyle = '#DCE6FF'; g.lineWidth = 1.2;
        g.beginPath(); g.moveTo(d.x, d.y); g.lineTo(d.x + d.l * 0.18, d.y - d.l); g.stroke();
      }
    }
    requestAnimationFrame(step);
  };
  if (!reduceMotion()) requestAnimationFrame(step);
}

const trees = (xs, base, col = '#0a1a33') => xs.map(([x, r]) => `<circle cx="${x}" cy="${base - r * 1.4}" r="${r}" fill="${col}"/><rect x="${x - 1.5}" y="${base - r}" width="3" height="${r}" fill="${col}"/>`).join('');
const pines = (xs, base, col = '#0a1a33') => xs.map(([x, k]) => `<path d="M${x} ${base - k} L${x - k * 0.34} ${base - k * 0.45} L${x - k * 0.2} ${base - k * 0.45} L${x - k * 0.42} ${base} L${x + k * 0.42} ${base} L${x + k * 0.2} ${base - k * 0.45} L${x + k * 0.34} ${base - k * 0.45} Z" fill="${col}"/>`).join('');

// el tren: locomotora y dos vagones con las ventanas encendidas (verde británico y crema)
export const trainSVG = (cls = '') => `<svg class="train ${cls}" viewBox="0 0 300 70" aria-hidden="true">
  <defs><linearGradient id="beam" x1="0" x2="1"><stop offset="0" stop-color="#FFE9A8" stop-opacity=".55"/><stop offset="1" stop-color="#FFE9A8" stop-opacity="0"/></linearGradient></defs>
  <path d="M286 34 L300 24 L300 52 Z" fill="url(#beam)" class="beam"/>
  <g class="smoke"><circle cx="250" cy="10" r="5"/><circle cx="242" cy="4" r="4"/><circle cx="232" cy="1" r="3"/></g>
  ${[0, 88].map((x) => `<g transform="translate(${x} 0)"><rect x="4" y="20" width="80" height="34" rx="5" fill="#2347B5"/><rect x="4" y="44" width="80" height="4" fill="#E0323C"/>
    ${[12, 30, 48, 66].map((wx) => `<rect x="${wx}" y="26" width="12" height="10" rx="2" fill="#FFD36E"/>`).join('')}
    <circle cx="20" cy="58" r="6" fill="#0a1430" stroke="#93A6D9" stroke-width="2"/><circle cx="68" cy="58" r="6" fill="#0a1430" stroke="#93A6D9" stroke-width="2"/></g>`).join('')}
  <g transform="translate(176 0)"><path d="M4 22 h62 q24 0 30 18 v14 h-92 z" fill="#E0323C"/><rect x="10" y="14" width="34" height="10" rx="3" fill="#B8202B"/>
    <rect x="44" y="6" width="9" height="16" rx="2" fill="#1b2b55"/><rect x="12" y="28" width="16" height="12" rx="2" fill="#FFD36E"/>
    <rect x="4" y="44" width="92" height="4" fill="#F6B93B"/><circle cx="96" cy="42" r="3.4" fill="#FFF3C4"/>
    <circle cx="22" cy="58" r="7" fill="#0a1430" stroke="#93A6D9" stroke-width="2"/><circle cx="52" cy="58" r="7" fill="#0a1430" stroke="#93A6D9" stroke-width="2"/><circle cx="78" cy="58" r="6" fill="#0a1430" stroke="#93A6D9" stroke-width="2"/></g>
  <rect x="0" y="65" width="300" height="3" rx="1.5" fill="#5D6E9E"/>
</svg>`;

// la portada: Londres de noche, con el Big Ben, la noria y el río
export const heroScene = () => `<svg class="hero-scene" viewBox="0 0 400 150" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <g fill="#11274d">
    <path d="M0 112 V92 H22 V84 H40 V100 H58 V88 H76 V112Z"/>
    <path d="M300 112 V96 H318 V80 H332 V96 H352 V86 H372 V100 H400 V112Z"/>
    <circle cx="96" cy="74" r="30" fill="none" stroke="#11274d" stroke-width="3"/>
    <path d="M96 74 L72 112 M96 74 L120 112" stroke="#11274d" stroke-width="3"/>
    ${Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2; return `<circle cx="${(96 + Math.cos(a) * 30).toFixed(1)}" cy="${(74 + Math.sin(a) * 30).toFixed(1)}" r="2.6"/>`; }).join('')}
  </g>
  <g fill="#0d2042"><rect x="236" y="44" width="16" height="70"/><path d="M234 46 L244 18 L254 46Z"/><rect x="242" y="10" width="4" height="10"/>
    <rect x="150" y="84" width="86" height="30"/><path d="M150 84 l6 -8 l6 8 M170 84 l6 -8 l6 8 M190 84 l6 -8 l6 8 M210 84 l6 -8 l6 8" />
    <rect x="252" y="84" width="40" height="30"/></g>
  <circle cx="244" cy="56" r="5" fill="#FFD36E" opacity=".9"/>
  <path d="M0 116 Q100 108 200 116 T400 114 V150 H0Z" fill="#2F5BD8" opacity=".35"/>
  <path d="M0 128 Q100 120 200 128 T400 126 V150 H0Z" fill="#E8EEFB"/>
  <path d="M0 134 H400" stroke="#C9D5F0" stroke-width="2"/>
</svg>`;

// paisajes de los tramos del mapa
const S = (inner) => `<svg viewBox="0 0 400 90" class="sec-scene" aria-hidden="true"><rect width="400" height="90" fill="none"/>${inner}</svg>`;
const SCENES = {
  // Londres: la torre del reloj, la noria y el Támesis
  london: () => S(`<g fill="#173569"><rect x="190" y="26" width="14" height="64"/><path d="M188 28 L197 4 L206 28Z"/><rect x="120" y="62" width="70" height="28"/><rect x="204" y="62" width="50" height="28"/></g>
    <circle cx="197" cy="38" r="4" fill="#F6B93B"/>
    <circle cx="320" cy="50" r="26" fill="none" stroke="#132d5c" stroke-width="3"/><path d="M320 50 L300 90 M320 50 L340 90" stroke="#132d5c" stroke-width="3"/>
    <path d="M0 82 Q50 78 100 82 T200 82 T300 82 T400 82 V90 H0Z" fill="#2F5BD8" opacity=".55"/>
    <rect x="40" y="60" width="16" height="22" rx="3" fill="#E0323C"/><rect x="43" y="64" width="10" height="8" fill="#FFD36E" opacity=".8"/>`),
  // Yorkshire: colinas verdes con muros de piedra y ovejas
  hills: () => S(`<path d="M0 90 V60 Q80 34 160 56 T300 44 T400 52 V90Z" fill="#173569"/>
    <path d="M0 90 V72 Q100 56 200 70 T400 66 V90Z" fill="#132d5c"/>
    <path d="M20 76 Q120 62 220 74 M180 60 Q260 50 380 60" stroke="#93A6D9" stroke-width="1.6" stroke-dasharray="3 3" fill="none"/>
    ${[[90, 70], [120, 66], [300, 58]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="6" ry="4" fill="#E8EEFB"/><circle cx="${x + 6}" cy="${y - 1}" r="2" fill="#0a1a33"/>`).join('')}`),
  // Edimburgo y Durham: un castillo sobre la roca
  castle: () => S(`<path d="M80 90 Q120 50 200 54 T330 90Z" fill="#132d5c"/>
    <g fill="#173569"><path d="M140 58 V30 h8 v6 h6 v-6 h8 v6 h6 v-6 h8 V58Z"/><rect x="176" y="20" width="16" height="38"/><path d="M174 22 h20 l-10 -14z"/>
    <path d="M196 58 V38 h8 v5 h6 v-5 h8 v5 h6 v-5 h8 V58Z"/><rect x="238" y="44" width="30" height="14"/></g>
    <rect x="182" y="30" width="4" height="8" fill="#FFD36E"/><path d="M184 8 v-6 l8 3 -8 3" fill="#E0323C" stroke="#E0323C"/>`),
  // los Lagos: agua quieta y montañas suaves
  lakes: () => S(`<path d="M0 70 L70 30 L120 56 L190 22 L260 60 L320 36 L400 64 V70Z" fill="#173569"/>
    <path d="M0 70 H400 V90 H0Z" fill="#2F5BD8" opacity=".5"/>
    <path d="M0 70 L70 86 L120 76 L190 90 M260 78 L320 86 L400 74" stroke="#173569" stroke-width="2" opacity=".5" fill="none"/>
    <path d="M150 74 h30 l-4 5 h-22z" fill="#E8EEFB"/><path d="M165 74 V60 L176 72Z" fill="#E8EEFB"/>`),
  // Liverpool y Galway: puerto con grúas y barco
  port: () => S(`<path d="M0 90 V64 H60 V54 H90 V64 H140 V90Z" fill="#132d5c"/>
    <g fill="#173569"><rect x="60" y="34" width="10" height="20"/><circle cx="65" cy="30" r="6"/><rect x="100" y="40" width="10" height="24"/><circle cx="105" cy="36" r="5"/></g>
    <path d="M220 90 V30 M220 30 H290 M280 30 V50" stroke="#93A6D9" stroke-width="3" fill="none"/>
    <path d="M0 80 Q50 76 100 80 T200 80 T300 80 T400 80 V90 H0Z" fill="#2F5BD8" opacity=".6"/>
    <path d="M300 78 H390 L380 88 H310Z" fill="#E8EEFB"/><rect x="320" y="66" width="44" height="12" rx="2" fill="#E8EEFB"/><rect x="340" y="56" width="8" height="10" fill="#E0323C"/>`),
  // Cotswolds y Kilkenny: casitas con tejado de paja y torre de iglesia
  village: () => S(`<path d="M0 90 V74 Q200 64 400 74 V90Z" fill="#132d5c"/>
    ${[[60, 0], [130, 1], [270, 0]].map(([x, k]) => `<rect x="${x}" y="58" width="44" height="22" fill="#173569"/><path d="M${x - 4} 60 Q${x + 22} ${k ? 36 : 40} ${x + 48} 60Z" fill="#F6B93B" opacity=".75"/><rect x="${x + 8}" y="64" width="8" height="7" fill="#FFD36E"/>`).join('')}
    <g fill="#173569"><rect x="200" y="34" width="20" height="46"/><path d="M198 36 L210 10 L222 36Z"/></g>
    ${trees([[30, 9], [354, 11], [380, 8]], 80, '#173569')}`),
  // la costa de Irlanda: acantilados y mar
  cliffs: () => S(`<path d="M0 90 V40 Q30 36 60 44 L120 46 L150 90Z" fill="#173569"/><path d="M250 90 L280 50 Q320 40 400 46 V90Z" fill="#173569"/>
    <path d="M0 40 Q30 36 60 44 L120 46" stroke="#3EE6B0" stroke-width="3" fill="none"/><path d="M280 50 Q320 40 400 46" stroke="#3EE6B0" stroke-width="3" fill="none"/>
    <path d="M120 74 Q170 70 220 74 T320 74 V90 H120Z" fill="#2F5BD8" opacity=".6"/>
    <path d="M150 64 q8 -6 16 0 M200 56 q6 -5 12 0" stroke="#E8EEFB" stroke-width="1.6" fill="none"/>`),
  // Nueva York y Chicago: rascacielos
  skyline: () => S(`<g fill="#132d5c"><rect x="20" y="50" width="30" height="40"/><rect x="56" y="34" width="24" height="56"/><rect x="300" y="44" width="34" height="46"/><rect x="340" y="58" width="40" height="32"/></g>
    <g fill="#173569"><rect x="140" y="30" width="30" height="60"/><rect x="176" y="14" width="26" height="76"/><path d="M180 14 L189 0 L198 14Z"/><rect x="188" y="-6" width="2" height="8"/><rect x="208" y="40" width="34" height="50"/><rect x="248" y="24" width="24" height="66"/></g>
    ${[[150, 40], [160, 52], [184, 26], [192, 44], [216, 50], [228, 64], [254, 34], [262, 54]].map(([x, y]) => `<rect x="${x}" y="${y}" width="4" height="5" fill="#FFD36E" opacity=".85"/>`).join('')}`),
  // las praderas: trigo, silo y cielo enorme
  plains: () => S(`<path d="M0 90 V70 Q200 62 400 70 V90Z" fill="#173569"/>
    <path d="M0 76 Q100 70 200 76 T400 74" stroke="#F6B93B" stroke-width="2" opacity=".6" fill="none"/>
    <g fill="#132d5c"><rect x="280" y="34" width="22" height="40"/><path d="M278 36 L291 22 L304 36Z"/><rect x="306" y="46" width="14" height="28"/><rect x="250" y="56" width="26" height="18"/><path d="M248 58 L263 46 L278 58Z"/></g>
    <circle cx="80" cy="28" r="12" fill="#F6B93B" opacity=".9"/>`),
  // Utah y Colorado: cañones y mesetas rojas
  canyon: () => S(`<path d="M0 90 V50 H50 V40 H110 V60 H150 V90Z" fill="#B8202B" opacity=".75"/><path d="M240 90 V46 H290 V36 H340 V54 H400 V90Z" fill="#B8202B" opacity=".75"/>
    <path d="M150 90 V70 Q195 60 240 70 V90Z" fill="#173569"/>
    <path d="M0 62 H150 M240 60 H400" stroke="#E0323C" stroke-width="1.5" opacity=".6"/>
    <circle cx="200" cy="26" r="11" fill="#F6B93B" opacity=".9"/>`),
  // Halifax y la costa atlántica: faro sobre las rocas
  lighthouse: () => S(`<path d="M0 74 Q50 68 100 74 T200 74 T300 74 T400 74 V90 H0Z" fill="#2F5BD8" opacity=".55"/>
    <path d="M220 90 Q250 64 300 68 T400 72 V90Z" fill="#132d5c"/>
    <path d="M286 68 L292 28 H306 L312 68Z" fill="#E8EEFB"/><path d="M288 50 H310 M290 38 H308" stroke="#E0323C" stroke-width="5"/>
    <rect x="290" y="20" width="18" height="8" fill="#173569"/><circle cx="299" cy="24" r="3" fill="#FFD36E"/>
    <path d="M308 24 L400 6 V40Z" fill="#FFE9A8" opacity=".18"/>`),
  // las Rocosas canadienses: picos nevados, pinos y lago turquesa
  rockies: () => S(`<path d="M0 72 L60 26 L100 52 L160 10 L220 54 L270 22 L330 60 L400 30 V72Z" fill="#173569"/>
    <path d="M160 10 L176 25 L166 24 L160 30 L152 23 L146 23Z M270 22 L282 33 L270 32 L262 34Z M60 26 L72 36 L60 36Z" fill="#E8EEFB"/>
    <path d="M0 72 H400 V90 H0Z" fill="#3EE6B0" opacity=".35"/>
    ${pines([[20, 40], [44, 30], [354, 38], [380, 30]], 84, '#0a1a33')}`),
};
export const sectionScene = (kind) => (SCENES[kind] || SCENES.hills)();
