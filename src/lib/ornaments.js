// Ornamentos do DS (06 - Design System/ornamentos) em sprite SVG inline, cor = currentColor.
const SPRITE = `<svg width="0" height="0" class="sr-only" aria-hidden="true" focusable="false">
<symbol id="o-star" viewBox="-50 -50 100 100"><path d="M0-48C3-14 14-3 48 0 14 3 3 14 0 48-3 14-14 3-48 0-14-3-3-14 0-48Z" fill="currentColor"/></symbol>
<symbol id="o-orbit" viewBox="-50 -50 100 100"><path d="M0-30C2-9 9-2 30 0 9 2 2 9 0 30-2 9-9 2-30 0-9-2-2-9 0-30Z" fill="currentColor"/><ellipse rx="46" ry="17" transform="rotate(-28)" fill="none" stroke="currentColor" stroke-width="3.5"/></symbol>
<symbol id="o-compass" viewBox="-50 -50 100 100"><path d="M0-48 5-5 48 0 5 5 0 48-5 5-48 0-5-5Z" fill="currentColor"/><circle r="13" fill="none" stroke="currentColor" stroke-width="4"/></symbol>
<symbol id="o-filete-estrela" viewBox="0 0 400 30"><path d="M0 15H178M222 15H400" stroke="currentColor" stroke-width="1.5" fill="none"/><path d="M0-48C3-14 14-3 48 0 14 3 3 14 0 48-3 14-14 3-48 0-14-3-3-14 0-48Z" transform="translate(200 15) scale(.28)" fill="currentColor"/></symbol>
<symbol id="o-cross" viewBox="-50 -50 100 100"><path d="M-5-48h10v30h30v10h-30v54h-10v-54h-30v-10h30z" fill="currentColor"/></symbol>
<symbol id="o-filete-cruz-orbita" viewBox="0 0 820 40"><path d="M-5-48h10v30h30v10h-30v54h-10v-54h-30v-10h30z" transform="translate(16 22) scale(.32)" fill="currentColor"/><path d="M44 20H380M440 20H776" stroke="currentColor" stroke-width="2" fill="none"/><g transform="translate(410 20) scale(.4)"><path d="M0-30C2-9 9-2 30 0 9 2 2 9 0 30-2 9-9 2-30 0-9-2-2-9 0-30Z" fill="currentColor"/><ellipse rx="46" ry="17" transform="rotate(-28)" fill="none" stroke="currentColor" stroke-width="3.5"/></g><path d="M-5-48h10v30h30v10h-30v54h-10v-54h-30v-10h30z" transform="translate(804 22) scale(.32)" fill="currentColor"/></symbol>
</svg>`;

export function mountSprite() {
  if (document.getElementById('o-star')) return;
  document.body.insertAdjacentHTML('afterbegin', SPRITE);
}

export const orn = (id, cls = '') => `<span class="orn ${cls}" aria-hidden="true"><svg focusable="false"><use href="#o-${id}"/></svg></span>`;

let selos = 0;
// Selo circular (DS selo.svg): texto em círculo + arco ao centro. Sombra = span circular atrás (nunca filter).
export function seal(texto, cls = '') {
  const id = `selo-${++selos}`;
  return `<div class="seal ${cls}" aria-hidden="true"><span class="seal__sh"></span><svg viewBox="-100 -100 200 200" focusable="false"><defs><path id="${id}" d="M0,-80 a80,80 0 1,1 -0.01,0"/></defs><circle r="99" fill="#EBE8E0" stroke="#0D0C0B" stroke-width="3"/><circle r="64" fill="none" stroke="#0D0C0B" stroke-width="1.5"/><circle r="95" fill="none" stroke="#0D0C0B" stroke-width="1"/><text font-family="'Bodoni Moda', Didot, Georgia, serif" font-weight="700" font-size="13" fill="#0D0C0B"><textPath href="#${id}" textLength="498" lengthAdjust="spacing">${texto}</textPath></text><image href="/img/arco-gotico-660.webp" x="-34" y="-58" width="68" height="117"/></svg></div>`;
}
