import { createRequire } from 'node:module'; import fs from 'node:fs';
const { chromium } = createRequire('C:/Users/camil/Desktop/Camilo Base/EKKO/site-oficial/package.json')('playwright');
const B = 'http://localhost:5197'; const O = 'qa/repaginacao/integrado-v3/'; const res = {};
const br = await chromium.launch({ channel: 'chrome', headless: true });
{ const c = await br.newContext({ viewport: { width: 1440, height: 900 } }); const pg = await c.newPage(); await pg.goto(B + '/', { waitUntil: 'networkidle' }); await pg.waitForTimeout(4500);
  const mx = await pg.evaluate(() => document.documentElement.scrollHeight - innerHeight); let ult = null, maior = 0, onde = null; const lista = [];
  await pg.waitForTimeout(500);
  for (let y = 0; y <= mx; y += 80) { await pg.evaluate((y) => scrollTo(0, y), y); await pg.waitForTimeout(y === 0 ? 1500 : 150); const g = await pg.evaluate(() => ({ x: window.__guia.x, y: window.__guia.y, trecho: window.__guia.trecho })); if (ult) { const d = Math.hypot(g.x - ult.x, g.y - ult.y); if (d > 120) lista.push({ y, d: Math.round(d), de: ult.trecho, para: g.trecho }); if (d > maior) { maior = d; onde = { y, d: Math.round(d), de: ult.trecho, para: g.trecho }; } } ult = g; }
  res.salto = { maior: Math.round(maior), onde, acima120: lista }; await c.close(); }
const cob = () => { const st = document.createElement('style'); st.textContent = '.guia2,.guia2 *,.espiral-fixa,.espiral-fixa *{pointer-events:auto!important}'; document.head.appendChild(st); const out = [];
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); const vistos = new Set();
  while (w.nextNode()) { const n = w.currentNode; if (!n.textContent.trim()) continue; const e = n.parentElement; if (vistos.has(e)) continue; if (e.closest('script,style,[hidden],dialog:not([open]),.guia2,.espiral-fixa,.sr-only')) continue; const cs = getComputedStyle(e); if (cs.visibility === 'hidden' || cs.display === 'none') continue;
    const rg = document.createRange(); rg.selectNodeContents(n); const rs = [...rg.getClientRects()].filter(r => r.width > 1 && r.height > 1); if (!rs.length) continue; const r = rs[0]; const cx = r.left + r.width / 2, cy = r.top + r.height / 2; if (cx < 0 || cx > innerWidth || cy < 0 || cy > innerHeight) continue;
    let op = 1; for (let x = e; x; x = x.parentElement) op *= +getComputedStyle(x).opacity; if (op < .1) continue; vistos.add(e);
    const t = document.elementFromPoint(cx, cy); if (!t || e.contains(t) || t.contains(e)) continue;
    const g = t.closest('.guia2') ? 'GUIA' : t.closest('.espiral-fixa') ? 'ESPIRAL' : null; if (!g && !(t.tagName === 'VIDEO' || t.tagName === 'IMG')) continue;
    out.push({ quem: g || t.tagName + ':' + (t.getAttribute('src') || t.className).slice(0, 50), txt: n.textContent.trim().slice(0, 25), el: e.tagName.toLowerCase() + '.' + String(e.className).slice(0, 25), y: Math.round(scrollY), tz: cs.zIndex + '/' + cs.position, vazio: !!e.closest('.pcard__vazio,.ph,.ex-seal') }); }
  st.remove(); return out; };
for (const [w, h, mob] of [[1440, 900, false], [390, 844, true]]) { const c = await br.newContext({ viewport: { width: w, height: h }, isMobile: mob, hasTouch: mob }); const p = await c.newPage(); await p.goto(B + '/', { waitUntil: 'networkidle' }); await p.waitForTimeout(4500);
  const mx = await p.evaluate(() => document.documentElement.scrollHeight - innerHeight); const acum = [];
  for (let y = 0; y <= mx; y += Math.round(h * 0.4)) { await p.evaluate((y) => scrollTo(0, y), y); await p.waitForTimeout(1300); acum.push(...await p.evaluate(cob)); }
  res['cob' + w] = acum; await c.close(); }
fs.writeFileSync(O + 'd.json', JSON.stringify(res, null, 1)); await br.close(); console.log('ok d');
