// 04/11 (Camilo, voz): divisores de página com vídeo alpha. Dois usos: o anel "Dark Lettering" (saiu do hero) entre a
// Agenda e o Orçamento, e a logo chrome girando (saiu de trás do Portfólio) logo antes do Portfólio.
// Faixa full-bleed em void, filetes vermelhos em cima e embaixo, vídeo centrado (toca uma tela antes, pausa ao sair).
import './divisor.css';
import { videoFundo, videoTag } from '../../lib/videoFundo.js';

export function divisor({ id, cls, video, mp4, poster, w, h }) {
  return {
    mount() {
      const el = document.createElement('section');
      el.className = `divisor ${cls}`;
      el.id = id;
      el.dataset.section = id;
      el.setAttribute('aria-hidden', 'true');
      el.innerHTML = `
        <span class="divisor__rule divisor__rule--t"></span>
        <div class="divisor__in">${videoTag('divisor__video', video, poster, { mp4, w, h })}</div>
        <span class="divisor__rule divisor__rule--b"></span>`;
      return el;
    },
    init(el) { videoFundo(el.querySelector('video')); },
  };
}
