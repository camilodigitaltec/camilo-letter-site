// Espiral chrome (objeto lateral da esquerda). 04/11 (Camilo, voz): deixou de girar o tempo todo e ganhou uma ROTA por
// scroll, com paradas (keyframes em px de rolagem, como a estrela-guia):
//   (a) topo: vertical, no canto esquerdo → gira até 90° apontando para as infos do hero (Dark Ornamental · próxima parada)
//   (b) segue girando até ficar vertical de novo, ao lado do título "Agenda", acompanhando-o
//   (c) some para trás quando a lista dos países começa (pin da Agenda)
//   (d) volta só em "Como funciona" (Orçamento), vertical, ao lado do título, e (e) fica parada enquanto os passos passam
//   (f) some no Quem sou / Como funciona e volta só no Portfólio (em pé, à esquerda); sai antes do Shop.
// Camada "meio": as seções são isolation:isolate, então uma cópia fixa vive dentro de cada seção em z 0 (acima do fundo,
// abaixo do texto); só a cópia da seção mais alta na tela fica visível. Todas recebem os mesmos x/y/opacity/rotation.
// 10/11 (Camilo): primeiro plano sempre: >= 1024 px vale uma cópia global no fim do #app (z 25), mesma timeline; as cópias por seção ficam só < 1024.
// Só transform/opacity. Movimento reduzido: parada no canto, sem rota.
import './espiral.css';
import { gsap, ScrollTrigger, reducedMotion } from './smooth.js';

const HTML = '<img src="/img/cyber/espiral-v3.webp" width="333" height="1118" alt="" decoding="async">';
const $ = (s) => document.querySelector(s);
const cel = () => window.innerWidth < 1024;

