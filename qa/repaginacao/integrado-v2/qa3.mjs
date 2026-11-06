import { createRequire } from 'node:module'; import fs from 'node:fs';
const { chromium } = createRequire('C:/Users/camil/Desktop/Camilo Base/EKKO/site-oficial/package.json')('playwright');
const B = 'http://localhost:5197'; const O = 'qa/repaginacao/integrado-v2/';
const res = {};
const br = await chromium.launch({ channel: 'chrome', headless: true });
const nova = async (w, h, extra = {}) => { const ctx = await br.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, ...extra }); const pg = await ctx.newPage(); pg.erros = []; pg.on('console', m => m.type() === 'error' && pg.erros.push(m.text())); pg.on('pageerror', e => pg.erros.push(String(e))); pg.on('response', r => r.status() >= 400 && pg.erros.push('HTTP ' + r.status() + ' ' + r.url())); return [ctx, pg]; };
const ir = async (pg, url) => { await pg.goto(B + url, { waitUntil: 'networkidle' }); await pg.waitForTimeout(3000); };
const foco = (pg) => pg.evaluate(() => { const e = document.activeElement; if (!e || e === document.body) return null; const cs = getComputedStyle(e); const vis = (cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) > 0) || (cs.boxShadow && cs.boxShadow !== 'none'); const c = e.closest('dialog'); return { tag: e.tagName.toLowerCase(), cls: String(e.className).slice(0, 40), data: e.dataset.f || e.dataset.open || null, noDialogo: !!c, outline: `${cs.outlineStyle} ${cs.outlineWidth} ${cs.outlineColor}`, sombra: cs.boxShadow.slice(0, 50), focoVisivel: !!vis, txt: e.textContent.trim().slice(0, 25) }; });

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
// ---- reduced motion
{
  const [ctx, pg] = await nova(1440, 900, { reducedMotion: 'reduce' }); await ir(pg, '/');
  res.reduzido = {};
  res.reduzido.hero = await pg.evaluate(() => { const h = document.querySelector('#topo h1'); const r = h.getBoundingClientRect(); return { visivel: r.height > 0 && +getComputedStyle(h).opacity > 0.9, op: getComputedStyle(h).opacity, rect: [Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height)], loader: !!document.querySelector('.loader') }; });
  await pg.screenshot({ path: O + 'reduzido-hero.png' });
  const pts = [];
  for (const y of [0, 600, 1800, 3000]) { await pg.evaluate((y) => scrollTo(0, y), y); await pg.waitForTimeout(700); pts.push(await pg.evaluate(() => ({ g: window.__guia, op: getComputedStyle(document.querySelector('.guia2__giro')).opacity, rot: document.querySelector('.guia2__giro').style.transform || getComputedStyle(document.querySelector('.guia2__giro')).transform }))); }
  res.reduzido.guiaForaDoOrc = pts;
  const passos = [];
  for (const n of [1, 3]) { await pg.evaluate((n) => { const r = document.getElementById('orc-passo-' + n).getBoundingClientRect(); scrollTo(0, scrollY + r.top + r.height / 2 - innerHeight / 2); }, n); await pg.waitForTimeout(800); const a = await pg.evaluate(() => JSON.stringify(window.__guia)); await pg.evaluate(() => scrollBy(0, 25)); await pg.waitForTimeout(500); const b = await pg.evaluate(() => JSON.stringify({ ...window.__guia })); passos.push({ n, a, aposScroll25: b, op: await pg.evaluate(() => getComputedStyle(document.querySelector('.guia2__giro')).opacity) }); }
  res.reduzido.guiaPassos = passos;
  await pg.screenshot({ path: O + 'reduzido-orcamento.png' });
  await pg.evaluate(() => { const r = document.getElementById('quem-sou').getBoundingClientRect(); scrollTo(0, scrollY + r.top + r.height * 0.5 - 100); }); await pg.waitForTimeout(1200);
  res.reduzido.retrato = await pg.evaluate(() => { const pic = document.querySelector('[data-qs-pic]'); const sh = [...pic.querySelectorAll('[data-shards] > *')]; const trans = sh.map(s => getComputedStyle(s).transform + '|' + getComputedStyle(s.firstElementChild).transform); const r = pic.getBoundingClientRect(); return { shards: sh.length, isShards: pic.classList.contains('is-shards'), transformsUnicos: [...new Set(trans)].slice(0, 4), rect: [Math.round(r.width), Math.round(r.height)], opPic: getComputedStyle(pic).opacity }; });
  await pg.screenshot({ path: O + 'reduzido-quem-sou.png' });
  res.reduzido.anel = await pg.evaluate(() => [...document.querySelectorAll('.anel__roda')].map(r => r.style.transform));
  await pg.evaluate(() => scrollTo(0, 0)); await pg.waitForTimeout(600);
  res.reduzido.anel2 = await pg.evaluate(() => [...document.querySelectorAll('.anel__roda')].map(r => r.style.transform));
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
fs.writeFileSync(O + 'qa3.json', JSON.stringify(res, null, 1)); console.log('ok qa3'); await br.close();
