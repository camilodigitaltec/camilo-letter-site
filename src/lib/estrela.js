// Estrela de 8 pontas em SVG com gradiente chrome (fallback dos assets flow-01 / flow-03).
let n = 0;
export function estrelaSVG(cls = '') {
  const id = `cg${++n}`;
  const pts = [];
  for (let i = 0; i < 16; i++) {
    const a = (i * Math.PI) / 8 - Math.PI / 2;
    const r = i % 2 ? 17 : 48;
    pts.push(`${(50 + r * Math.cos(a)).toFixed(2)},${(50 + r * Math.sin(a)).toFixed(2)}`);
  }
  return `<svg class="${cls}" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
    <defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#DADADA"/><stop offset=".38" stop-color="#5B5B5B"/><stop offset=".52" stop-color="#F2F2F2"/>
      <stop offset=".7" stop-color="#9A9A9A"/><stop offset="1" stop-color="#5B5B5B"/></linearGradient></defs>
    <polygon points="${pts.join(' ')}" fill="url(#${id})" stroke="#DADADA" stroke-width=".6"/>
    <circle cx="50" cy="50" r="5" fill="#050505" stroke="#DADADA" stroke-width=".8"/></svg>`;
}