export function montarEspiral() {
  // section[data-section] (descendente, não filho direto): o Orçamento preso vive dentro de um .pin-spacer do ScrollTrigger
  const secoes = [...document.querySelectorAll('#app main section[data-section]')];
  const copias = secoes.map((sec) => {
    const el = document.createElement('div');
    el.className = 'espiral-fixa';
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML = HTML;
    sec.prepend(el);
    acimaDaEspiral(sec);
    return el;
  });
  const glob = document.createElement('div');
  glob.className = 'espiral-fixa espiral-fixa--glob is-on';
  glob.setAttribute('aria-hidden', 'true');
  glob.innerHTML = HTML;
  // Volta 1: vai como último filho de #app (contexto z 1, sem transform/filter): z 25 fica acima das seções do main e
  // abaixo do guia2 (35) e do nav (40), que estão no mesmo contexto; loader (z 100) e CTA no body seguem por cima.
  (document.getElementById('app') || document.body).appendChild(glob);
  const todas = [...copias, glob];
  // 04/11: fica ligada a cópia da seção que está sob o CENTRO da espiral (não mais a seção mais alta na tela): a cópia da
  // seção mais alta ficava escondida pela seção seguinte durante a transição, e a rota tem paradas justamente aí.
  let ligada = null;
  const ligar = () => {
    const cy = Number(gsap.getProperty(copias[0], 'y')) || window.innerHeight * 0.5; // centro alvo (px da tela)
    let alvo = null;
    for (const s of secoes) { const r = s.getBoundingClientRect(); if (r.top <= cy && cy < r.bottom) { alvo = s; break; } }
    if (!alvo) alvo = secoes.find((s) => s.getBoundingClientRect().bottom > cy) || secoes[secoes.length - 1];
    if (alvo === ligada) return;
    ligada = alvo;
    copias.forEach((c, i) => c.classList.toggle('is-on', secoes[i] === alvo));
  };
  ligar();
  let uy = -1;
  gsap.ticker.add(() => { if (window.scrollY !== uy) { uy = window.scrollY; ligar(); } });

  const imgs = todas.map((c) => c.firstElementChild);
  if (reducedMotion) {
    gsap.set(todas, { xPercent: -50, yPercent: -50, x: 70, y: window.innerHeight * 0.5, opacity: 0.9 });
    return copias;
  }

  // keyframes { s (px de rolagem), x, y (px da tela, centro da espiral), rot (graus), op }
  const rota = () => {
    const vw = window.innerWidth; const vh = window.innerHeight; const sy = window.scrollY;
    const doc = (el) => { const r = el.getBoundingClientRect(); return { top: r.top + sy, bot: r.bottom + sy, cy: r.top + sy + r.height / 2, left: r.left, right: r.right, cx: r.left + r.width / 2, h: r.height, w: r.width }; };
    const len = copias[0].getBoundingClientRect().height || vh * 0.92; // comprimento (altura em pé)
    const m = cel();
    const K = [];
    const k = (s, p) => { const u = K[K.length - 1]; K.push({ s: u ? Math.max(u.s + 1, s) : Math.max(0, s), ry: u ? u.ry : 0, ...p }); };

    // (a) topo: em pé, metade para fora da borda esquerda
    const x0 = m ? len * 0.1 : Math.max(60, len * 0.13);
    k(0, { x: x0, y: vh * 0.5, rot: 0, op: 1, sc: 1 });
    const info = $('#topo .hero__info');
    if (info) {
      const d = doc(info);
      const s1 = Math.max(240, d.cy - vh * 0.5);
      // deitada (90°): ponta direita a 24 px da coluna de texto; no celular fica mais à esquerda e menor
      const x1 = m ? len * 0.2 : Math.max(len * 0.22, d.left - 24 - len / 2);
      k(s1, { x: x1, y: vh * 0.5, rot: 90, op: 1, sc: 1 });
    }
    // (b) ao lado do título "Agenda", em pé (180°), acompanhando o título até ele sair
    const tit = $('#datas .datas__h2'); const pin = $('#datas [data-pin]');
    let xA = x0;
    if (tit) {
      const d = doc(tit);
      // 04/11 12h (revisão): "proporção maior, mais exagerado, sem espaçamento da moldura": escala 1.32 e a borda
      // esquerda da espiral (largura ≈ 0.3·len·sc) a 24 px da janela.
      // 12h10 (Camilo, ao vivo): "não precisa de zoom; mesmo tamanho". Só encosta na moldura da esquerda.
      const scA = 1;
      xA = m ? x0 : 24 + len * 0.3 / 2;
      // 13h40 (Camilo, voz): chega em pé e, parada, GIRA NO PRÓPRIO EIXO (rotationY) conforme o scroll; some antes
      // da lista dos países (não fica junto com ela).
      const sA = d.cy - vh * 0.5;
      k(sA, { x: xA, y: vh * 0.5, rot: 180, op: 1, sc: scA, ry: 0 });
      const dp = pin ? doc(pin) : null;
      // 14h40 (Camilo): "deve desaparecer mais cedo, logo depois que eu passo da data".
      const s3 = Math.min(sA + vh * 0.32, dp ? dp.top - 88 - vh * 0.75 : sA + vh * 0.32);
      k(s3, { x: xA, y: vh * 0.5, rot: 180, op: 1, sc: 1, ry: 300 });
      k(s3 + 170, { x: xA, y: vh * 0.5, rot: 180, op: 0, sc: 1, ry: 360 });
    }
    // (d)(e) Como funciona: em pé (360°) à direita do título, parada durante os passos; some ao fim
    // 13h40 (Camilo, voz): "reaparece logo após o anel Dark Lettering, na mesma posição da Agenda (em pé, à esquerda),
    // ao lado esquerdo dos passos", girando no eixo enquanto os passos passam; some no fim do Orçamento.
    const orc = $('#orcamento'); const anel = $('#divisor-anel');
    if (orc) {
      const d = doc(orc);
      const da = anel ? doc(anel) : null;
      const s5 = da ? da.bot - vh * 0.55 : d.top - 72; // o anel acabou de passar pelo centro da tela
      const x5 = m ? x0 : xA;
      const fim = (d.top - 72) + (m ? vh * 0.6 : vh * 2.55); // duração do pin do Orçamento (Orcamento/index.js)
      k(s5, { x: x5, y: vh * 0.5, rot: 360, op: 0, sc: 1, ry: 440 });
      k(s5 + 260, { x: x5, y: vh * 0.5, rot: 360, op: 1, sc: 1, ry: 540 });
      k(fim, { x: x5, y: vh * 0.5, rot: 360, op: 1, sc: 1, ry: 1260 });
      k(fim + 260, { x: x5, y: vh * 0.5, rot: 360, op: 0, sc: 1, ry: 1340 });
    }
    // (f) 04/11 11h30 (Camilo, voz): some no Quem sou e em Como funciona; reaparece só no Portfólio, em pé, à esquerda
    //     do título (como na Agenda), acompanha a grade e some antes do Shop.
    const pf = $('#portfolio');
    if (pf) {
      const d = doc(pf);
      const s7 = d.top - 72;
      const x7 = m ? x0 : xA;
      k(s7 - 360, { x: x7, y: vh * 0.5, rot: 540, op: 0, sc: 1 });
      k(s7, { x: x7, y: vh * 0.5, rot: 540, op: 1, sc: 1 });
      const fim7 = Math.max(s7 + vh, d.bot - vh - 240);
      k(fim7, { x: x7, y: vh * 0.5, rot: 540, op: 1, sc: 1 });
      k(fim7 + 320, { x: x7 - len * 0.25, y: vh * 0.5, rot: 548, op: 0, sc: 1 });
    }
    return K;
  };

  let tl = null; let assinatura = '';
  const montar = () => {
    const K = rota();
    const sig = `${window.innerWidth}x${window.innerHeight}|` + K.map((p) => `${Math.round(p.s)}:${Math.round(p.x)}:${Math.round(p.y)}:${p.rot}:${p.op}:${p.sc ?? 1}:${p.ry ?? 0}`).join('|');
    if (sig === assinatura) return;
    assinatura = sig;
    window.__espiralRota = K.map((p) => [Math.round(p.s), Math.round(p.x), Math.round(p.y), p.rot, p.op]);
    tl?.scrollTrigger?.kill(); tl?.kill();
    gsap.set(todas, { xPercent: -50, yPercent: -50, x: K[0].x, y: K[0].y, opacity: K[0].op, overwrite: true });
    gsap.set(imgs, { rotation: K[0].rot, scale: K[0].sc ?? 1, rotationY: K[0].ry ?? 0, transformPerspective: 900, overwrite: true });
    tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { start: 0, end: K[K.length - 1].s, scrub: 0.5 } });
    for (let i = 0; i < K.length - 1; i++) {
      const a = K[i]; const b = K[i + 1]; const d = b.s - a.s;
      tl.to(todas, { x: b.x, y: b.y, opacity: b.op, duration: d }, a.s);
      tl.to(imgs, { rotation: b.rot, scale: b.sc ?? 1, rotationY: b.ry ?? (a.ry ?? 0), duration: d }, a.s);
    }
  };
  let pend = false;
  ScrollTrigger.addEventListener('refresh', () => { if (pend) return; pend = true; requestAnimationFrame(() => { pend = false; montar(); }); });
  montar();
  return copias;
}

