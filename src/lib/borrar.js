// Half texture by mouse · REPAGINACAO §3 (ref "REF TEXTURE BY MOUSE.mp4").
// Um <canvas> 2D na mesma caixa do título. Perto do cursor (raio RAIO) o texto aparece "borrado": 6 cópias do texto,
// renderizado uma única vez num canvas offscreen (fillText), desenhadas com deslocamento crescente e alpha decrescente.
// Sem filter/blur/blend/mask. Fora do raio o canvas fica transparente e vale o texto DOM.
// Só (hover:hover) and (pointer:fine); desligado em movimento reduzido. rAF só quando há mudança.
import { reducedMotion } from './smooth.js';

const RAIO = 160;
const COPIAS = 6;
const podeLigar = () => !reducedMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

export function borrar(el) {
  if (!el || el.dataset.borrar || !podeLigar()) return () => {};
  el.dataset.borrar = '1';
  if (getComputedStyle(el).position === 'static') el.style.position = 'relative';

  const cv = document.createElement('canvas');
  cv.className = 'borrar-cv';
  cv.setAttribute('aria-hidden', 'true');
  cv.style.cssText = 'position:absolute;left:0;top:0;pointer-events:none;z-index:2;';
  el.appendChild(cv);
  const ctx = cv.getContext('2d');
  const off = document.createElement('canvas');
  const octx = off.getContext('2d');

  let W = 0, H = 0, dpr = 1, pronto = false, visivel = false;
  let mx = -9999, my = -9999, vx = 0, forca = 0, alvo = 0, raf = 0;

  // Renderiza o texto do DOM no offscreen: uma palavra por vez, na posição e escala reais (inclui o scaleY do .h2 > span).
  function montar() {
    const r = el.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = Math.ceil(r.width); H = Math.ceil(r.height);
    if (!W || !H) { pronto = false; return; }
    for (const c of [cv, off]) { c.width = W * dpr; c.height = H * dpr; }
    cv.style.width = W + 'px'; cv.style.height = H + 'px';
    octx.setTransform(dpr, 0, 0, dpr, 0, 0);
    octx.clearRect(0, 0, W, H);
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const range = document.createRange();
    let n;
    while ((n = walker.nextNode())) {
      const p = n.parentElement;
      if (!p || p.closest('.sr-only') || !n.data.trim()) continue;
      const cs = getComputedStyle(p);
      octx.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      octx.fillStyle = cs.color;
      octx.textBaseline = 'alphabetic';
      const re = /\S+/g;
      let m;
      while ((m = re.exec(n.data))) {
        range.setStart(n, m.index); range.setEnd(n, m.index + m[0].length);
        const q = range.getBoundingClientRect();
        if (!q.width) continue;
        const mt = octx.measureText(m[0]);
        const asc = mt.fontBoundingBoxAscent || parseFloat(cs.fontSize) * 0.8;
        const desc = mt.fontBoundingBoxDescent || parseFloat(cs.fontSize) * 0.2;
        octx.save();
        octx.translate(q.left - r.left, q.bottom - r.top);
        octx.scale(q.width / (mt.width || q.width), q.height / (asc + desc));
        octx.fillText(m[0], 0, -desc);
        octx.restore();
      }
    }
    pronto = true;
    pedir();
  }

  const fundo = getComputedStyle(document.documentElement).getPropertyValue('--cl-bg').trim() || '#050505';

  function quadro() {
    raf = 0;
    forca += (alvo - forca) * 0.18;
    vx *= 0.85;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    if (pronto && forca > 0.01) {
      // 1) apaga o texto DOM sob o cursor com o fundo; 2) cópias deslocadas; 3) recorta tudo num disco suave.
      ctx.fillStyle = fundo;
      ctx.fillRect(mx - RAIO, my - RAIO, RAIO * 2, RAIO * 2);
      const dir = vx >= 0 ? 1 : -1;
      const passo = 3 + Math.min(Math.abs(vx), 30) * 0.25;
      for (let i = 0; i < COPIAS; i++) {
        ctx.globalAlpha = (0.42 - i * 0.06) * forca;
        const d = (i - (COPIAS - 1) / 2) * passo * dir;
        ctx.drawImage(off, d, (i % 2 ? 1 : -1) * i * 0.6, W, H);
      }
      ctx.globalAlpha = forca;
      ctx.globalCompositeOperation = 'destination-in';
      const g = ctx.createRadialGradient(mx, my, 0, mx, my, RAIO);
      g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(0.6, 'rgba(0,0,0,.9)'); g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
    }
    if (Math.abs(alvo - forca) > 0.01 || Math.abs(vx) > 0.5) pedir();
  }
  const pedir = () => { if (!raf && visivel) raf = requestAnimationFrame(quadro); };

  function mover(e) {
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    const dentro = x > -RAIO && x < r.width + RAIO && y > -RAIO && y < r.height + RAIO;
    if (!dentro && alvo === 0) return;
    vx += (x - mx) * (mx < -9000 ? 0 : 0.5);
    mx = x; my = y;
    alvo = dentro ? 1 : 0;
    pedir();
  }

  const io = new IntersectionObserver(([en]) => {
    visivel = en.isIntersecting;
    if (visivel) { window.addEventListener('pointermove', mover, { passive: true }); pedir(); }
    else { window.removeEventListener('pointermove', mover); alvo = 0; forca = 0; ctx.clearRect(0, 0, cv.width, cv.height); }
  });
  io.observe(el);

  let t = 0;
  const remontar = () => { clearTimeout(t); t = setTimeout(montar, 120); };
  const ro = new ResizeObserver(remontar);
  ro.observe(el);
  const mo = new MutationObserver(remontar);
  mo.observe(el, { childList: true, characterData: true, subtree: true, attributeFilter: ['class'] });
  (document.fonts?.ready || Promise.resolve()).then(montar);

  return () => { io.disconnect(); ro.disconnect(); mo.disconnect(); window.removeEventListener('pointermove', mover); cv.remove(); delete el.dataset.borrar; };
}
