// QA 04/11 (ajustes por voz do Camilo): foto do Quem sou, anel novo, Agenda com pin, Orçamento em pilha, metal líquido só
// no rodapé, escultura no Portfólio, espinhos 2K. Roda contra o dev server em 5191 (vite dev já aberto).
//   node "qa/2026-11-04/qa.mjs"   (de dentro de site/)
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const req = createRequire(import.meta.url);
const { chromium } = req(process.env.APPDATA + '/npm/node_modules/@playwright/cli/node_modules/playwright-core');
const OUT = path.dirname(fileURLToPath(import.meta.url));
fs.mkdirSync(OUT + '/shots', { recursive: true });
const BASE = 'http://localhost:5191';
const R = { telas: {}, erros: [] };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const SECOES = ['#datas', '#orcamento', '#quem-sou', '#sessoes', '#portfolio', '#shop'];

async function tela(browser, nome, vw, vh) {
  const ctx = await browser.newContext({ viewport: { width: vw, height: vh }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  const tag = nome;
  page.on('console', (m) => { if (m.type() === 'error') R.erros.push(`${tag} console: ${m.text()}`); });
  page.on('pageerror', (e) => R.erros.push(`${tag} pageerror: ${e.message}`));
  page.on('requestfailed', (r) => R.erros.push(`${tag} requestfailed: ${r.url()} ${r.failure()?.errorText}`));
  page.on('response', (r) => { if (r.status() >= 400) R.erros.push(`${tag} HTTP ${r.status()}: ${r.url()}`); });
  await page.goto(BASE + '/?qa=1', { waitUntil: 'networkidle' });
  await sleep(2500);
  const T = { vw, vh };
  // rola a página inteira devagar (dispara pins/scrubs) e mede rolagem horizontal
  const total = await page.evaluate(() => document.documentElement.scrollHeight);
  let maxX = 0;
  for (let y = 0; y < total; y += Math.round(vh * 0.6)) {
    await page.evaluate((yy) => window.scrollTo(0, yy), y);
    await sleep(120);
    const sw = await page.evaluate(() => document.documentElement.scrollWidth);
    if (sw > maxX) maxX = sw;
  }
  T.scrollWidthMax = maxX; T.semRolagemHorizontal = maxX <= vw;
  T.alturaPagina = total;
  // Agenda: pin só no desktop
  T.agendaPin = await page.evaluate(() => document.querySelector('.datas')?.classList.contains('is-pin'));
  T.agendaCanvas = await page.evaluate(() => !!document.querySelector('.datas canvas'));
  // vídeos: fontes
  T.videos = await page.evaluate(() => [...document.querySelectorAll('video')].map((v) => ({ cls: v.className, src: (v.currentSrc || v.querySelector('source')?.src || '').split('/').pop(), ready: v.readyState, w: v.videoWidth, h: v.videoHeight })));
  // metal líquido: só no rodapé
  T.metalLiquido = await page.evaluate(() => [...document.querySelectorAll('video source, img')].filter((n) => (n.src || '').includes('metal-liquido')).map((n) => n.closest('section, footer')?.className || n.closest('section, footer')?.tagName));
  // Quem sou: foto e espinho
  T.quemSou = await page.evaluate(() => ({ foto: document.querySelector('.qs__img')?.currentSrc?.split('/').pop(), espinho: document.querySelector('.qs__espinho')?.currentSrc?.split('/').pop(), espinhoW: document.querySelector('.qs__espinho')?.naturalWidth }));
  // Orçamento: pilha
  T.orcamento = await page.evaluate(() => ({ cards: document.querySelectorAll('.orc__passo[data-pilha]').length, sticky: getComputedStyle(document.querySelector('.orc__passo')).position, textos: [...document.querySelectorAll('.orc__ptxt')].map((p) => p.textContent.trim().slice(0, 60)) }));
  // prints por seção
  for (const s of SECOES) {
    await page.evaluate((sel) => { const el = document.querySelector(sel); if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 72); }, s);
    await sleep(900);
    await page.screenshot({ path: `${OUT}/shots/${nome}-${s.slice(1)}.png` });
  }
  // Agenda no meio do pin (desktop) e Orçamento com card 2 por cima
  if (vw >= 1024) {
    await page.evaluate(() => { const el = document.querySelector('.datas [data-pin]'); window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 88 + 700); });
    await sleep(900); await page.screenshot({ path: `${OUT}/shots/${nome}-datas-pin-meio.png` });
    T.agendaRoloY = await page.evaluate(() => getComputedStyle(document.querySelector('[data-rolo]')).transform);
    await page.evaluate(() => { const el = document.querySelector('#orc-passo-2'); window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 160); });
    await sleep(900); await page.screenshot({ path: `${OUT}/shots/${nome}-orcamento-pilha.png` });
    await page.evaluate(() => { const el = document.querySelector('.pf'); window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY + 1400); });
    await sleep(900); await page.screenshot({ path: `${OUT}/shots/${nome}-portfolio-meio.png` });
    T.escultura = await page.evaluate(() => { const v = document.querySelector('.pf__esc'); const r = v.getBoundingClientRect(); return { top: Math.round(r.top), h: Math.round(r.height), paused: v.paused, t: +v.currentTime.toFixed(1) }; });
  }
  // fps simples: 3 s rolando a Agenda+Orçamento
  await page.evaluate(() => window.scrollTo(0, document.querySelector('#datas').getBoundingClientRect().top + window.scrollY));
  T.fps = await page.evaluate(() => new Promise((res) => { let n = 0; const t0 = performance.now(); let y = window.scrollY; const step = () => { n++; y += 6; window.scrollTo(0, y); if (performance.now() - t0 < 3000) requestAnimationFrame(step); else res(Math.round(n / 3)); }; requestAnimationFrame(step); }));
  R.telas[nome] = T;
  await ctx.close();
}

const browser = await chromium.launch({ channel: 'chrome', headless: true });
try {
  await tela(browser, '1440', 1440, 900);
  await tela(browser, '390', 390, 844);
} finally { await browser.close(); }
fs.writeFileSync(OUT + '/resultado.json', JSON.stringify(R, null, 2));
console.log(JSON.stringify(R, null, 2));
