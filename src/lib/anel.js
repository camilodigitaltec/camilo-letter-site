// Anel de letras 3D v2 (REPAGINACAO-v2 §2 "Anel"): 1 span por caractere em rotateY(i*360/N) translateZ(raio),
// container preserve-3d girando por gsap.ticker. Raio e corpo em unidades CSS (vw/clamp): acompanham o resize sem JS.
// Cada letra = 3 camadas: span vermelho + cópia branca deslocada 1 px (aberração) + glow por text-shadow (3 níveis).
// Gira para a ESQUERDA (a face da frente corre em ordem de leitura). Sem WebGL, sem filter.
// Pausa fora da tela; parado em movimento reduzido. Ângulo vem do relógio do ticker: duas cópias ficam sincronizadas.
import { gsap, reducedMotion } from './smooth.js';

export function criarAnel(texto, { raio = '44vw', fontSize = 'clamp(32px, 5.2vw, 88px)', segundosPorVolta = 24, inclinacao = -12, face = 'ambas', leve = false } = {}) {
  const chars = [...texto].slice(0, 48);
  const N = chars.length;
  const root = document.createElement('div');
  root.className = `anel${leve ? ' anel--leve' : ''}`;
  root.setAttribute('aria-hidden', 'true');
  root.style.cssText = `--anel-r:${raio};--anel-fs:${fontSize};`;
  const giro = document.createElement('div');
  giro.className = 'anel__giro';
  giro.style.transform = `rotateX(${inclinacao}deg)`;
  const roda = document.createElement('div');
  roda.className = 'anel__roda';
  roda.innerHTML = chars.map((c, i) => {
    const ch = c === ' ' ? '&nbsp;' : c;
    return `<span class="anel__l${face === 'frente' ? ' anel__f' : ''}" style="transform:rotateY(${((i * 360) / N).toFixed(3)}deg) translateZ(var(--anel-r))"><i class="anel__ab">${ch}</i>${ch}</span>`;
  }).join('');
  giro.append(roda);
  root.append(giro);

  const set = (a) => { roda.style.transform = `rotateY(${a}deg)`; };
  set(-12);
  if (reducedMotion) return root;
  const vel = 360 / segundosPorVolta;
  let visivel = false;
  const tick = (t) => set(-((t * vel) % 360)); // ângulo decrescente = gira para a esquerda
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting === visivel) return;
    visivel = e.isIntersecting;
    if (visivel) gsap.ticker.add(tick); else gsap.ticker.remove(tick);
  }, { rootMargin: '200px' }).observe(root.closest('section') || root);
  return root;
}
