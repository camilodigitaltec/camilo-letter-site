import { createRequire } from 'node:module'; import fs from 'node:fs';
const { chromium } = createRequire('C:/Users/camil/Desktop/Camilo Base/EKKO/site-oficial/package.json')('playwright');
const B = 'http://localhost:5197'; const O = 'qa/repaginacao/integrado-v3/';
const res = {};
const br = await chromium.launch({ channel: 'chrome', headless: true });
const ctx = await br.newContext({ viewport: { width: 1440, height: 900 } }); const pg = await ctx.newPage();
await pg.goto(B + '/', { waitUntil: 'networkidle' }); await pg.waitForTimeout(4500);
const rotZ = () => pg.evaluate(() => { const out = []; for (const el of [document.querySelector('.guia2'), document.querySelector('.guia2__giro'), document.querySelector('.guia2__giro > *')]) { const t = getComputedStyle(el).transform; if (t === 'none') { out.push(0); continue; } const m = new DOMMatrix(t); out.push(+(Math.atan2(m.b, m.a) * 180 / Math.PI).toFixed(3)); } return out; });
// 1: rotZ em 10 amostras ao longo do scroll
const max = await pg.evaluate(() => document.documentElement.scrollHeight - innerHeight);
res.rotZ = [];
for (let i = 0; i < 10; i++) { await pg.evaluate((y) => scrollTo(0, y), Math.round(max * i / 9)); await pg.waitForTimeout(500); res.rotZ.push(await rotZ()); }
// 2: salto máximo
let ult = null, maior = 0, onde = null;
for (let y = 0; y <= max; y += 80) { await pg.evaluate((y) => scrollTo(0, y), y); await pg.waitForTimeout(120); const g = await pg.evaluate(() => ({ x: window.__guia.x, y: window.__guia.y, trecho: window.__guia.trecho })); if (ult) { const d = Math.hypot(g.x - ult.x, g.y - ult.y); if (d > maior) { maior = d; onde = { y, d: Math.round(d), de: ult.trecho, para: g.trecho }; } } ult = g; }
res.salto = { maior: Math.round(maior), onde };
// 3: paradas
const GR = { agenda: ['#datas .dl > .row', 'is-guia'], orcamento: ['#orcamento .orc__passo', 'is-ativo'], sessoes: ['#sessoes .ses__card', 'is-guia'] };
res.paradas = {};
for (const [nm, [sel, cls]] of Object.entries(GR)) {
  const n = await pg.evaluate((s) => document.querySelectorAll(s).length, sel); res.paradas[nm] = [];
  for (let i = 0; i < n; i++) {
    await pg.evaluate(([s, i]) => { const r = document.querySelectorAll(s)[i].getBoundingClientRect(); scrollTo(0, scrollY + r.top + r.height / 2 - innerHeight / 2); }, [sel, i]); await pg.waitForTimeout(1800);
    const am = []; for (let k = 0; k < 3; k++) { am.push(await pg.evaluate(() => [window.__guia.x, window.__guia.y])); await pg.waitForTimeout(150); }
    const v = Math.max(Math.max(...am.map(a => a[0])) - Math.min(...am.map(a => a[0])), Math.max(...am.map(a => a[1])) - Math.min(...am.map(a => a[1])));
    const info = await pg.evaluate(([s, i, cls]) => { const it = document.querySelectorAll(s)[i]; const ativos = [...document.querySelectorAll(s)].map((e, j) => e.classList.contains(cls) ? j : -1).filter(j => j >= 0); return { classeNoItem: it.classList.contains(cls), ativos, trecho: window.__guia.trecho }; }, [sel, i, cls]);
    res.paradas[nm].push({ i, variacaoPx: +v.toFixed(2), ...info });
  }
}
// 4: espiral gira
await pg.evaluate(() => scrollTo(0, 0)); await pg.waitForTimeout(800);
const espInfo = () => pg.evaluate(() => [...document.querySelectorAll('.espiral-fixa')].map(e => { const img = e.querySelector('img'); const r = img.getBoundingClientRect(); const op = (() => { let o = 1; for (let x = img; x; x = x.parentElement) o *= +getComputedStyle(x).opacity; return o; })(); const sec = e.parentElement; return { sec: sec.id, on: e.classList.contains('is-on'), vis: getComputedStyle(e).visibility, op: +op.toFixed(2), dentro: r.right > 0 && r.left < innerWidth && r.bottom > 0 && r.top < innerHeight, rot: getComputedStyle(img).transform, rectL: Math.round(r.left), w: Math.round(r.width) }; }));
res.espiralGira = [];
for (const y of [200, 700, 1300]) { await pg.evaluate((y) => scrollTo(0, y), y); await pg.waitForTimeout(700); const l = (await espInfo()).filter(e => e.on); res.espiralGira.push({ y, rots: l.map(e => e.sec + ':' + e.rot) }); }
res.espiralVis = {};
for (const id of ['topo', 'datas', 'quem-sou', 'sessoes']) {
  await pg.evaluate((id) => { const r = document.getElementById(id).getBoundingClientRect(); scrollTo(0, scrollY + r.top + Math.min(r.height / 2, 300) - 100); }, id); await pg.waitForTimeout(900);
  const l = (await espInfo()).filter(e => e.sec === id); res.espiralVis[id] = l[0] ? { ...l[0], ok: l[0].on && l[0].op > 0 && l[0].dentro } : 'sem espiral';
  if (l[0]) { if (id === 'topo') await pg.screenshot({ path: O + 'espiral-hero.png' }); }
}
await ctx.close();
// 5: cobertura
const cob = () => {
  const st = document.createElement('style'); st.textContent = '.guia2,.guia2 *,.espiral-fixa,.espiral-fixa *{pointer-events:auto!important}'; document.head.appendChild(st);
  const out = { textos: 0, cobertos: [], outros: [] };
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const vistos = new Set();
  while (w.nextNode()) {
    const n = w.currentNode; if (!n.textContent.trim()) continue; const e = n.parentElement; if (vistos.has(e)) continue;
    if (e.closest('script,style,noscript,[hidden],dialog:not([open]),.guia2,.espiral-fixa')) continue;
    const cs = getComputedStyle(e); if (cs.visibility === 'hidden' || cs.display === 'none') continue;
    const rg = document.createRange(); rg.selectNodeContents(n); const rs = [...rg.getClientRects()].filter(r => r.width > 1 && r.height > 1); if (!rs.length) continue; const r = rs[0];
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2; if (cx < 0 || cx > innerWidth || cy < 0 || cy > innerHeight) continue;
    let op = 1; for (let x = e; x; x = x.parentElement) op *= +getComputedStyle(x).opacity; if (op < .1) continue;
    vistos.add(e); out.textos++;
    const t = document.elementFromPoint(cx, cy); if (!t || e.contains(t) || t.contains(e)) continue;
    const d = { txt: n.textContent.trim().slice(0, 28), el: e.tagName.toLowerCase() + '.' + String(e.className).slice(0, 30), topo: t.tagName.toLowerCase() + '.' + String(t.className).slice(0, 40), y: Math.round(scrollY) };
    if (t.closest('.espiral-fixa,.guia2') || t.tagName === 'VIDEO' || t.tagName === 'IMG' || t.tagName === 'CANVAS' || /chrome|cyber/i.test(String(t.className) + (t.getAttribute('src') || ''))) out.cobertos.push(d); else out.outros.push(d);
  }
  st.remove(); return out;
};
res.cobertura = {};
for (const [w, h, mob] of [[1440, 900, false], [390, 844, true]]) {
  const c = await br.newContext({ viewport: { width: w, height: h }, isMobile: mob, hasTouch: mob }); const p = await c.newPage();
  await p.goto(B + '/', { waitUntil: 'networkidle' }); await p.waitForTimeout(4500);
  const mx = await p.evaluate(() => document.documentElement.scrollHeight - innerHeight);
  const acum = { textos: 0, cobertos: [], outros: [] };
  for (let y = 0; y <= mx; y += Math.round(h * 0.5)) { await p.evaluate((y) => scrollTo(0, y), y); await p.waitForTimeout(1000); const r = await p.evaluate(cob); acum.textos += r.textos; acum.cobertos.push(...r.cobertos); acum.outros.push(...r.outros); }
  res.cobertura[w] = acum; await c.close();
}
fs.writeFileSync(O + 'b.json', JSON.stringify(res, null, 1)); console.log('ok b'); await br.close();