// Texto nunca fica sob a espiral: para cada folha de texto, o contexto de empilhamento mais alto entre ela e a seção
// (exclusive) sobe para z 1 se estiver em z auto/0; sem contexto, a folha sobe (relative + z 1, sem deslocamento).
function criaContexto(cs) {
  return (cs.position !== 'static' && cs.zIndex !== 'auto') || cs.isolation === 'isolate' || cs.opacity !== '1'
    || cs.transform !== 'none' || cs.willChange.includes('transform') || cs.willChange.includes('opacity');
}
function acimaDaEspiral(sec) {
  const folhas = 'h1,h2,h3,h4,p,li,dt,dd,a,button,label,span,figcaption,blockquote,small,strong,em,img:not(.espiral-fixa img),video,figure';
  sec.querySelectorAll(folhas).forEach((e) => {
    if (e.closest('.espiral-fixa')) return;
    if (!/^(IMG|VIDEO|FIGURE)$/.test(e.tagName) && (!e.textContent.trim() || e.children.length)) return;
    let topo = null;
    for (let n = e; n && n !== sec; n = n.parentElement) { if (criaContexto(getComputedStyle(n))) topo = n; }
    const alvo = topo || e;
    const cs = getComputedStyle(alvo);
    if (cs.position === 'fixed' || cs.position === 'sticky') return;
    const z = cs.zIndex === 'auto' ? 0 : parseInt(cs.zIndex, 10);
    if (z !== 0) return; // negativos (fundos/texturas) ficam abaixo; positivos já estão acima
    if (cs.position === 'static') alvo.style.position = 'relative';
    alvo.style.zIndex = '1';
  });
}
