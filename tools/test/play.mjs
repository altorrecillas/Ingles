// Prueba automática con un navegador de verdad (Chromium): recorre pantallas y lecciones enteras respondiendo bien,
// hace capturas y avisa de cualquier error de la página. Además comprueba la regla de oro: ninguna pregunta de
// significado sobre algo que todavía no ha salido en una tarjeta (lo que el juego apunta en «seen»).
//
// Uso:  python3 tools/serve.py 8091 &   y luego   node tools/test/play.mjs [vista] [escenario...]
//   vistas: phone (390×844), land (740×360, móvil en horizontal), small (667×320), desk (1280×800); por defecto todas
//   escenarios: screens, lesson:<parada>, daily, review:<parada>, home:<parada>, games, central, central:leccion:<id>
//   (por defecto: screens lesson:london lesson:stevenage lesson:grantham)
// Variables: BASE (http://localhost:8091/), OUT (carpeta de capturas, por defecto tools/test/out),
//            EMOJI_FONT (ruta a NotoColorEmoji.ttf si el sistema no tiene emojis, solo para las capturas),
//            MOTION=reduce (como un móvil con «reducir movimiento»), FX=off (con los efectos apagados en el perfil)
import { playwright } from './pw.mjs';
import { mkdirSync, readFileSync, existsSync } from 'node:fs';
import { STATIONS } from '../../js/data/route.js';
import { LEVEL_UNITS } from '../../js/data/course.js';

