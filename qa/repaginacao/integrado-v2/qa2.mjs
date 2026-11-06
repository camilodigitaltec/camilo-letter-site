import { createRequire } from 'node:module'; import fs from 'node:fs';
const { chromium } = createRequire('C:/Users/camil/Desktop/Camilo Base/EKKO/site-oficial/package.json')('playwright');
const B = 'http://localhost:5197'; const O = 'qa/repaginacao/integrado-v2/';
const res = {};
const br = await chromium.launch({ channel: 'chrome', headless: true });
const nova = async (w, h, extra = {}) => { const ctx = await br.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, ...extra }); const pg = await ctx.newPage(); pg.erros = []; pg.on('console', m => m.type() === 'error' && pg.erros.push(m.text())); pg.on('pageerror', e => pg.erros.push(String(e))); pg.on('response', r => r.status() >= 400 && pg.erros.push('HTTP ' + r.status() + ' ' + r.url())); return [ctx, pg]; };
const ir = async (pg, url) => { await pg.goto(B + url, { waitUntil: 'networkidle' }); await pg.waitForTimeout(3500); };

// ---- 4. guia
{
  const [ctx, pg] = await nova(1440, 900); await ir(pg, '/');
  const max = await pg.evaluate(() => document.documentElement.scrollHeight - innerHeight);
  const trechos = new Set(); let camadas = []; let ult = null; let maiorSalto = 0; let salto = null;
  for (let y = 0; y <= max; y += 100) {
    await pg.evaluate((y) => scrollTo(0, y), y); await pg.waitForTimeout(160);
    const s = await pg.evaluate(() => ({ ...window.__guia, cls: document.querySelector('.guia2').className }));
    trechos.add(s.trecho); if (!camadas.length || camadas.at(-1) !== s.cls) camadas.push(s.cls);
    if (ult) { const d = Math.hypot(s.x - ult.x, s.y - ult.y); if (d > maiorSalto) { maiorSalto = d; salto = { y, d: Math.round(d) }; } }
    ult = s;
  }
  res.guiaTrechos = [...trechos]; res.guiaCamadasMudancas = camadas.length - 1; res.guiaCamadas = camadas; res.guiaMaiorSalto = { maiorSalto: Math.round(maiorSalto), salto };
  res.guiaPassos = [];
  for (const n of [1, 2, 3, 4]) {
    await pg.evaluate((n) => { const r = document.getElementById('orc-passo-' + n).getBoundingClientRect(); scrollTo(0, scrollY + r.top + r.height / 2 - innerHeight / 2); }, n); await pg.waitForTimeout(1800);
    res.guiaPassos.push(await pg.evaluate((n) => { const p = document.getElementById('orc-passo-' + n); const r = p.getBoundingClientRect(); const g = window.__guia; const ex = [r.left - 76, r.top + r.height / 2]; const im = document.querySelector('.guia2__giro img').getBoundingClientRect();
      return { n, ativo: p.classList.contains('is-ativo'), guia: [g.x, g.y], esperado: [Math.round(ex[0]), Math.round(ex[1])], distAncora: Math.round(Math.hypot(g.x - ex[0], g.y - ex[1])), centroImg: [Math.round(im.x + im.width / 2), Math.round(im.y + im.height / 2)], distCentroImgAoPasso: Math.round(Math.hypot(im.x + im.width / 2 - r.left, im.y + im.height / 2 - (r.top + r.height / 2))), trecho: g.trecho }; }, n));
    if (n === 2) await pg.screenshot({ path: O + 'guia-passo-2.png' });
  }
  await pg.evaluate(() => scrollTo(0, 0)); await pg.waitForTimeout(800);
  const ang = () => pg.evaluate(() => [...document.querySelectorAll('.anel__roda')].map(r => r.style.transform));
  const a1 = await ang(); await pg.waitForTimeout(400); const a2 = await ang(); res.anel = { a1, a2 };
  res.errosGuia = pg.erros; await ctx.close();
}
// ---- 5. contraste + recorte
const contraste = () => {
  const parse = (c) => { const m = c.match(/rgba?\(([^)]+)\)/); if (!m) return null; const p = m[1].split(/[ ,\/]+/).filter(Boolean).map(Number); return [p[0], p[1], p[2], p[3] ?? 1]; };
  const comp = (f, b) => [0, 1, 2].map(i => f[i] * f[3] + b[i] * (1 - f[3]));
  const lum = (c) => { const f = c.map(v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * f[0] + .7152 * f[1] + .0722 * f[2]; };
  const sel = (e) => { let s = e.tagName.toLowerCase(); if (e.id) return s + '#' + e.id; if (e.className && typeof e.className === 'string') s += '.' + e.className.trim().split(/\s+/).slice(0, 2).join('.'); const p = e.parentElement; return (p && p.id ? '#' + p.id + ' ' : (p?.className && typeof p.className === 'string' ? '.' + p.className.trim().split(/\s+/)[0] + ' ' : '')) + s; };
  const out = { ok: 0, falhas: [], indet: [] };
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const vistos = new Set();
  while (w.nextNode()) {
    const n = w.currentNode; if (!n.textContent.trim()) continue; const e = n.parentElement; if (vistos.has(e)) continue;
    if (e.closest('script,style,noscript,.sr-only,[aria-hidden="true"],[hidden],dialog:not([open]),.anel,.guia2')) continue;
    const cs = getComputedStyle(e); if (cs.visibility === 'hidden' || cs.display === 'none') continue;
    const rg = document.createRange(); rg.selectNodeContents(n); const r = rg.getBoundingClientRect(); if (r.width < 1 || r.height < 1) continue;
    if (r.bottom < 0 || r.top > innerHeight) continue;
    let op = 1; for (let x = e; x; x = x.parentElement) op *= +getComputedStyle(x).opacity; if (op < .05) continue;
    vistos.add(e);
    if ((cs.webkitBackgroundClip || cs.backgroundClip) === 'text' || cs.webkitTextFillColor === 'transparent' || cs.webkitTextFillColor === 'rgba(0, 0, 0, 0)') continue;
    let fg = parse(cs.color); if (!fg) continue; fg[3] *= op;
    let indet = false; const camadas = [];
    for (let x = e; x; x = x.parentElement) { const s = getComputedStyle(x); const bc = parse(s.backgroundColor); if (s.backgroundImage !== 'none') indet = true; if (bc && bc[3] > 0) camadas.push(bc); if (bc && bc[3] >= 1) break; }
    let base = [255, 255, 255]; const raiz = parse(getComputedStyle(document.body).backgroundColor); if (raiz && raiz[3] > 0) base = raiz.slice(0, 3); else { const h = parse(getComputedStyle(document.documentElement).backgroundColor); if (h && h[3] > 0) base = h.slice(0, 3); }
    let b = camadas.length && camadas.at(-1)[3] >= 1 ? camadas.pop().slice(0, 3) : base; while (camadas.length) b = comp(camadas.pop(), b);
    const f = fg[3] < 1 ? comp(fg, b) : fg.slice(0, 3);
    const L1 = lum(f), L2 = lum(b); const razao = (Math.max(L1, L2) + .05) / (Math.min(L1, L2) + .05);
    const fs = parseFloat(cs.fontSize); const grande = fs >= 24 || (fs >= 18.66 && +cs.fontWeight >= 700); const min = grande ? 3 : 4.5;
    const item = { sel: sel(e), txt: n.textContent.trim().slice(0, 30), razao: +razao.toFixed(2), fs, cor: cs.color, bg: `rgb(${b.map(Math.round)})` };
    if (razao >= min) out.ok++; else if (indet) out.indet.push(item); else out.falhas.push(item);
  }
  return out;
};
res.contraste = {};
for (const [w, h, mob, lang] of [[1440, 900, false, 'pt'], [390, 844, true, 'pt'], [1440, 900, false, 'en']]) {
  const [ctx, pg] = await nova(w, h, { isMobile: mob, hasTouch: mob }); await ir(pg, '/' + (lang === 'en' ? '?lang=en' : ''));
  const max = await pg.evaluate(() => document.documentElement.scrollHeight - innerHeight);
  const acum = { ok: 0, falhas: [], indet: [] }; const seen = new Set();
  for (let y = 0; y <= max; y += Math.round(h * 0.7)) {
    await pg.evaluate((y) => scrollTo(0, y), y); await pg.waitForTimeout(900);
    const r = await pg.evaluate(contraste);
    for (const k of ['falhas', 'indet']) for (const it of r[k]) { const key = it.sel + it.txt; if (!seen.has(key)) { seen.add(key); acum[k].push(it); } }
    acum.ok += r.ok;
  }
  res.contraste[`${lang}-${w}`] = acum; await ctx.close();
}
res.recorte = {};
for (const [w, h, mob] of [[1440, 900, false], [1366, 768, false], [390, 844, true]]) {
  const [ctx, pg] = await nova(w, h, { isMobile: mob, hasTouch: mob }); await ir(pg, '/');
  const ids = await pg.evaluate(() => [...document.querySelectorAll('h1,h2')].map((e, i) => { e.dataset.qaI = i; return i; }));
  const lista = [];
  for (const i of ids) {
    await pg.evaluate((i) => { const e = document.querySelector(`[data-qa-i="${i}"]`); const r = e.getBoundingClientRect(); scrollTo(0, scrollY + r.top - innerHeight / 2); }, i); await pg.waitForTimeout(1300);
    lista.push(await pg.evaluate((i) => { const e = document.querySelector(`[data-qa-i="${i}"]`); const r = e.getBoundingClientRect(); const rg = document.createRange(); rg.selectNodeContents(e); const t = rg.getBoundingClientRect(); return { h: e.id || e.className, txt: e.textContent.trim().slice(0, 25), boxL: Math.round(r.left), boxR: Math.round(r.right), txtL: Math.round(t.left), txtR: Math.round(t.right), vw: innerWidth, ok: t.left >= -0.5 && t.right <= innerWidth + 0.5 }; }, i));
  }
  res.recorte[w] = lista; await ctx.close();
}
fs.writeFileSync(O + 'qa2.json', JSON.stringify(res, null, 1)); console.log('ok qa2'); await br.close();
