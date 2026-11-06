# Home (Fase 4)

A raiz agora é uma home Vite (vanilla) + GSAP + Lenis. Comandos (sem `cd`, a partir da raiz do Camilo Base):

    npm --prefix "Camilo Letter - Pessoal/03 - Site Camilo Letter/site" install
    npm --prefix "Camilo Letter - Pessoal/03 - Site Camilo Letter/site" run dev      # http://localhost:5191/
    npm --prefix "Camilo Letter - Pessoal/03 - Site Camilo Letter/site" run build    # gera dist/
    npm --prefix "Camilo Letter - Pessoal/03 - Site Camilo Letter/site" run preview  # serve dist/ em :5191

- Só `index.html` + `src/` entram no bundle (saída em `dist/_home/`). Mídia em `public/img/` vai para `dist/img/`.
- **/orcamento e /privacidade continuam estáticos**: `orcamento/`, `privacidade/` e `assets/` não passam pelo Vite; o plugin `copiar-legado-verbatim` (`vite.config.js`) copia as três pastas byte a byte para `dist/` depois do build. Conferir com `_backup/pre-fase4/md5-legado.txt`.
- Vercel: `vercel.json` tem `buildCommand: npm run build` e `outputDirectory: dist`; CSP com `connect-src` + frankfurter (câmbio do shop). `.vercelignore` exclui `node_modules`, `dist`, `qa`.
- Idioma: PT padrão, `?lang=en` ou botão PT/EN (memória em `localStorage['cl-lang']`). Textos em `src/lib/i18n.js`.
- Datas: `src/data/datas.json`; "próxima parada" calculada pelo dia em Europe/Berlin. Em localhost, `?hoje=AAAA-MM-DD` simula outra data (QA).
- Seções: `src/sections/<Nome>/index.js` (`mount()` + `init(el)`) + CSS próprio; ordem e pontos de montagem em `src/main.js`.
- Provisórios: `A-SUBSTITUIR.md`.

---

# Site Camilo Letter - formulario /orcamento (Fase 3)

Site estatico: HTML, CSS e JS puros. Sem npm, sem framework, sem build.

## Abrir local
    python -m http.server 8080 --directory "<esta pasta>"
Abrir http://localhost:8080/orcamento/ . Com `WEBHOOK_URL` placeholder o site fica em MODO TESTE (faixa "MODO TESTE · nada sera enviado"): nada sai do navegador e o payload aparece na tela final.

Parametros: `?lang=pt|en`, `?teste=1` (so em localhost/127.0.0.1/*.vercel.app; marca teste:true), `?webhook=<url>` e `?estimativa=1` (so em localhost/127.0.0.1). Nome comecando com "TESTE " tambem marca teste:true.

## Ligar de verdade (so em `assets/config.js`)
- `WEBHOOK_URL`: URL do webhook do n8n.
- `SUPABASE_URL` e `SUPABASE_ANON_KEY`: a chave anon (publica por desenho; a seguranca esta nas regras do bucket `cl-midia`, anon so INSERT). Nunca colocar service role.
- `INSTAGRAM_URL`: opcional.
- Se o formulario nao mandar o upload (Supabase placeholder), os caminhos sao simulados e nenhuma imagem sai.

## CSP (vercel.json)
Hoje: `connect-src 'self' https://*.supabase.co`. **O envio ao webhook do n8n fica BLOQUEADO pelo navegador enquanto o dominio do webhook nao estiver em `connect-src`.**
Quando a URL do webhook for colada em `assets/config.js`, no mesmo passo editar `vercel.json` (chave `Content-Security-Policy`, trecho `connect-src`) e acrescentar so a ORIGEM (esquema + dominio, sem caminho):

    connect-src 'self' https://*.supabase.co [A CARREGAR: origem do webhook, ex.: https://<dominio-do-n8n>]

O dominio real NAO esta definido (e [A CARREGAR]); nao inventar. Se o n8n for da nuvem do n8n ou proprio, a origem e o que vem antes de `/webhook/...` na URL. Depois, novo deploy. Sem isso o formulario mostra a mensagem de erro de rede no envio. (JSON nao aceita comentario; por isso a instrucao fica aqui e nao no vercel.json.)
Fontes: Google Fonts ja liberadas (style-src + font-src).

## Deploy (.vercelignore)
`.vercelignore` impede subir `.env*` (inclui `.env.local`, que deve ficar vazio), `.vercel` e este `LEIA-ME.md`. Deploy so de preview (`vercel deploy`, sem `--prod`).

## Contrato
Payload `cl-lead/1` conforme BLUEPRINT secoes 2 e 6. Upload: JPEG (<= 5 MB, lado <= 2000 px) em `leads/<lead_id>/{referencias|local}/{1-4}.jpg`, bucket privado. HEIC que o navegador nao decodifica pede JPG ou PNG.

## Pendencias (A CONFIRMAR)
Texto da politica de privacidade, tabela de estimativa (nao exibida ao cliente), link do Instagram, dominio do webhook.