const BASE = process.env.BASE || 'http://localhost:8091/';
const OUT = process.env.OUT || new URL('./out/', import.meta.url).pathname;
const EMOJI = process.env.EMOJI_FONT;
const KEY = 'english-express.v1';
mkdirSync(OUT, { recursive: true });
const VIEWS = {
  phone: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
  land: { viewport: { width: 740, height: 360 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
  small: { viewport: { width: 667, height: 320 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
  desk: { viewport: { width: 1280, height: 800 } },
};
const args = process.argv.slice(2);
const views = args.filter((a) => VIEWS[a]);
const scen = args.filter((a) => !VIEWS[a]);
const runViews = views.length ? views : Object.keys(VIEWS);
const runScen = scen.length ? scen : ['screens', 'lesson:london', 'lesson:stevenage', 'lesson:grantham'];
// todas las paradas en orden: primer viaje y después las del curso
const ORDER = [...STATIONS.map((x) => x.id), ...Object.values(LEVEL_UNITS).flat().map((u) => u.id)];

// progreso a mitad del primer viaje (hasta Newark). Sin «seen»: como unos datos importados de antes, el juego
// tiene que deducir lo enseñado de las paradas hechas
const MID = (() => {
  const st = {};
  for (const id of ['london', 'stevenage', 'peterborough', 'grantham', 'newark']) st[id] = { stars: id === 'peterborough' ? 2 : 3, plays: 1 };
  const L = {};
  ['iː', 'ɪ', 'uː', 'ʊ', 'e', 'æ', 'ʌ', 'ɑː', 'ə', 'ɜː', 'ɒ', 'ɔː', 'eɪ', 'aɪ'].forEach((s, i) => (L[s] = { b: (i % 5) + 1, ok: 5, ko: 1, t: 0 }));
  'ABCDEFGHIJ'.split('').forEach((u, i) => (L[`#${u}`] = { b: (i % 4) + 1, ok: 3, ko: 1, t: 0 }));
  return { v: 1, name: 'Alejandro', created: '2026-12-10', xp: 640, st, L, W: {}, streak: { n: 4, best: 6, last: 99999 },
    days: {}, tot: { listen: 32, lesson: 5 }, ach: { billete: '2026-12-10', london: '2026-12-12' }, best: { rain: 340, express: 12, memory: 41 },
    set: { sound: true, voice: true, fig: true, fx: true }, intro: true };
})();
const upTo = (id) => { const k = ORDER.indexOf(id); const st = {}; ORDER.slice(0, k).forEach((s) => (st[s] = { stars: 3, plays: 1 })); return st; };

const errors = [];
const { chromium } = await playwright();
const browser = await chromium.launch();

async function newPage(view, state) {
  const ctx = await browser.newContext({ ...VIEWS[view], locale: 'es-ES', serviceWorkers: process.env.SW ? 'allow' : 'block',
    reducedMotion: process.env.MOTION === 'reduce' ? 'reduce' : 'no-preference' });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(`[${view}] pageerror: ${e.message}`));
  page.on('response', (r) => { if (r.status() === 404) errors.push(`[${view}] 404: ${decodeURIComponent(r.url().split('/').slice(3).join('/'))}`); });
  page.on('console', (m) => { if (m.type() === 'error') errors.push(`[${view}] console: ${m.text()}`); });
  if (EMOJI && existsSync(EMOJI)) {
    const font = readFileSync(EMOJI);
    await page.route('**/__qa_emoji.ttf', (r) => r.fulfill({ body: font, contentType: 'font/ttf' }));
    await page.addInitScript(() => {
      const css = ['Golos', 'Unbounded'].map((f) => `@font-face{font-family:'${f}';src:url(/__qa_emoji.ttf);unicode-range:U+1F000-1FAFF,U+2600-27BF,U+2B00-2BFF,U+FE0F,U+200D,U+2190-21FF,U+2300-23FF,U+1F1E6-1F1FF;}`).join('');
      addEventListener('DOMContentLoaded', () => { const s = document.createElement('style'); s.textContent = css; document.head.append(s); });
    });
  }
  await page.addInitScript(([s, fxOff, key]) => {
    if (sessionStorage.getItem('qa-set')) return; // solo al abrir la página: así las recargas conservan el progreso
    sessionStorage.setItem('qa-set', '1');
    if (s === 'fresh') localStorage.removeItem(key);
    else if (s) { const d = JSON.parse(s); if (fxOff) d.set = { ...d.set, fx: false }; d.streak.last = Math.round(Date.UTC(new Date().getFullYear(), new Date().getMonth(), new Date().getDate()) / 864e5) - 1; localStorage.setItem(key, JSON.stringify(d)); }
  }, [state === 'fresh' ? 'fresh' : state ? JSON.stringify(state) : '', process.env.FX === 'off', KEY]);
  return { ctx, page };
}
const shot = async (page, name, full = false) => { await page.waitForTimeout(250); await page.screenshot({ path: `${OUT}/${name}.png`, fullPage: full }); };

// responde bien al ejercicio que haya en pantalla (y apunta si pregunta algo que no se ha enseñado)
async function solve(page) {
  const type = await page.$eval('.ex-slide', (e) => e.dataset.type).catch(() => null);
  if (!type) return null;
  const plan = await page.evaluate(async () => {
    const it = document.querySelector('.ex-slide').__it;
    const { WORDS } = await import('/js/data/words.js');
    const C = await import('/js/data/course.js');
    const P = await import('/js/data/pairs.js');
    const T = await import('/js/game/taught.js');
    const w = it.w != null ? WORDS[it.w] : null;
    // la regla de oro, mirada en el momento de preguntar
    const miss = T.needs(it).filter((id) => !T.seen(WORDS[id])).map((id) => WORDS[id].src);
    const untaught = miss.length ? `${it.type}${it.mode ? '/' + it.mode : ''}: «${miss.join('», «')}»` : '';
    const r = (() => {
      switch (it.type) {
        case 'listen_letter': return { click: it.opts.indexOf(it.L) };
        case 'letter_name': return { letterName: it.L };
        case 'which_sound': return { click: it.opts.indexOf(it.S) };
        case 'minimal': return { click: it.t };
        case 'word_pron': return { click: it.opts.indexOf(w.fig) };
        case 'word_meaning': case 'listen_word': case 'es_en': return { click: it.opts.indexOf(w.id) };
        case 'build': return { build: it.mode === 'spell' ? [...it.sp] : [...w.src.toLowerCase()].filter((c) => /[a-z0-9]/.test(c)) };
        case 'tap': return it.kind === 'stress' ? { tap: P.STRESS[it.k].a } : { tap: P.SILENT[it.k].at };
        case 'pairs': return { pairs: it.ks };
        case 'wpairs': return { pairs: it.ws };
        case 'choice': return { click: it.kind === 'fill' ? it.opts.indexOf(it.a) : P.DECK[it.deck].vias.findIndex((v) => v.id === P.DECK[it.deck].items[it.k].a) };
        case 'dialog': return { dialog: (it.d || C.COURSE[it.u].dialog).qs.slice(0, 2).map((q) => q.a) };
        case 'reply': return { click: it.opts.findIndex((o) => o.en === it.d.lines[it.i].en) };
        case 'speak': return { speak: true };
        case 'order': {
          const used = new Set();
          return { order: C.sentenceTiles(w.src).map(C.tileKey).map((k) => { const i = it.tiles.findIndex((t, j) => !used.has(j) && C.tileKey(t) === k); used.add(i); return i; }) };
        }
        default: return {};
      }
    })();
    return { ...r, untaught };
  });
  if (plan.untaught) errors.push(`pregunta sin enseñar antes → ${plan.untaught}`);
  if (plan.letterName) {
    const fig = await page.evaluate(async (u) => (await import('/js/data/sounds.js')).LETTER[u].fig, plan.letterName);
    await page.locator('.opt', { hasText: fig }).first().click();
  } else if (plan.click != null && plan.click >= 0) await page.locator('.opt').nth(plan.click).click();
  else if (plan.tap != null) await page.locator(`.sv[data-i="${plan.tap}"]`).click();
  else if (plan.build) {
    for (const c of plan.build) {
      const i = await page.$$eval('.tile', (ts, c) => ts.findIndex((t) => !t.disabled && t.textContent.toLowerCase() === c.toLowerCase()), c);
      await page.locator('.tile').nth(i).click();
    }
  } else if (plan.dialog) {
    await page.waitForTimeout(700);
    await page.locator('.ex-dialog .skip').click();
    for (const a of plan.dialog) { await page.locator('.dq .opt', { hasText: a }).first().click(); await page.waitForTimeout(950); }
  } else if (plan.speak) {
    await page.waitForTimeout(300);
    await page.locator('.ex-speak .skip').click();
  } else if (plan.order) {
    for (const i of plan.order) await page.locator(`.otile[data-i="${i}"]`).click();
  } else if (plan.pairs) {
    for (const u of plan.pairs) { await page.locator(`.pc[data-u="${u}"]`).click(); await page.locator(`.pc[data-s="${u}"]`).click(); await page.waitForTimeout(80); }
  }
  return type;
}

async function playLesson(page, view, hash, tag) {
  await page.goto(BASE + hash);
  await page.waitForSelector('.ex-slide');
  const seen = [];
  for (let n = 0; n < 120; n++) {
    if (await page.locator('.results').count()) break;
    const type = await page.$eval('.ex-slide', (e) => e.dataset.type).catch(() => null);
    if (!type) { await page.waitForTimeout(200); continue; }
    if (!seen.includes(type)) await shot(page, `${view}-${tag}-${String(n).padStart(2, '0')}-${type}`);
    const daily = hash === '#/reto';
    await solve(page);
    if (daily) await page.waitForTimeout(300); else await page.waitForSelector('.lfoot.ready', { timeout: 10000 });
    if (!seen.includes(type)) { seen.push(type); await shot(page, `${view}-${tag}-${String(n).padStart(2, '0')}-${type}-ok`); }
    if (!daily) await page.locator('.next').click();
    await page.waitForTimeout(daily ? 700 : 150);
  }
  await page.waitForSelector('.results', { timeout: 10000 });
  await page.waitForTimeout(1600);
  await shot(page, `${view}-${tag}-results`);
  const res = await page.$eval('.ticket', (t) => t.innerText.replace(/\s+/g, ' '));
  return { seen, res };
}

for (const view of runViews) {
  for (const sc of runScen) {
    if (sc === 'screens') {
      let { ctx, page } = await newPage(view, 'fresh');
      await page.goto(BASE); await page.waitForSelector('.welcome'); await shot(page, `${view}-00-welcome`);
      await page.fill('.welcome input', 'Alejandro'); await shot(page, `${view}-01-welcome-name`);
      await page.click('[data-v="go"]'); await page.waitForTimeout(600); await shot(page, `${view}-02-home-fresh`, true);
      // un jugador nuevo en los juegos: los que necesitan palabras enseñadas tienen que esperar, no inventárselas
      await page.goto(BASE + '#/juego/frases'); await page.waitForTimeout(700); await shot(page, `${view}-02b-frases-fresh`);
      await page.goto(BASE + '#/juego/expres'); await page.waitForTimeout(700); await shot(page, `${view}-02c-expres-fresh`);
      await ctx.close();
      ({ ctx, page } = await newPage(view, MID));
      await page.goto(BASE); await page.waitForSelector('.home'); await shot(page, `${view}-03-home-mid`); await shot(page, `${view}-04-home-mid-full`, true);
      await page.locator('.stn').nth(5).locator('.disc').click(); await page.waitForTimeout(500); await shot(page, `${view}-05-station-sheet`);
      await page.keyboard.press('Escape'); await page.waitForTimeout(300);
      await page.goto(BASE + '#/sonidos'); await page.waitForSelector('.abc-grid'); await shot(page, `${view}-06-sounds`, true);
      await page.locator('.abc').nth(9).click(); await page.waitForTimeout(500); await shot(page, `${view}-07-sound-sheet`);
      await page.keyboard.press('Escape'); await page.waitForTimeout(300);
      await page.locator('.chip[data-f="abc"]').click(); await page.waitForTimeout(200); await shot(page, `${view}-07b-abc`);
      await page.goto(BASE + '#/pronunciador'); await page.waitForSelector('.pronounce');
      await page.fill('.conv-in textarea', 'I read it on Wednesday'); await page.waitForSelector('.pr-line', { timeout: 15000 }); await shot(page, `${view}-08-pron-en`, true);
      await page.fill('.conv-in textarea', 'buenos días, gracias'); await page.waitForTimeout(600); await shot(page, `${view}-09-pron-es`, true);
      await page.goto(BASE + '#/juegos'); await page.waitForSelector('.games'); await shot(page, `${view}-10-games`, true);
      await page.goto(BASE + '#/perfil'); await page.waitForSelector('.profile'); await shot(page, `${view}-11-profile`, true);
      await page.goto(BASE + '#/juego/lluvia'); await page.waitForTimeout(2500); await shot(page, `${view}-12-rain`);
      await page.goto(BASE + '#/juego/cabinas'); await page.waitForTimeout(500); await page.locator('.mem').nth(0).click(); await page.locator('.mem').nth(1).click(); await page.waitForTimeout(500); await shot(page, `${view}-13-memory`);
      await page.goto(BASE + '#/juego/expres'); await page.waitForTimeout(500); await shot(page, `${view}-14-express`);
      await page.goto(BASE + '#/juego/deletreo'); await page.waitForTimeout(700); await shot(page, `${view}-15-spell`);
      const w = await page.evaluate(() => document.documentElement.scrollWidth); console.log(`${view} screens ok; scrollWidth ${w}`);
      await ctx.close();
    } else if (sc.startsWith('lesson:')) {
      // la parada pedida sin hacer y todas las anteriores hechas; lo enseñado lo deduce el juego (no hay «seen»)
      const id = sc.split(':')[1];
      const state = { ...JSON.parse(JSON.stringify(MID)), st: upTo(id) };
      const { ctx, page } = await newPage(view, state);
      const r = await playLesson(page, view, '#/leccion/' + id, id);
      console.log(`${view} ${id}: ${r.seen.join(', ')}\n   → ${r.res}`);
      await ctx.close();
    } else if (sc.startsWith('home:')) {
      const id = sc.split(':')[1];
      const state = { ...JSON.parse(JSON.stringify(MID)), st: upTo(id), xp: 400 * ORDER.indexOf(id) };
      const { ctx, page } = await newPage(view, state);
      await page.goto(BASE + '#/viaje'); await page.waitForTimeout(900); await shot(page, `${view}-home-${id}`);
      await page.evaluate(() => document.querySelector('.stn.current')?.scrollIntoView({ block: 'center' })); await page.waitForTimeout(500);
      await shot(page, `${view}-map-${id}`);
      await page.locator('.stn.current .disc').click(); await page.waitForTimeout(500); await shot(page, `${view}-sheet-${id}`);
      const w = await page.evaluate(() => document.documentElement.scrollWidth); console.log(`${view} home:${id} scrollWidth ${w}`);
      await ctx.close();
    } else if (sc.startsWith('daily') || sc.startsWith('review:')) {
      const [kind, id] = sc.split(':');
      const state = id ? { ...JSON.parse(JSON.stringify(MID)), st: upTo(id) } : MID;
      const { ctx, page } = await newPage(view, state);
      const r = await playLesson(page, view, kind === 'review' ? '#/repaso' : '#/reto', kind + '-' + (id || 'mid'));
      console.log(`${view} ${sc}: ${r.seen.join(', ')}\n   → ${r.res}`);
      await ctx.close();
    } else if (sc.startsWith('central')) {
      const [, kind, id] = sc.split(':');
      const { ctx, page } = await newPage(view, MID);
      if (!kind) {
        await page.goto(BASE + '#/viaje'); await page.waitForSelector('.pro-card'); await page.locator('.pro-card').scrollIntoViewIfNeeded(); await shot(page, `${view}-central-00-entrada`);
        await page.goto(BASE + '#/central'); await page.waitForSelector('.central'); await shot(page, `${view}-central-01-lecciones`, true);
        await page.locator('.ct-tabs button[data-tab="guion"]').click(); await page.waitForSelector('.bk-row'); await shot(page, `${view}-central-02-guion`);
        await page.locator('.bk-row').nth(1).click(); await page.waitForTimeout(300); await shot(page, `${view}-central-03-frase`);
        await page.fill('.bk-search input', 'alarma'); await page.waitForTimeout(300); await shot(page, `${view}-central-04-buscar`);
        const hits = await page.locator('.bk-row').count();
        await page.locator('.ct-tabs button[data-tab="llamadas"]').click(); await page.waitForSelector('.ct-row'); await shot(page, `${view}-central-05-llamadas`, true);
        const w = await page.evaluate(() => document.documentElement.scrollWidth); console.log(`${view} central: «alarma» → ${hits} frases; scrollWidth ${w}`);
      } else {
        const r = await playLesson(page, view, `#/central/${kind}/${id}`, `central-${id}`);
        console.log(`${view} central ${kind} ${id}: ${r.seen.join(', ')}\n   → ${r.res}`);
        await page.locator('.home').click(); await page.waitForSelector('.central'); await shot(page, `${view}-central-${id}-vuelta`);
      }
      await ctx.close();
    } else if (sc === 'games') {
      // los juegos de oído y de frases: se juega un rato a cada uno, acertando y fallando
      const state = { ...JSON.parse(JSON.stringify(MID)), st: upTo('newcastle') };
      const { ctx, page } = await newPage(view, state);
      await page.goto(BASE + '#/juego/oido'); await page.waitForSelector('.ear-opt'); await page.waitForTimeout(500); await shot(page, `${view}-g-01-oido`);
      await page.locator('.ear-opt').nth(0).click(); await page.waitForTimeout(450); await shot(page, `${view}-g-02-oido-resp`);
      for (let i = 0; i < 14; i++) {
        if (await page.locator('.g-end').count()) break;
        await page.waitForFunction(() => document.querySelector('.g-end') || [...document.querySelectorAll('.ear-opt')].every((b) => !/right|wrong|reveal|now/.test(b.className)), null, { timeout: 15000 });
        if (await page.locator('.g-end').count()) break;
        await page.locator('.ear-opt').nth(i % 2).click(); await page.waitForTimeout(300);
      }
      await page.waitForSelector('.g-end', { timeout: 20000 }); await shot(page, `${view}-g-03-oido-fin`);
      await page.goto(BASE + '#/juego/vias'); await page.waitForTimeout(700); await shot(page, `${view}-g-04-vias`);
      for (let i = 0; i < 3; i++) { const b = page.locator('.opt:not([disabled])').first(); if (await b.count()) await b.click(); await page.waitForTimeout(i === 0 ? 500 : 2200); if (i === 0) await shot(page, `${view}-g-05-vias-resp`); }
      await page.goto(BASE + '#/juego/frases'); await page.waitForTimeout(700); await shot(page, `${view}-g-06-frases`);
      if (await page.locator('.sn-tiles .otile').count()) {
        const n = await page.locator('.sn-tiles .otile').count();
        for (let i = 0; i < Math.min(3, n); i++) await page.locator('.sn-tiles .otile').nth(i).click();
        await page.waitForTimeout(300); await shot(page, `${view}-g-07-frases-resp`);
        await page.locator('.sn-skip').click(); await page.waitForTimeout(600); await shot(page, `${view}-g-08-frases-sol`);
      }
      await page.goto(BASE + '#/juego/deletreo'); await page.waitForSelector('.sp-in'); await page.fill('.sp-in', 'zzz'); await page.keyboard.press('Enter'); await page.waitForTimeout(500); await shot(page, `${view}-g-09-deletreo-resp`);
      const w = await page.evaluate(() => document.documentElement.scrollWidth); console.log(`${view} games ok; scrollWidth ${w}`);
      await ctx.close();
    }
  }
}
await browser.close();
if (errors.length) { console.log('\nERRORES:\n' + [...new Set(errors)].join('\n')); process.exitCode = 1; } else console.log('\nSin errores en la página.');
