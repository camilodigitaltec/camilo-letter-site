import './loader.css';
import { lenis, reducedMotion, ScrollTrigger } from '../../lib/smooth.js';

// Overlay de carregamento. Progresso real: fontes (document.fonts.ready) + imagens do hero decodificadas.
// Fatia J (v2): fundo = vídeo loader-estrela-anel (fundo preto próprio, sem alpha) em tela cheia.
// Fica pelo menos 4,5 s ou até o vídeo chegar a 9 s (explosão em estrelas), o que vier primeiro, e só
// depois do carregamento real. Movimento reduzido: poster (quadro 9,5 s) por 1 s e some.
const MIN_MS = 1800; const ALVO_S = 2.0; const TETO_MS = 4000; // 03/11 (Camilo): só os 2,2 s finais do vídeo (explosão); loader curto
export function iniciar() {
  window.__loader = { done: false };
  const lang = (new URLSearchParams(location.search).get('lang') || localStorage.getItem('cl-lang') || 'pt') === 'en' ? 'en' : 'pt';
  const rot = lang === 'en' ? 'Loading' : 'Carregando';
  const el = document.createElement('div');
  el.className = 'loader';
  el.setAttribute('role', 'status');
  el.setAttribute('aria-live', 'polite');
  el.innerHTML = (reducedMotion
    ? '<img class="loader__vid" src="/img/loader-estrela-anel-poster.webp" alt="" aria-hidden="true" decoding="async">'
    : '<video class="loader__vid" autoplay muted playsinline preload="auto" tabindex="-1" aria-hidden="true" disablepictureinpicture poster="/img/loader-estrela-anel-poster.webp"><source src="/video/loader-estrela-anel.webm" type="video/webm"><source src="/video/loader-estrela-anel.mp4" type="video/mp4"></video>')
    + `<div class="loader__ui"><p class="cap loader__txt">${rot}</p>
    <div class="loader__barra" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" aria-label="${rot}"><i></i></div></div>`;
  document.body.append(el);
  lenis?.stop();

  const vid = el.querySelector('video');
  const barra = el.querySelector('.loader__barra');
  let total = 1; let feitos = 0;
  const passo = () => {
    feitos++;
    const p = Math.min(1, feitos / total);
    barra.firstElementChild.style.transform = `scaleX(${p})`;
    barra.setAttribute('aria-valuenow', String(Math.round(p * 100)));
  };

  let fim = false;
  const terminar = () => {
    if (fim) return;
    fim = true;
    const remover = () => { vid?.pause(); el.remove(); lenis?.start(); window.__loader = { done: true }; ScrollTrigger.refresh(); };
    el.classList.add('is-saindo');
    setTimeout(remover, reducedMotion ? 0 : 500);
  };
  // Tempo cênico: até o vídeo chegar a 9 s.
  const cena = new Promise((ok) => {
    if (reducedMotion) { setTimeout(ok, 1000); return; }
    // Leitura adotada (fatia J): espera o vídeo chegar a 9 s (a explosão é o ponto alto); 4,5 s vale como saída
    // quando o vídeo não toca (erro, autoplay barrado, rede lenta: sem avanço em 1,5 s). Teto de 12 s.
    setTimeout(ok, TETO_MS);
    if (!vid) { setTimeout(ok, MIN_MS); return; }
    vid.addEventListener('error', () => setTimeout(ok, MIN_MS), true);
    setTimeout(() => { if (vid.paused || vid.currentTime < 0.2) setTimeout(ok, 300); }, 1500);
    vid.addEventListener('timeupdate', () => { if (vid.currentTime >= ALVO_S) ok(); });
  });

  setTimeout(() => {
    const imgs = [...document.querySelectorAll('.hero img')];
    total = 1 + imgs.length;
    const tarefas = [
      document.fonts ? document.fonts.ready.then(passo) : Promise.resolve(passo()),
      ...imgs.map((img) => (img.decode ? img.decode() : Promise.resolve()).catch(() => {}).then(passo)),
    ];
    const real = Promise.race([Promise.all(tarefas), new Promise((r) => setTimeout(r, 8000))]);
    Promise.all([real, cena]).then(terminar);
  }, 0);
}
