import { createRequire } from 'node:module'; import fs from 'node:fs';
const { chromium } = createRequire('C:/Users/camil/Desktop/Camilo Base/EKKO/site-oficial/package.json')('playwright');
const B = 'http://localhost:5197'; const O = 'qa/repaginacao/integrado-v2/';
const SEC = ['topo','datas','orcamento','quem-sou','sessoes','portfolio','shop'];
const NOME = { topo:'hero', datas:'agenda', orcamento:'orcamento','quem-sou':'quem-sou', sessoes:'sessoes', portfolio:'portfolio', shop:'shop-teaser' };
const res = { erros: {}, estrutura: {}, scrollH: {}, fps: {} };
const br = await chromium.launch({ channel: 'chrome', headless: true });
const fpsSec = (pg, id) => pg.evaluate(async (id) => {
  const el = document.getElementById(id); const r = el.getBoundingClientRect();
  const ini = scrollY + r.top; const fim = Math.min(ini + r.height - innerHeight, document.documentElement.scrollHeight - innerHeight); const a = Math.max(0, ini - innerHeight * 0.5 ), b = Math.max(a + 1, fim + innerHeight * 0.5);
  const lim = document.documentElement.scrollHeight - innerHeight; scrollTo(0, a); await new Promise(r => setTimeout(r, 400));
  return await new Promise((ok) => { const t0 = performance.now(); let ult = t0; const d = []; const step = (t) => { d.push(t - ult); ult = t; const p = Math.min(1, (t - t0) / 2000); scrollTo(0, Math.min(lim, a + (b - a) * p)); if (p < 1) requestAnimationFrame(step); else { d.shift(); const med = d.reduce((x, y) => x + y, 0) / d.length; ok({ fps: +(1000 / med).toFixed(1), pior: +(1000 / Math.max(...d)).toFixed(1), quadros: d.length }); } }; requestAnimationFrame(step); });
}, id);
for (const lang of ['pt', 'en']) for (const [w, h, mob] of [[1440, 900, false], [390, 844, true]]) {
  const k = `${lang}-${w}`;
  const ctx = await br.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: mob, hasTouch: mob });
  const pg = await ctx.newPage(); const erros = [];
  pg.on('console', (m) => m.type() === 'error' && erros.push('console: ' + m.text()));
  pg.on('pageerror', (e) => erros.push('pageerror: ' + e));
  pg.on('response', (r) => r.status() >= 400 && erros.push(`HTTP ${r.status()} ${r.url()}`));
  pg.on('requestfailed', (r) => erros.push('requestfailed ' + r.url()));
  const q = lang === 'en' ? '?lang=en' : '';
  await pg.goto(B + '/' + q, { waitUntil: 'networkidle' }); await pg.waitForTimeout(3500);
  res.estrutura[k] = await pg.evaluate(() => ({
    loader: !!document.querySelector('.loader') && getComputedStyle(document.querySelector('.loader')).display !== 'none' && +getComputedStyle(document.querySelector('.loader')).opacity > 0,
    nav: !!document.querySelector('header.nav') && document.querySelector('header.nav').getBoundingClientRect().height > 0,
    secoes: [...document.querySelector('main').children].map(e => `${e.id}:${Math.round(e.getBoundingClientRect().height)}`),
    rodape: Math.round(document.querySelector('footer').getBoundingClientRect().height), temetNosce: !!document.getElementById('temet-nosce'),
    sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth, bsw: document.body.scrollWidth }));
  await pg.screenshot({ path: `${O}home-${w}-${lang}-full.png`, fullPage: true });
  if (w === 1440 && lang === 'pt') {
    for (const [id, nm] of [...SEC.map(s => [s, NOME[s]]), ['rodape', 'rodape']]) {
      await pg.evaluate((id) => { const e = id === 'rodape' ? document.querySelector('footer') : document.getElementById(id); const r = e.getBoundingClientRect(); scrollTo(0, scrollY + r.top + (id === 'rodape' ? r.height - innerHeight : 0)); }, id);
      await pg.waitForTimeout(1200); await pg.screenshot({ path: `${O}sec-${nm}.png` });
    }
  }
  // fps por seção (2 rodadas, melhor)
  if (lang === 'pt') {
    await pg.evaluate(() => scrollTo(0, 0)); await pg.waitForTimeout(500);
    const f = {};
    for (const rodada of [1, 2]) for (const id of SEC) { const r = await fpsSec(pg, id); if (!f[id] || r.fps > f[id].fps) f[id] = r; }
    res.fps[k] = { base: f };
    if (w === 1440) {
      for (const [nm, css] of [['semGuia', '.guia2{display:none!important}'], ['semAnel', '.anel{display:none!important}'], ['semAmbos', '.guia2,.anel{display:none!important}']]) {
        await pg.addStyleTag({ content: css }); await pg.waitForTimeout(300);
        const g = {}; for (const rodada of [1, 2]) for (const id of SEC) { const r = await fpsSec(pg, id); if (!g[id] || r.fps > g[id].fps) g[id] = r; }
        res.fps[k][nm] = g; await pg.evaluate(() => { document.querySelectorAll('style').forEach(s => /display:none!important/.test(s.textContent) && s.textContent.startsWith('.') && /guia2|anel/.test(s.textContent) && s.remove()); });
      }
    }
  }
  // shop full
  await pg.goto(B + '/shop/' + q, { waitUntil: 'networkidle' }); await pg.waitForTimeout(2000);
  await pg.screenshot({ path: `${O}shop-${w}-${lang}-full.png`, fullPage: true });
  res.scrollH[k] = { shop: await pg.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]) };
  res.erros[k] = erros; await ctx.close();
}
fs.writeFileSync(O + 'qa1.json', JSON.stringify(res, null, 1)); console.log(JSON.stringify(res, null, 1)); await br.close();
