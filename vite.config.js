import { defineConfig } from 'vite';
import { cpSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = dirname(fileURLToPath(import.meta.url));

// /orcamento, /privacidade e /assets são o site estático da Fase 3: não passam pelo bundle.
// Depois do build são copiados byte a byte para dist/ (o QA confere o md5 com _backup/pre-fase4/md5-legado.txt).
const LEGADO = ['orcamento', 'privacidade', 'assets'];

function copiarLegado() {
  let saida = 'dist';
  return {
    name: 'copiar-legado-verbatim',
    apply: 'build',
    configResolved(cfg) { saida = cfg.build.outDir; },
    closeBundle() {
      for (const pasta of LEGADO) {
        const origem = resolve(raiz, pasta);
        if (!existsSync(origem)) throw new Error(`pasta legada ausente: ${pasta}`);
        cpSync(origem, resolve(raiz, saida, pasta), { recursive: true, force: true });
      }
    },
  };
}

export default defineConfig({
  root: raiz,
  publicDir: 'public',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    assetsDir: '_home',
    rollupOptions: { input: { home: resolve(raiz, 'index.html'), shop: resolve(raiz, 'shop/index.html') } },
  },
  server: { port: 5191, strictPort: true },
  preview: { port: 5191, strictPort: true },
  plugins: [copiarLegado()],
});
