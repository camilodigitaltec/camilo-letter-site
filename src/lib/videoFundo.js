// Fatia H: vídeo de fundo/objeto (modelo "vídeo colossal" do site EKKO). Toca uma tela antes de entrar, pausa ao sair.
// Movimento reduzido: não toca nada (fica o poster). Sem filter/blend: só o próprio <video>.
import { reducedMotion } from './smooth.js';

export function videoFundo(v) {
  if (!v) return;
  if (reducedMotion) { v.removeAttribute('autoplay'); v.pause(); return; }
  v.muted = true;
  const tocar = () => { const p = v.play(); if (p) p.catch(() => {}); };
  new IntersectionObserver(([e]) => { if (e.isIntersecting) tocar(); else v.pause(); }, { rootMargin: '100% 0px' }).observe(v);
}

// <video> sem controles, decorativo.
export const videoTag = (cls, src, poster, { depth, mp4, w, h } = {}) => `<video class="${cls}" muted loop playsinline preload="auto" poster="${poster}"${w ? ` width="${w}" height="${h}"` : ''} aria-hidden="true" tabindex="-1" disablepictureinpicture${depth ? ` data-depth="${depth}"` : ''}><source src="${src}" type="video/webm">${mp4 ? `<source src="${mp4}" type="video/mp4">` : ''}</video>`;
