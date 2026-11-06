import pkg from 'file:///C:/Users/camil/AppData/Roaming/npm/node_modules/@playwright/cli/node_modules/playwright-core/index.js';
const { chromium } = pkg;
import path from 'node:path'; import { fileURLToPath } from 'node:url';
const OUT = path.dirname(fileURLToPath(import.meta.url));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const b = await chromium.launch({ channel: 'chrome' });
const res = {};
for (const [n, w, h] of [['d', 1440, 900], ['m', 390, 844]]) {
  const ctx = await b.newContext({ viewport: { width: w, height: h } }); const p = await ctx.newPage();
  const err = []; p.on('console', (m) => m.type() === 'error' && err.push(m.text())); p.on('pageerror', (e) => err.push(e.message));
  await p.goto('http://localhost:5191/?qa=1', { waitUntil: 'networkidle' }); await sleep(2000);
  const tot = await p.evaluate(() => document.documentElement.scrollHeight); let mx = 0;
  for (let y = 0; y < tot; y += h * .6) { await p.evaluate((v) => scrollTo(0, v), y); await sleep(80); mx = Math.max(mx, await p.evaluate(() => document.documentElement.scrollWidth)); }
  const top = async (sel, d = 0) => { await p.evaluate(([s, d]) => { const e = document.querySelector(s + '.pin-spacer') ? document.querySelector(s).closest('.pin-spacer') : (document.querySelector(s).closest('.pin-spacer') || document.querySelector(s)); scrollTo(0, e.getBoundingClientRect().top + scrollY - (innerWidth >= 1024 ? 88 : 60) + d); }, [sel, d]); await sleep(1200); };
  await top('#sessoes [data-pin]'); await p.screenshot({ path: `${OUT}/${n}-sessoes-inicio.png` });
  await top('#sessoes [data-pin]', 350); await p.screenshot({ path: `${OUT}/${n}-sessoes-meio.png` });
  await top('#sessoes [data-pin]', 700); await p.screenshot({ path: `${OUT}/${n}-sessoes-fim.png` });
  await top('.pf__filtros', -40); await p.screenshot({ path: `${OUT}/${n}-portfolio-filtros.png` });
  await top('.pf__grid', -20); await p.screenshot({ path: `${OUT}/${n}-portfolio-grade.png` });
  await p.evaluate(() => scrollTo(0, document.documentElement.scrollHeight)); await sleep(1500);
  await p.screenshot({ path: `${OUT}/${n}-rodape.png` });
  res[n] = { erros: err, scrollWidthMax: mx, vw: w, pin: await p.evaluate(() => document.querySelector('.ses').classList.contains('is-pin')),
    esc: await p.evaluate(() => { const v = document.querySelector('.rodape__esc'); return { ready: v.readyState, paused: v.paused }; }) };
  await ctx.close();
}
console.log(JSON.stringify(res, null, 1)); await b.close();
