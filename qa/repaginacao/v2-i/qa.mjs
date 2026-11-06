import { createRequire } from 'node:module'; import fs from 'node:fs';
const { chromium } = createRequire('C:/Users/camil/Desktop/Camilo Base/EKKO/site-oficial/package.json')('playwright');
const B = 'http://localhost:5197'; const O = 'qa/repaginacao/v2-i/';
const res = { erros: {}, hscroll: {}, cta: {}, fps: {} };
const br = await chromium.launch({ channel: 'chrome', headless: true });
const fpsHome = (pg) => pg.evaluate(async () => {
  const lim = document.documentElement.scrollHeight - innerHeight; scrollTo(0, 0); await new Promise(r => setTimeout(r, 400));
  return await new Promise((ok) => { const t0 = performance.now(); let ult = t0; const d = []; const step = (t) => { d.push(t - ult); ult = t; const p = Math.min(1, (t - t0) / 8000); scrollTo(0, lim * p); if (p < 1) requestAnimationFrame(step); else { d.shift(); const med = d.reduce((x, y) => x + y, 0) / d.length; ok({ fps: +(1000 / med).toFixed(1), quadros: d.length }); } }; requestAnimationFrame(step); });
});
const ir = async (pg, sel, off = 0) => { await pg.evaluate(([s, o]) => { const e = document.querySelector(s); scrollTo(0, scrollY + e.getBoundingClientRect().top + o); }, [sel, off]); await pg.waitForTimeout(1300); };
const casos = [['1440', 1440, 900, false, {}], ['1366', 1366, 768, false, {}], ['390', 390, 844, true, {}], ['reduzido', 1440, 900, false, { reducedMotion: 'reduce' }], ['en', 1440, 900, false, {}]];
for (const [k, w, h, mob, extra] of casos) {
  const ctx = await br.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: mob, hasTouch: mob, ...extra });
  const pg = await ctx.newPage(); const erros = []; res.erros[k] = erros;
  pg.on('console', (m) => m.type() === 'error' && erros.push('console: ' + m.text()));
  pg.on('pageerror', (e) => erros.push('pageerror: ' + e));
  pg.on('response', (r) => r.status() >= 400 && erros.push(`HTTP ${r.status()} ${r.url()}`));
  await pg.goto(B + '/', { waitUntil: 'networkidle' }); await pg.waitForTimeout(4500);
  if (k === 'en') { await pg.locator('button:has-text("EN")').first().click(); await pg.waitForTimeout(800); }
  res.hscroll[k] = await pg.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  res.cta[k] = await pg.evaluate(() => { const r = document.querySelector('.hero__cta').getBoundingClientRect(); const a = document.querySelector('.hero__anel').getBoundingClientRect(); return { ctaBottom: Math.round(r.bottom), vh: innerHeight, anel: [Math.round(a.width), Math.round(a.top), Math.round(a.bottom)] }; });
  await pg.screenshot({ path: `${O}hero-${k}.png` });
  if (k === '1440' || k === '390') {
    await ir(pg, '#datas', 0); await pg.screenshot({ path: `${O}agenda-${k}.png` });
    await ir(pg, '#datas .datas__in', -40); await pg.screenshot({ path: `${O}agenda-tabela-${k}.png` });
    await ir(pg, '#quem-sou', 0); await pg.screenshot({ path: `${O}quem-sou-${k}.png` });
    await ir(pg, '#quem-sou .qs__txt', -100); await pg.screenshot({ path: `${O}quem-sou-texto-${k}.png` });
    res.fps[k] = await fpsHome(pg);
  }
  await ctx.close();
}
await br.close();
fs.writeFileSync(O + 'qa.json', JSON.stringify(res, null, 1)); console.log(JSON.stringify(res, null, 1));
