// Estrela-guia v2-K (REPAGINACAO-v2, veredito 03/11): vídeo estrela-guia.webm (turntable no eixo vertical), position:fixed,
// percorre a home por um MotionPath ligado ao scroll (scrub 0.6, ease none). SEM rotação no Z: sempre em pé, ponta para cima.
// Coreografia: hero (canto sup. direito → altura do CTA) · Agenda: para em CADA linha (.row, classe is-guia) · Orçamento: 4 passos
// (is-ativo) · Quem sou: cruza atrás do retrato e para ao lado do verbete · Sessões: para em cada capitular I–VI (.ses__card.is-guia)
// · Portfólio: desliza pela borda da grade sem parar · Shop: para atrás do 1º cartão · Rodapé: sai pela borda direita.
// Parada = trecho de rolagem sem movimento (max(ESPERA, 12% do trecho)). Camada por trecho (fundo/meio/frente).
// Movimento reduzido: imagem parada ao lado do item ativo (sem MotionPath). QA: window.__guia = { x, y, trecho, item }.
import './guia.css';
import { gsap, ScrollTrigger, reducedMotion } from './smooth.js';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';

gsap.registerPlugin(MotionPathPlugin);
const VID = '/video/estrela-guia.webm';
const ESPERA = 330; // px de rolagem parada em cada item (mínimo; vira 12% do trecho se o trecho for maior)
const VIAGEM = 70;
const VMAX = 1.1; // px de tela por px de rolagem (teto: nunca "pula") // px de rolagem mínimos de deslocamento entre dois itens vizinhos

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const cel = () => window.innerWidth < 1024;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

// grupos de parada: seletor dos itens, elemento de referência para x (borda esquerda), trecho, camada, escala, classe ativa
// 04/11 15h30 (Camilo, voz): lado de cada parada — Agenda à DIREITA do nome do país, Orçamento à DIREITA dos cards
// (a espiral ocupa a esquerda lá), Sessões à ESQUERDA dos cards.
const GRUPOS = {
  agenda: { itens: '#datas .dl > .row', ref: '.row__p span', lado: 'direita', nome: 'agenda', camada: 'frente', escala: 1, classe: 'is-guia' },
  orcamento: { itens: '#orcamento .orc__passo', ref: null, lado: 'direita', nome: 'orcamento', camada: 'frente', escala: 0.95, classe: 'is-ativo' },
  // 07/11 (Camilo): a estrela-guia não para nas Sessões (lá só o CYBER-09 fica na tela).
};

