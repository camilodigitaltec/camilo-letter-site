// Kit de microtipografia editorial (SINNER) · REPAGINACAO-v2 §2. Estilos em src/styles/editorial.css.
// Tudo decorativo é aria-hidden; o verbete é texto real (lido pelo leitor de tela).

/** Cruzes "+" vermelhas 12 px nos 4 cantos da seção (a seção precisa ser position: relative). */
export function cantos(el) {
  const c = document.createElement('div');
  c.className = 'ed-cantos';
  c.setAttribute('aria-hidden', 'true');
  c.innerHTML = ['tl', 'tr', 'bl', 'br'].map((k) => `<i class="ed-cruz ed-cruz--${k}"></i>`).join('');
  el.append(c);
  return c;
}

/** Verbete de dicionário. Valores aceitam HTML (ex.: span com data-i18n). Retorna string. */
export function verbete({ termo, fonetica = '', classe = '', definicao = '', lang } = {}) {
  return `<div class="verbete">
    <p class="verbete__termo"${lang ? ` lang="${lang}"` : ''}>${termo}</p>
    ${fonetica || classe ? `<p class="verbete__fon">${fonetica ? `<span aria-hidden="true">${fonetica}</span>` : ''}${classe ? `<span class="verbete__classe">${classe}</span>` : ''}</p>` : ''}
    ${definicao ? `<p class="verbete__def">${definicao}</p>` : ''}
  </div>`;
}

/** Palavra gigante vazada atrás da seção (aria-hidden). */
export const vazada = (palavra, cls = '') => `<span class="vazada ${cls}" aria-hidden="true">${palavra}</span>`;

/** Link com seta-e-linha vermelha apontando para o CTA. */
export const setaLinha = (inner, attrs = '') => `<a class="tlink seta-linha" ${attrs}>${inner}</a>`;
