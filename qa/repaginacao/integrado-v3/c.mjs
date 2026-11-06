import { createRequire } from 'node:module'; import fs from 'node:fs';
const { chromium } = createRequire('C:/Users/camil/Desktop/Camilo Base/EKKO/site-oficial/package.json')('playwright');
const B = 'http://localhost:5197'; const O = 'qa/repaginacao/integrado-v3/';
const res = {};
const br = await chromium.launch({ channel: 'chrome', headless: true });
const nova = async (w, h, extra = {}) => { const ctx = await br.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, ...extra }); const pg = await ctx.newPage(); pg.erros = []; pg.on('console', m => m.type() === 'error' && pg.erros.push(m.text())); pg.on('pageerror', e => pg.erros.push(String(e))); pg.on('response', r => r.status() >= 400 && pg.erros.push('HTTP ' + r.status() + ' ' + r.url())); return [ctx, pg]; };
const ir = async (pg, url) => { await pg.goto(B + url, { waitUntil: 'networkidle' }); await pg.waitForTimeout(3000); };
const foco = (pg) => pg.evaluate(() => { const e = document.activeElement; if (!e || e === document.body) return null; const cs = getComputedStyle(e); const vis = (cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) > 0) || (cs.boxShadow && cs.boxShadow !== 'none'); const c = e.closest('dialog'); return { tag: e.tagName.toLowerCase(), cls: String(e.className).slice(0, 40), data: e.dataset.f || e.dataset.open || null, noDialogo: !!c, outline: `${cs.outlineStyle} ${cs.outlineWidth} ${cs.outlineColor}`, sombra: cs.boxShadow.slice(0, 50), focoVisivel: !!vis, txt: e.textContent.trim().slice(0, 25) }; });

