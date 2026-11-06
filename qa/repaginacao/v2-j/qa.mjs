import { createRequire } from 'node:module'; import fs from 'node:fs';
const { chromium } = createRequire('C:/Users/camil/Desktop/Camilo Base/EKKO/site-oficial/package.json')('playwright');
const B = 'http://localhost:5197'; const O = 'qa/repaginacao/v2-j/';
const res = { erros: {}, fps: {}, hscroll: {}, loader: {}, contraste: null };
const br = await chromium.launch({ channel: 'chrome', headless: true });
const fpsHome = (pg) => pg.evaluate(async () => {
  const lim = document.documentElement.scrollHeight - innerHeight; scrollTo(0, 0); await new Promise(r => setTimeout(r, 400));
  return await new Promise((ok) => { const t0 = performance.now(); let ult = t0; const d = []; const step = (t) => { d.push(t - ult); ult = t; const p = Math.min(1, (t - t0) / 8000); scrollTo(0, lim * p); if (p < 1) requestAnimationFrame(step); else { d.shift(); const med = d.reduce((x, y) => x + y, 0) / d.length; ok({ fps: +(1000 / med).toFixed(1), quadros: d.length }); } }; requestAnimationFrame(step); });
});
const ir = async (pg, sel, off = 0) => { await pg.evaluate(([s, o]) => { const e = document.querySelector(s); scrollTo(0, scrollY + e.getBoundingClientRect().top + o); }, [sel, off]); await pg.waitForTimeout(1300); };
const ouvir = (pg, arr) => { pg.on('console', (m) => m.type() === 'error' && arr.push('console: ' + m.text())); pg.on('pageerror', (e) => arr.push('pageerror: ' + e)); pg.on('response', (r) => r.status() >= 400 && arr.push(`HTTP ${r.status()} ${r.url()}`)); };
for (const [w, h, mob] of [[1440, 900, false], [390, 844, true]]) {
  const ctx = await br.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: mob, hasTouch: mob });
  const pg = await ctx.newPage(); const erros = []; res.erros[w] = erros; ouvir(pg, erros);
  const t0 = Date.now(); await pg.goto(B + '/', { waitUntil: 'commit' });
  await pg.waitForSelector('.loader__vid'); await pg.waitForTimeout(2000);
  await pg.screenshot({ path: `${O}loader-2s-${w}.png` });
  res.loader[w] = { t2: await pg.evaluate(() => document.querySelector('.loader video')?.currentTime) };
  try { await pg.waitForFunction(() => (document.querySelector('.loader video')?.currentTime || 0) >= 8.9 || !document.querySelector('.loader'), null, { timeout: 12000 }); } catch {}
  await pg.screenshot({ path: `${O}loader-9s-${w}.png` });
  await pg.waitForFunction(() => window.__loader?.done, null, { timeout: 20000 }); res.loader[w].saiuMs = Date.now() - t0;
  await pg.waitForTimeout(1500);
  res.hscroll[w] = await pg.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  await ir(pg, '#sessoes', 0); await pg.screenshot({ path: `${O}sessoes-${w}.png` });
  await ir(pg, '#portfolio', 0); await pg.screenshot({ path: `${O}portfolio-${w}.png` });
  await ir(pg, '#orcamento', 0); await pg.screenshot({ path: `${O}orcamento-${w}.png` });
  if (!mob) { await pg.hover('#orc-passo-2'); await pg.waitForTimeout(500); await pg.screenshot({ path: `${O}orcamento-hover-${w}.png` }); await pg.mouse.move(5, 5); }
  await ir(pg, '#shop', 0); await pg.screenshot({ path: `${O}shop-teaser-${w}.png` });
  if (!mob) res.contraste = await pg.evaluate(() => { const b = document.querySelector('.orc__cta'); return getComputedStyle(b).color; });
  res.fps[w] = []; for (const i of [1, 2]) res.fps[w].push(await fpsHome(pg));
  const p2 = await ctx.newPage(); const e2 = []; res.erros[w + '-shop'] = e2; ouvir(p2, e2);
  await p2.goto(B + '/shop/', { waitUntil: 'networkidle' }); await p2.waitForTimeout(1500);
  res.hscroll[w + '-shop'] = await p2.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  if (!mob) { await p2.hover('.pcard:nth-child(2)'); await p2.waitForTimeout(500); }
  await p2.screenshot({ path: `${O}shop-${w}.png` });
  await ctx.close();
}
const rc = await br.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' }); const rp = await rc.newPage(); const er = []; res.erros.reduzido = er; ouvir(rp, er);
const t1 = Date.now(); await rp.goto(B + '/', { waitUntil: 'commit' }); await rp.waitForTimeout(400); await rp.screenshot({ path: `${O}reduzido-loader.png` });
await rp.waitForFunction(() => window.__loader?.done, null, { timeout: 15000 }); res.loader.reduzidoMs = Date.now() - t1;
res.hscroll.reduzido = await rp.evaluate(() => document.documentElement.scrollWidth - innerWidth);
await rp.goto(B + '/shop/', { waitUntil: 'networkidle' }); await rp.waitForTimeout(800);
await br.close();
fs.writeFileSync(O + 'qa.json', JSON.stringify(res, null, 1)); console.log(JSON.stringify(res, null, 1));