export function iniciarGuia() {
  if (!$('#topo')) return;
  const g = document.createElement('div');
  g.className = 'guia2';
  g.setAttribute('aria-hidden', 'true');
  g.innerHTML = reducedMotion
    ? `<div class="guia2__giro"><img src="/img/cyber/estrela.webp" width="320" height="320" alt="" decoding="async"></div>`
    : `<div class="guia2__giro"><video src="${VID}" autoplay muted loop playsinline preload="auto" width="480" height="480" tabindex="-1" disablepictureinpicture></video></div>`;
  (document.getElementById('app') || document.body).append(g);
  const giro = g.firstElementChild;
  gsap.set([g, giro], { rotation: 0, rotationZ: 0, skewX: 0, skewY: 0 });
  document.documentElement.classList.add('guia-on');
  const estado = { x: 0, y: 0, trecho: 'hero', item: null };
  window.__guia = estado;

  const xItem = (el, ref, lado) => {
    if (cel()) return window.innerWidth - 40; // celular: margem direita
    const r = ((ref && el.querySelector(ref)) || el).getBoundingClientRect();
    if (lado === 'direita') return Math.min(window.innerWidth - 60, r.right + 62);
    return Math.max(50, r.left - 62);
  };
  let paradas = []; // { el, classe, nome, idx, s0, s1 }
  let marcados = [];
  const marcar = (p) => {
    const alvo = p ? p.el : null;
    marcados.forEach((m) => { if (m.el !== alvo) m.el.classList.remove(m.classe); });
    if (p && !p.el.classList.contains(p.classe)) p.el.classList.add(p.classe);
    marcados = p ? [p] : [];
    estado.item = p ? `${p.nome}-${p.idx + 1}` : null;
  };
  const paradaEm = (y) => {
    let melhor = null; let d = Infinity;
    paradas.forEach((p) => { const c = (p.s0 + p.s1) / 2; const dd = y < p.s0 ? p.s0 - y : y > p.s1 ? y - p.s1 : 0; if (dd < d || (dd === d && Math.abs(c - y) < Math.abs((melhor.s0 + melhor.s1) / 2 - y))) { d = dd; melhor = p; } });
    return d <= VIAGEM ? melhor : null;
  };

  if (reducedMotion) { // estática ao lado do item mais próximo do centro da tela
    const todos = () => Object.values(GRUPOS).flatMap((G) => $$(G.itens).map((el, idx) => ({ el, G, idx })));
    const pos = () => {
      const c = window.innerHeight / 2; let m = null; let d = Infinity;
      todos().forEach((o) => { const r = o.el.getBoundingClientRect(); const dd = Math.abs(r.top + r.height / 2 - c); if (dd < d) { d = dd; m = o; } });
      const ok = m && d < window.innerHeight * 0.3;
      gsap.set(giro, { opacity: ok ? 1 : 0 });
      if (!ok) { marcar(null); return; }
      const r = m.el.getBoundingClientRect(); const x = xItem(m.el, m.G.ref, m.G.lado); const y = r.top + r.height / 2;
      gsap.set(g, { x, y });
      marcar({ el: m.el, classe: m.G.classe, nome: m.G.nome, idx: m.idx });
      Object.assign(estado, { x: Math.round(x), y: Math.round(y), trecho: m.G.nome });
    };
    ScrollTrigger.create({ start: 0, end: 'max', onUpdate: pos, onRefresh: pos });
    return;
  }

  let tl = null; let gatilhos = []; let assinatura = ''; let A = [];
  const ancoras = () => {
    const vw = window.innerWidth; const vh = window.innerHeight; const sy = window.scrollY; const m = cel();
    const L = []; paradas = [];
    const doc = (el) => { const r = el.getBoundingClientRect(); return { top: r.top + sy, bot: r.bottom + sy, cy: r.top + sy + r.height / 2, left: r.left, right: r.right, cx: r.left + r.width / 2, h: r.height }; };
    const push = (p, cy) => {
      const u = L[L.length - 1];
      const ajusta = () => { if (cy != null) p.y = clamp(cy - p.s, vh * 0.12, vh * 0.88); if (u) p.s = Math.max(p.s, u.s + 1, u.s + Math.hypot(p.x - u.x, p.y - u.y) / VMAX); };
      ajusta(); ajusta(); if (cy != null) p.y = clamp(cy - p.s, vh * 0.12, vh * 0.88);
      L.push(p); return p;
    };
    const parar = (pt, s0, h, cy) => { const a = push({ ...pt, s: s0 }, cy); push({ ...a, s: a.s + h }); return a; };
    const xm = (x) => (m ? clamp(x, 40, vw - 40) : x);

    // Hero: canto superior direito ao lado do título → altura do CTA quando o hero sai
    const hero = doc($('#topo')); const h1 = $('#topo .hero__h1'); const cta = $('#topo .hero__cta');
    const tH = h1 ? doc(h1) : { cy: hero.top + vh * 0.25, right: vw * 0.7 };
    const xh = m ? vw - 40 : clamp(tH.right + 40, vw * 0.6, vw - 80);
    // 04/11 (Camilo): a estrela-guia NASCE centrada na estrela do emblema (topo do emblema, ~16 % da altura), na frente
    const emb = $('#topo .hero__emblema');
    const xc = m ? vw / 2 : (emb ? doc(emb).cx : vw / 2); // 15h30: desce CENTRALIZADA
    if (emb) { const d = doc(emb); push({ s: 0, x: xc, y: clamp(d.top + d.h * 0.16, vh * 0.06, vh * 0.5), camada: 'frente', escala: 0.8, nome: 'hero' }); }
    else push({ s: 0, x: xc, y: clamp(tH.cy, vh * 0.12, vh * 0.5), camada: 'frente', escala: 0.9, nome: 'hero' });
    // 15h30 (Camilo): para EXATAMENTE ao lado da data da head ("29 OUT – 05 NOV"), em primeiro plano.
    const dataHead = $('#topo [data-hero-d]');
    if (dataHead) {
      const d = doc(dataHead);
      const xd = m ? clamp(d.right + 36, 40, vw - 40) : Math.min(vw - 70, d.right + 58);
      const sd = Math.max(140, d.cy - vh * 0.55);
      parar({ x: xd, y: clamp(d.cy - sd, vh * 0.2, vh * 0.86), camada: 'frente', escala: 0.85, nome: 'hero' }, sd, ESPERA);
    }
    const sSai = Math.max(260, hero.bot - vh * 0.35);
    const yC = cta ? doc(cta).cy - sSai : vh * 0.6;
    push({ s: sSai, x: xc, y: clamp(yC, vh * 0.3, vh * 0.85), camada: 'fundo', escala: 1, nome: 'hero' });

    const grupo = (G) => {
      const els = $$(G.itens); if (!els.length) return;
      const ds = els.map(doc);
      const ideal = ds.map((d) => d.cy - vh / 2);
      // parada centrada no ponto em que o item cruza o meio da tela; itens próximos (passo < ESPERA + VIAGEM) viram
      // "linha de leitura": a estrela fica parada e as linhas passam por ela, uma de cada vez (is-guia troca no meio).
      // coluna única: a estrela não oscila entre itens (à direita usa o maior x, à esquerda o menor)
      const xs = els.map((el) => xItem(el, G.ref, G.lado));
      const xg = G.lado === 'direita' ? Math.max(...xs) : Math.min(...xs);
      els.forEach((el, k) => {
        const p = Math.min(k ? ideal[k] - ideal[k - 1] : Infinity, k < els.length - 1 ? ideal[k + 1] - ideal[k] : Infinity);
        let hw = Number.isFinite(p) ? Math.min(Math.max(ESPERA, p * 0.12) / 2, (p - VIAGEM) / 2) : ESPERA / 2;
        if (hw < 80) hw = Math.max(1, p / 2 - 1);
        const pt = { x: xg, y: vh / 2, camada: G.camada, escala: G.escala, nome: G.nome };
        const a = parar(pt, ideal[k] - hw, 2 * hw); // y fixo no meio da tela: o item cruza a estrela
        paradas.push({ el, classe: G.classe, nome: G.nome, idx: k, s0: a.s, s1: a.s + 2 * hw });
      });
    };
    grupo(GRUPOS.agenda);
    grupo(GRUPOS.orcamento);

    // Quem sou: atrás do retrato (camada meio) → para ao lado do verbete
    const fig = $('#quem-sou .qs__fig'); const txt = $('#quem-sou .qs__txt');
    if (fig) { const d = doc(fig); push({ s: d.cy - vh / 2, x: xm(d.cx), y: vh / 2, camada: 'fundo', escala: 0.9, nome: 'quem-sou' }); }
    // 15h30 (Camilo): "aparece no About Me POR TRÁS da página" — atravessa no fundo, sem parada na frente.
    if (txt) {
      const d = doc(txt); const sc = d.top + 120 - vh * 0.4;
      push({ s: sc, x: xm(m ? vw - 40 : d.cx), y: vh * 0.45, camada: 'fundo', escala: 0.9, nome: 'quem-sou' });
    }

    // Portfólio: borda direita da grade, sem parar
    const grid = $('#portfolio .pf__grid');
    if (grid) {
      const d = doc(grid); const x = m ? vw - 40 : clamp(d.right + 50, 60, vw - 60);
      push({ s: d.top - vh * 0.5, x, y: vh * 0.5, camada: 'fundo', escala: 1, nome: 'portfolio' });
      push({ s: Math.max(d.top - vh * 0.5 + 200, d.bot - vh * 0.5), x, y: vh * 0.55, camada: 'fundo', escala: 1, nome: 'portfolio' });
    }
    // Shop teaser: para atrás do 1º cartão
    const card = $('#shop .pcard');
    if (card) {
      const d = doc(card); const sc = d.cy - vh / 2;
      const pt = { x: xm(d.cx), y: vh / 2, camada: 'fundo', escala: 0.9, nome: 'shop' };
      parar(pt, sc - ESPERA / 2, ESPERA);
    }
    // Rodapé: sai pela borda direita
    const rod = $('[data-section="rodape"]');
    if (rod) { const d = doc(rod); push({ s: d.top - vh * 0.3, x: vw + 120, y: vh * 0.45, camada: 'fundo', escala: 0.85, nome: 'rodape' }); }
    L[0].s = 0;
    return L;
  };

  let atual = '';
  // Volta 1 (10/11): com a lista da Agenda na tela a estrela fica SEMPRE na frente (z 35), inclusive na saída do hero
  // (trecho hero→sSai é 'fundo' e a lista já aparece embaixo). Só a camada muda; rota, escala e vídeo intactos.
  const listaAgenda = () => { const l = document.querySelector('#datas .dl'); if (!l) return false; const r = l.getBoundingClientRect(); return r.bottom > 0 && r.top < window.innerHeight; };
  const camada = (c0, naLista = listaAgenda()) => { const c = naLista ? 'frente' : c0; if (c === atual) return; atual = c; g.classList.toggle('guia2--fundo', c === 'fundo'); g.classList.toggle('guia2--meio', c === 'meio'); };
  const sincronizar = () => {
    const naLista = listaAgenda();
    const y = window.scrollY; let i = 0; while (i < A.length - 2 && A[i + 1].s <= y) i++;
    const b = A[Math.min(i + 1, A.length - 1)]; if (b) { camada(b.camada, naLista); estado.trecho = b.nome; }
    g.classList.toggle('guia2--agenda', estado.trecho === 'agenda' || naLista);
    marcar(paradaEm(y));
  };

  const montar = () => {
    A = ancoras(); window.__guiaRota = A.map((p) => [Math.round(p.s), Math.round(p.x), Math.round(p.y), p.nome]);
    const sig = `${window.innerWidth}x${window.innerHeight}|` + A.map((p) => `${Math.round(p.s)}:${Math.round(p.x)}:${Math.round(p.y)}`).join('|');
    if (sig === assinatura) return;
    assinatura = sig;
    tl?.scrollTrigger?.kill(); tl?.kill(); gatilhos.forEach((t) => t.kill()); gatilhos = [];
    gsap.set(g, { x: A[0].x, y: A[0].y, rotation: 0, overwrite: true }); gsap.set(giro, { scale: A[0].escala, opacity: 1, rotation: 0 });
    camada(A[0].camada);
    tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { start: 0, end: A[A.length - 1].s, scrub: 0.6 } });
    for (let i = 0; i < A.length - 1; i++) {
      const a = A[i]; const b = A[i + 1]; const d = b.s - a.s; const t0 = a.s;
      const dist = Math.hypot(b.x - a.x, b.y - a.y);
      if (a.nome === b.nome || dist < 240) tl.to(g, { x: b.x, y: b.y, duration: d }, t0); // parada ou reta (velocidade constante)
      else {
        const mx = (a.x + b.x) / 2; const my = (a.y + b.y) / 2; const k = (i % 2 ? 1 : -1) * 0.12;
        tl.to(g, { motionPath: { path: [{ x: a.x, y: a.y }, { x: mx - (b.y - a.y) * k, y: my + (b.x - a.x) * k }, { x: b.x, y: b.y }], curviness: 1.2 }, duration: d }, t0);
      }
      tl.to(giro, { scale: b.escala, duration: d }, t0);
      const lay = b.camada; const nomeT = b.nome;
      gatilhos.push(ScrollTrigger.create({ start: a.s, end: b.s, onToggle: (s) => { if (s.isActive) { camada(lay); estado.trecho = nomeT; } } }));
    }
  };

  let pend = false;
  ScrollTrigger.addEventListener('refresh', () => { if (pend) return; pend = true; requestAnimationFrame(() => { pend = false; montar(); sincronizar(); }); });
  montar(); sincronizar();

  let ultimoY = -1;
  gsap.ticker.add(() => {
    if (window.scrollY !== ultimoY) { ultimoY = window.scrollY; sincronizar(); }
    estado.x = Math.round(gsap.getProperty(g, 'x')); estado.y = Math.round(gsap.getProperty(g, 'y'));
  });
}
