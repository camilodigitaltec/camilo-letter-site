import { createRequire } from 'node:module'; import fs from 'node:fs';
const { chromium } = createRequire('C:/Users/camil/Desktop/Camilo Base/EKKO/site-oficial/package.json')('playwright');
const B = 'http://localhost:5197'; const O = 'qa/repaginacao/integrado-v3/';
const SEC = ['topo','datas','orcamento','quem-sou','sessoes','portfolio','shop'];
const NOME = { topo:'hero', datas:'agenda', orcamento:'orcamento','quem-sou':'quem-sou', sessoes:'sessoes', portfolio:'portfolio', shop:'shop-teaser' };
const res = { erros: {}, estrutura: {}, loader: {}, fps: {} };
const br = await chromium.launch({ channel: 'chrome', headless: true });
const fpsRange = (pg, a, b, ms) => pg.evaluate(async ([a, b, ms]) => {
  const lim = document.documentElement.scrollHeight - innerHeight; a = Math.min(a, lim); b = Math.min(b, lim); scrollTo(0, a); await new Promise(r => setTimeout(r, 400));
  return await new Promise((ok) => { const t0 = performance.now(); let ult = t0; const d = []; const step = (t) => { d.push(t - ult); ult = t; const p = Math.min(1, (t - t0) / ms); scrollTo(0, a + (b - a) * p); if (p < 1) requestAnimationFrame(step); else { d.shift(); const med = d.reduce((x, y) => x + y, 0) / d.length; ok(+(1000 / med).toFixed(1)); } }; requestAnimationFrame(step); });
}, [a, b, ms]);
const secRange = (pg, id) => pg.evaluate((id) => { const el = document.getElementById(id); const r = el.getBoundingClientRect(); const ini = scrollY + r.top; return [Math.max(0, ini - innerHeight * 0.5), Math.max(1, ini + r.height - innerHeight * 0.5)]; }, id);
const rodadas = async (pg, fn) => Math.max(await fn(), await fn());
// erros + estrutura + prints
for (const url of ['/', '/shop/']) for (const lang of ['pt', 'en']) for (const [w, h, mob] of [[1440, 900, false], [390, 844, true]]) {
  const k = `${url}${lang}-${w}`;
  const ctx = await br.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: mob, hasTouch: mob });
  const pg = await ctx.newPage(); const erros = [];
  pg.on('console', (m) => m.type() === 'error' && erros.push('console: ' + m.text()));
  pg.on('pageerror', (e) => erros.push('pageerror: ' + e));
  pg.on('response', (r) => r.status() >= 400 && erros.push(`HTTP ${r.status()} ${r.url()}`));
  pg.on('requestfailed', (r) => erros.push('requestfailed ' + r.url()));
  await pg.goto(B + url + (lang === 'en' ? '?lang=en' : ''), { waitUntil: 'networkidle' }); await pg.waitForTimeout(4500);
  res.estrutura[k] = await pg.evaluate(() => ({ secoes: [...document.querySelector('main').children].map(e => `${e.id || e.tagName}:${Math.round(e.getBoundingClientRect().height)}`), temetNosce: !!document.getElementById('temet-nosce'), sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth, bsw: document.body.scrollWidth, loaderDone: window.__loader?.done }));
  // varre a página inteira p/ disparar lazy/requests
  const max = await pg.evaluate(() => document.documentElement.scrollHeight - innerHeight);
  for (let y = 0; y <= max; y += 500) { await pg.evaluate((y) => scrollTo(0, y), y); await pg.waitForTimeout(120); }
  await pg.evaluate(() => scrollTo(0, 0)); await pg.waitForTimeout(600);
  await pg.screenshot({ path: `${O}${url === '/' ? 'home' : 'shop'}-${w}-${lang}-full.png`, fullPage: true });
  res.erros[k] = erros;
  if (url === '/' && w === 1440 && lang === 'pt') {
    for (const [id, nm] of [...SEC.map(s => [s, NOME[s]]), ['rodape', 'rodape']]) {
      await pg.evaluate((id) => { const e = id === 'rodape' ? document.querySelector('footer') : document.getElementById(id); const r = e.getBoundingClientRect(); scrollTo(0, scrollY + r.top - (id === 'topo' ? 0 : 0)); }, id); await pg.waitForTimeout(1600);
      await pg.screenshot({ path: `${O}sec-${nm}.png` });
      if (id === 'orcamento') { await pg.evaluate(() => { const r = document.getElementById('orcamento').getBoundingClientRect(); scrollTo(0, scrollY + r.top + 100); }); await pg.waitForTimeout(1200);
        const alvo = await pg.$('#orcamento a, #orcamento button'); if (alvo) { await alvo.hover().catch(()=>{}); await pg.waitForTimeout(600); } await pg.screenshot({ path: `${O}sec-orcamento-hover.png` }); }
    }
  }
  await ctx.close();
}
// loader
res.loader.tempos = [];
for (let i = 0; i < 3; i++) {
  const ctx = await br.newContext({ viewport: { width: 1440, height: 900 } }); const pg = await ctx.newPage();
  const t0 = Date.now(); await pg.goto(B + '/', { waitUntil: 'commit' });
  if (i === 0) { await pg.waitForTimeout(500); await pg.screenshot({ path: O + 'loader-0.5s.png' }); await pg.waitForTimeout(1300 - (Date.now() - t0 - 500) > 0 ? 1300 : 0); await pg.screenshot({ path: O + 'loader-1.8s.png' }); }
  await pg.waitForFunction(() => window.__loader && window.__loader.done === true, null, { timeout: 15000 }).catch(() => {});
  res.loader.tempos.push({ ms: Date.now() - t0, done: await pg.evaluate(() => window.__loader?.done), noDom: await pg.evaluate(() => !!document.querySelector('.loader')) });
  await ctx.close();
}
// fps
{
  const ctx = await br.newContext({ viewport: { width: 1440, height: 900 } }); const pg = await ctx.newPage();
  await pg.goto(B + '/', { waitUntil: 'networkidle' }); await pg.waitForTimeout(4500);
  const medir = async () => { const o = {}; for (const id of SEC) { const [a, b] = await secRange(pg, id); o[id] = await rodadas(pg, () => fpsRange(pg, a, b, 2000)); }
    const tot = await pg.evaluate(() => document.documentElement.scrollHeight - innerHeight); o.paginaInteira = await rodadas(pg, () => fpsRange(pg, 0, tot, 8000)); return o; };
  res.fps.normal = await medir();
  await pg.addStyleTag({ content: '.guia2,.espiral-fixa{display:none!important}' });
  res.fps.semGuiaEspiral = await medir();
  await ctx.close();
}
fs.writeFileSync(O + 'a.json', JSON.stringify(res, null, 1)); console.log('ok a'); await br.close();
