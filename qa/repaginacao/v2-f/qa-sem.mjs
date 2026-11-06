import { createRequire } from 'node:module'; const { chromium } = createRequire('C:/Users/camil/Desktop/Camilo Base/EKKO/site-oficial/package.json')('playwright');
const B = 'http://localhost:5197'; const OUT = 'qa/repaginacao/v2-f/';
const br = await chromium.launch({ executablePath: 'C:/Users/camil/AppData/Local/ms-playwright/chromium_headless_shell-1248/chrome-headless-shell-win64/chrome-headless-shell.exe', args: ['--enable-gpu-rasterization'] });
const res = {};
for (const [nome, w, h, mob] of [['1440', 1440, 900, false], ['390', 390, 844, true]]) {
  const ctx = await br.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: mob, hasTouch: mob });
  const pg = await ctx.newPage(); const erros = [];
  pg.on('console', (m) => m.type() === 'error' && erros.push(m.text())); pg.on('pageerror', (e) => erros.push(String(e)));
  await pg.goto(B + '/', { waitUntil: 'networkidle' }); await pg.waitForTimeout(2500); if (process.env.SEM) await pg.addStyleTag({ content: '.guia2{display:none!important}' });
  const fps = await pg.evaluate(async () => {
    const max = document.documentElement.scrollHeight - innerHeight; const t0 = performance.now(); let f = 0; const amostras = []; const dur = 9000;
    return await new Promise((ok) => { const step = (t) => { f++; const p = Math.min(1, (t - t0) / dur); window.scrollTo(0, p * max);
      if (f % 20 === 0) amostras.push({ ...window.__guia, z: getComputedStyle(document.querySelector('.guia2')).zIndex });
      if (p < 1) requestAnimationFrame(step); else ok({ fps: +(f / (dur / 1000)).toFixed(1), amostras }); }; requestAnimationFrame(step); });
  });
  res[nome] = { fps: fps.fps, trechos: [...new Set(fps.amostras.map((a) => a.trecho + '/' + a.z))], erros };
  for (const [id, al] of [['topo', 0], ['datas', .5], ['orc-passo-2', .5], ['quem-sou', .5], ['sessoes', .4], ['shop', .5]]) {
    await pg.evaluate(([id, al]) => { const e = document.getElementById(id); const r = e.getBoundingClientRect(); scrollTo(0, scrollY + r.top + r.height * al - innerHeight / 2); }, [id, al]);
    await pg.waitForTimeout(1500); await pg.screenshot({ path: `${OUT}home-${nome}-${id}.png` });
  }
  await pg.goto(B + '/shop/', { waitUntil: 'networkidle' }); await pg.waitForTimeout(1500);
  await pg.screenshot({ path: `${OUT}shop-${nome}.png`, fullPage: true });
  await pg.click('[data-f="roupas"]'); await pg.waitForTimeout(400);
  await pg.click('[data-open="ro01"]'); await pg.waitForTimeout(600);
  await pg.screenshot({ path: `${OUT}shop-${nome}-dialogo.png` });
  await pg.keyboard.press('Escape'); await pg.waitForTimeout(300);
  res[nome].focoVolta = await pg.evaluate(() => document.activeElement?.dataset.open);
  res[nome].errosShop = erros.length;
  await ctx.close();
}
const ctx = await br.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' }); const pg = await ctx.newPage();
await pg.goto(B + '/', { waitUntil: 'networkidle' }); await pg.waitForTimeout(1500);
await pg.evaluate(() => { const r = document.getElementById('orc-passo-3').getBoundingClientRect(); scrollTo(0, scrollY + r.top + r.height / 2 - innerHeight / 2); });
await pg.waitForTimeout(600); res.reduzido = await pg.evaluate(() => window.__guia); await pg.screenshot({ path: OUT + 'home-1440-reduzido.png' });
console.log(JSON.stringify(res, null, 1)); await br.close();