// ---- 6 shop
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
    const fs = parseFloat(cs.fontSize); const grande = fs >= 24 || (fs >= 18.66 && +cs.fontWeight >= 700); const min = fs >= 24 ? 3 : 4.5;
    const item = { sel: sel(e), txt: n.textContent.trim().slice(0, 30), razao: +razao.toFixed(2), fs, cor: cs.color, bg: `rgb(${b.map(Math.round)})` };
    if (razao >= min) out.ok++; else if (indet) out.indet.push(item); else out.falhas.push(item);
  }
  return out;
};
// ---- imagens
{
  const [ctx, pg] = await nova(1440, 900); await ir(pg, '/');
  const mx = await pg.evaluate(() => document.documentElement.scrollHeight - innerHeight);
  for (let y = 0; y <= mx; y += 500) { await pg.evaluate((y) => scrollTo(0, y), y); await pg.waitForTimeout(150); }
  res.midia = await pg.evaluate(() => { const srcs = []; document.querySelectorAll('img').forEach(i => srcs.push(['img', i.currentSrc || i.src, i.closest('section,footer,header')?.id || i.closest('footer') && 'footer' || '?'])); document.querySelectorAll('video').forEach(v => { srcs.push(['video', v.currentSrc || v.src, v.closest('section')?.id || '?']); v.querySelectorAll('source').forEach(s => srcs.push(['source', s.src, v.closest('section')?.id || '?'])); });
    document.querySelectorAll('*').forEach(e => { const b = getComputedStyle(e).backgroundImage; if (b && b !== 'none' && b.includes('url(')) srcs.push(['bg', b.slice(0, 160), e.closest('section')?.id || '?']); });
    const proib = ['story-tatuando', 'prancheta-glitch', 'camilo-cubo', 'retrato-camilo', 'hero-camilo'];
    return { total: srcs.length, proibidos: srcs.filter(s => proib.some(p => s[1].includes(p))), moldura: srcs.filter(s => s[1].includes('story-moldura')), htmlProib: proib.filter(p => document.documentElement.outerHTML.includes(p)) }; });
  await ctx.close();
}
// ---- contraste
res.contraste = {};
for (const [w, h, mob, lang] of [[1440, 900, false, 'pt'], [390, 844, true, 'pt'], [1440, 900, false, 'en']]) {
  const [ctx, pg] = await nova(w, h, { isMobile: mob, hasTouch: mob }); await ir(pg, '/' + (lang === 'en' ? '?lang=en' : ''));
  const mx = await pg.evaluate(() => document.documentElement.scrollHeight - innerHeight);
  const acum = { ok: 0, falhas: [], indet: [] }; const seen = new Set();
  for (let y = 0; y <= mx; y += Math.round(h * 0.7)) { await pg.evaluate((y) => scrollTo(0, y), y); await pg.waitForTimeout(900); const r = await pg.evaluate(contraste);
    for (const k of ['falhas', 'indet']) for (const it of r[k]) { const key = it.sel + it.txt; if (!seen.has(key)) { seen.add(key); acum[k].push(it); } } acum.ok += r.ok; }
  res.contraste[`${lang}-${w}`] = acum; await ctx.close();
}
// ---- 6 shop
{
  const [ctx, pg] = await nova(1440, 900); await ir(pg, '/shop/');
  res.chips = {};
  const chips = await pg.evaluate(() => [...document.querySelectorAll('.shop__chip')].map(c => c.dataset.f));
  for (const f of chips) { await pg.click(`[data-f="${f}"]`); await pg.waitForTimeout(500); res.chips[f] = await pg.evaluate(() => [...document.querySelectorAll('.pcard')].filter(c => { const r = c.getBoundingClientRect(); const s = getComputedStyle(c); return !c.hidden && s.display !== 'none' && s.visibility !== 'hidden' && r.height > 0; }).length); }
  await pg.click('[data-f="roupas"]'); await pg.waitForTimeout(500);
  res.selosRoupas = await pg.evaluate(() => [...document.querySelectorAll('.pcard__marca')].filter(e => e.getBoundingClientRect().height > 0).map(e => e.textContent.trim()));
  res.cardsRoupas = await pg.evaluate(() => [...document.querySelectorAll('.pcard')].filter(c => c.getBoundingClientRect().height > 0).length);
  const op = await pg.evaluate(() => [...document.querySelectorAll('[data-open]')].find(b => b.getBoundingClientRect().height > 0)?.dataset.open); const sel = `[data-open="${op}"]`;
  await pg.click(sel); await pg.waitForTimeout(600);
  res.dialogo = { abriu: await pg.evaluate(() => document.querySelector('dialog.pdlg').open), focoDentro: await foco(pg) };
  await pg.screenshot({ path: O + 'shop-dialogo-1440.png' });
  await pg.keyboard.press('Escape'); await pg.waitForTimeout(400);
  res.dialogo.fechou = await pg.evaluate(() => !document.querySelector('dialog.pdlg').open); res.dialogo.focoVolta = await pg.evaluate(() => document.activeElement?.dataset?.open);
  res.dialogo.opener = op;
  // teclado no shop: Tab ate chips e ate abrir dialogo
  await pg.goto(B + '/shop/', { waitUntil: 'networkidle' }); await pg.waitForTimeout(1500);
  const seq = []; let chegouChip = null, chegouBotao = null;
  for (let i = 0; i < 40; i++) { await pg.keyboard.press('Tab'); const f = await foco(pg); seq.push(f && (f.data || f.tag)); if (f && f.data && f.cls.includes('shop__chip') && !chegouChip) chegouChip = f; if (f && f.cls.includes('pcard__open')) { chegouBotao = f; break; } }
  res.tecladoShop = { chegouChip, chegouBotao };
  await pg.keyboard.press('Enter'); await pg.waitForTimeout(600);
  res.tecladoShop.dialogoAbriu = await pg.evaluate(() => document.querySelector('dialog.pdlg').open); res.tecladoShop.focoNoDialogo = await foco(pg);
  await pg.keyboard.press('Tab'); res.tecladoShop.focoTab = await foco(pg);
  await pg.keyboard.press('Escape');
  res.errosShop = pg.erros; await ctx.close();
  // link home -> shop
  const [c2, p2] = await nova(1440, 900); await ir(p2, '/');
  res.linkTeaser = await p2.evaluate(() => [...document.querySelectorAll('#shop a')].map(a => a.getAttribute('href') + ' | ' + a.textContent.trim().slice(0, 20)));
  const href = await p2.evaluate(() => document.querySelector('#shop a[href*="/shop"]')?.href);
  if (href) { await p2.goto(href, { waitUntil: 'networkidle' }); res.linkChegouEm = p2.url(); res.linkTitulo = await p2.title(); }
  await c2.close();
}
// ---- selo TEMET NOSCE no shop
{
  const [ctx, pg] = await nova(1440, 900); await ir(pg, '/shop/');
  res.selo = await pg.evaluate(() => ({ visiveis: [...document.querySelectorAll('*')].filter(e => e.children.length === 0 && /TEMET\s*NOSCE/i.test(e.textContent) && e.getBoundingClientRect().height > 0).map(e => e.tagName + '.' + String(e.className).slice(0, 30) + ':' + e.textContent.trim().slice(0, 30)), marcas: [...document.querySelectorAll('.pcard__marca')].map(e => e.textContent.trim()) }));
  await ctx.close();
}
// ---- reduzido
{
  const [ctx, pg] = await nova(1440, 900, { reducedMotion: 'reduce' });
  const t0 = Date.now(); await pg.goto(B + '/', { waitUntil: 'commit' });
  await pg.waitForFunction(() => window.__loader && window.__loader.done === true, null, { timeout: 15000 }).catch(() => {});
  res.reduzido = { loaderMs: Date.now() - t0, done: await pg.evaluate(() => window.__loader?.done) };
  await pg.waitForTimeout(2500);
  res.reduzido.guia = []; res.reduzido.espiral = [];
  const mx = await pg.evaluate(() => document.documentElement.scrollHeight - innerHeight);
  for (const y of [0, 900, 2000, Math.round(mx * .6)]) { await pg.evaluate((y) => scrollTo(0, y), y); await pg.waitForTimeout(600);
    const a = await pg.evaluate(() => ({ g: JSON.stringify(window.__guia), rot: getComputedStyle(document.querySelector('.guia2__giro')).transform, tag: document.querySelector('.guia2__giro > *')?.tagName, esp: [...document.querySelectorAll('.espiral-fixa.is-on img')].map(i => getComputedStyle(i).transform) }));
    await pg.waitForTimeout(500);
    const b = await pg.evaluate(() => ({ rot: getComputedStyle(document.querySelector('.guia2__giro')).transform, esp: [...document.querySelectorAll('.espiral-fixa.is-on img')].map(i => getComputedStyle(i).transform) }));
    res.reduzido.guia.push({ y, tag: a.tag, rotA: a.rot, rotB: b.rot }); res.reduzido.espiral.push({ y, a: a.esp, b: b.esp }); }
  await pg.evaluate(() => { const r = document.getElementById('quem-sou').getBoundingClientRect(); scrollTo(0, scrollY + r.top + r.height * 0.4); }); await pg.waitForTimeout(1200);
  res.reduzido.foto = await pg.evaluate(() => { const pic = document.querySelector('[data-qs-pic]'); const sh = pic ? [...pic.querySelectorAll('[data-shards] > *')] : []; const trans = [...new Set(sh.map(s => getComputedStyle(s).transform + '|' + (s.firstElementChild ? getComputedStyle(s.firstElementChild).transform : '')))]; const imgs = pic ? [...pic.querySelectorAll('img')].map(i => ({ src: (i.currentSrc || i.src).split('/').pop(), w: i.getBoundingClientRect().width, nat: i.naturalWidth })) : []; const r = pic?.getBoundingClientRect(); return { achou: !!pic, shards: sh.length, transformsUnicos: trans.slice(0, 4), rect: r && [Math.round(r.width), Math.round(r.height)], opPic: pic && getComputedStyle(pic).opacity, imgs }; });
  await pg.screenshot({ path: O + 'reduzido-quem-sou.png' });
  res.reduzido.erros = pg.erros; await ctx.close();
}
// ---- teclado home
{
  const [ctx, pg] = await nova(1440, 900); await ir(pg, '/');
  const seq = []; let cta = null;
  for (let i = 0; i < 25; i++) { await pg.keyboard.press('Tab'); const f = await foco(pg); seq.push(f ? `${f.tag}.${f.cls.split(' ')[0]}` : null); if (f && f.cls.includes('hero__cta')) { cta = f; break; } }
  res.tecladoHome = { cta, tabs: seq.length, seq };
  await pg.screenshot({ path: O + 'teclado-cta.png' });
  res.tecladoHome.erros = pg.erros; await ctx.close();
}
fs.writeFileSync(O + 'c.json', JSON.stringify(res, null, 1)); console.log('ok qa3'); await br.close();
