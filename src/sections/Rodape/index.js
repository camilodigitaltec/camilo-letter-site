import './rodape.css';
import { orn } from '../../lib/ornaments.js';
import { ctaHref } from '../../lib/i18n.js';
import { videoFundo, videoTag } from '../../lib/videoFundo.js';

// Rodapé · DESIGN §5.9
export function mount() {
  const el = document.createElement('footer');
  el.className = 'rodape';
  el.dataset.section = 'rodape';
  el.innerHTML = `
    ${videoTag('rodape__video', '/video/tex-rodape.webm', '/img/tex-rodape-poster.webp', { mp4: '/video/tex-rodape.mp4', w: 1280, h: 720 })}
    <span class="rodape__veu" aria-hidden="true"></span>
    <div class="container">
      <span class="rule2" aria-hidden="true"></span>
      <div class="rodape__in">
        <span class="rodape__escw">${videoTag('rodape__esc rodape__esc--objeto', '/video/rodape-objeto.webm', '/img/rodape-objeto-poster.webp', { mp4: '/video/rodape-objeto.mp4', w: 405, h: 720 })}</span>
        <div class="rodape__a">
          <p class="rodape__wm">${orn('orbit')}<span class="gothic rodape__wmt"><span>Camilo Letter</span></span>${orn('orbit')}</p>
          <p class="rodape__tag">Dark Ornamental × Dark Letter</p>
        </div>
        <nav class="rodape__b" data-i18n-aria="foot.aria">
          <ul>
            <li><a class="tlink" href="https://instagram.com/camilo.letter" target="_blank" rel="noopener" data-i18n="foot.insta"></a></li>
            <li><a class="tlink" data-cta href="${ctaHref()}" data-i18n="foot.orc"></a></li>
            <li><a class="tlink" href="/privacidade/" data-i18n="foot.priv"></a></li>
          </ul>
        </nav>
        <div class="rodape__c">
          <p class="rodape__copy" data-i18n="foot.copy"></p>
          <p class="rodape__sign" data-i18n="foot.sign"></p>
        </div>
      </div>
    </div>`;
  return el;
}

export function init(el) { videoFundo(el.querySelector('.rodape__video')); videoFundo(el.querySelector('.rodape__esc')); }
