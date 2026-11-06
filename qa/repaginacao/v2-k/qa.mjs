// QA fatia K (estrela-guia): node qa.mjs  (vite preview em 5197)
import { createRequire } from 'node:module';
import fs from 'node:fs';
const req = createRequire(import.meta.url);
const { chromium } = req(process.env.APPDATA + '/npm/node_modules/@playwright/cli/node_modules/playwright-core');
import { fileURLToPath } from 'node:url'; import path from 'node:path';
const OUT = path.dirname(fileURLToPath(import.meta.url));
const browser = await chromium.launch({ channel: 'chrome' });
const res = {};
for (const [w, h] of [[1440, 900], [390, 844]]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h } });
  const p = await ctx.newPage(); const erros = [];
  p.on('console', (m) => { if (m.type() === 'error') erros.push(m.text()); });
  p.on('pageerror', (e) => erros.push(e.message));
  await p.goto('http://localhost:5197/', { waitUntil: 'networkidle' });
  await p.waitForTimeout(3500);
  const H = await p.evaluate(() => document.documentElement.scrollHeight - innerHeight);
  const am = []; let fotoA = false; let fotoO = false;
  for (let y = 0; y <= H; y += 100) {
    await p.evaluate((y) => { window.__lenis?.scrollTo?.(y, { immediate: true }); window.scrollTo(0, y); }, y);
    await p.waitForTimeout(600);
    const s = await p.evaluate(() => {
      const g = document.querySelector('.guia2'); const cs = getComputedStyle(g); const m = new DOMMatrix(cs.transform);
      const rz = Math.round(Math.atan2(m.b, m.a) * 180 / Math.PI * 100) / 100;
      const gi = new DOMMatrix(getComputedStyle(g.firstElementChild).transform); const rz2 = Math.round(Math.atan2(gi.b, gi.a) * 18000 / Math.PI) / 100;
      return { ...window.__guia, sy: scrollY, rz, rz2 };
    });
    am.push(s);
    if (!fotoA && s.item === 'agenda-2' && am.length > 2 && Math.abs(am.at(-2).y - s.y) < 2 && am.at(-2).item === s.item) { fotoA = true; await p.screenshot({ path: `${OUT}/agenda-parada-${w}.png` }); }
    if (!fotoO && s.item === 'orcamento-2' && am.length > 2 && Math.abs(am.at(-2).y - s.y) < 2 && am.at(-2).item === s.item) { fotoO = true; await p.screenshot({ path: `${OUT}/orcamento-parada-${w}.png` }); }
  }
  res['rota' + w] = await p.evaluate(() => window.__guiaRota);
  const parou = {}; let salto = 0; let rot = 0;
  for (let i = 1; i < am.length; i++) {
    salto = Math.max(salto, Math.hypot(am[i].x - am[i - 1].x, am[i].y - am[i - 1].y));
    if (i >= 2) { const a = am[i - 2], b = am[i - 1], c = am[i];
      if (Math.hypot(b.x - a.x, b.y - a.y) < 2 && Math.hypot(c.x - b.x, c.y - b.y) < 2) { for (const s of [a, b, c]) if (s.item) parou[s.item] = (parou[s.item] || 0) + 1; } }
  }
  am.forEach((a) => { rot = Math.max(rot, Math.abs(a.rz), Math.abs(a.rz2)); });
  const itens = await p.evaluate(() => ({ agenda: document.querySelectorAll('#datas .dl > .row').length, orc: document.querySelectorAll('#orcamento .orc__passo').length, ses: document.querySelectorAll('#sessoes .ses__card').length }));
  const faltam = [];
  for (const [k, n] of [['agenda', itens.agenda], ['orcamento', itens.orc], ['sessoes', itens.ses]]) for (let i = 1; i <= n; i++) if (!parou[`${k}-${i}`]) faltam.push(`${k}-${i}`);
  res[w] = { erros, itens, parou, faltam, saltoMax: Math.round(salto), rotMax: rot, maioresSaltos: am.map((a, i) => i ? [a.sy, Math.round(Math.hypot(a.x - am[i - 1].x, a.y - am[i - 1].y)), a.trecho] : null).filter((x) => x && x[1] > 120) };
  await ctx.close();
}
await browser.close();
fs.writeFileSync(`${OUT}/qa.json`, JSON.stringify(res, null, 1));
console.log(JSON.stringify(res, null, 1));
