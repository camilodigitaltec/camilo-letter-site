# QA integrado FINAL v3 - Camilo Letter (somente leitura)
Build em localhost:5197, Playwright channel chrome headless. Dados brutos: a.json, b.json, c.json, d.json. Scripts: a.mjs, b.mjs, c.mjs, d.mjs, e.mjs.

## Resultado
| # | Item | Resultado | Evidência |
|---|---|---|---|
| 1a | Zero erro de console / pageerror / request >= 400 | PASSOU | `/` e `/shop/` x PT/EN x 1440/390 = 8 combinações, 0 erros em todas |
| 1b | Sem rolagem horizontal 390 e 1440 | PASSOU | scrollWidth == clientWidth (1440 e 390) nas 8 combinações |
| 1c | Ordem das seções, altura > 0, sem #temet-nosce | PASSOU | topo, datas, orcamento, quem-sou, sessoes, portfolio, shop; 1440: 828/1975/1191/996/2632/3560/1362; #temet-nosce ausente |
| 2 | Loader some em <= 4 s + `__loader.done` | PASSOU | 3,27 / 3,25 / 3,14 s (3 medições), done=true, .loader removido do DOM. Prints loader-0.5s.png e loader-1.8s.png |
| 3a | fps por seção (melhor de 2) e página inteira | PASSOU (ressalva) | topo 79,3 · datas 79,3 · orcamento 143,7 · quem-sou 144,2 · sessoes 144,2 · portfolio 140,7 · shop-teaser 72,1 · página inteira 123,9 |
| 3b | Seção mais pesada; medição sem .guia2/.espiral-fixa | INFO | Mais pesada: shop-teaser (72,1; sem guia/espiral 78,8, ou seja, o custo não vem deles). hero 79,3 -> 144,2 e agenda 79,3 -> 144,1 sem guia+espiral: o custo no hero/agenda é da estrela/espiral. Página inteira 123,9 -> 137,5 |
| 4a | Estrela: rotação Z = 0 em 10 amostras | PASSOU | atan2 do matrix de .guia2, .guia2__giro e do vídeo = 0 nas 10 amostras |
| 4b | Estrela para (variação < 2 px) em cada linha da Agenda (5), passo do Orçamento (4), capitular de Sessões (6) + classe no item | PASSOU | variação 0 px em 15/15; is-guia / is-ativo presente no item certo e só nele |
| 4c | Salto máximo <= 120 px | PASSOU | 95 px (portfolio, y=8400) com amostragem de 80 em 80 px após assentar. (A 1ª rodada, a.json/b.json, mostrou 739 px em y=80 no hero: artefato de medir antes de a estrela assentar; d.json refaz) |
| 5a | Espiral gira ao rolar (3 amostras) | PASSOU | rotação muda a cada amostra (ex.: topo 0.91/0.41 -> 0.10/0.99 -> ...) |
| 5b | Espiral visível (opacidade > 0, no viewport) em hero, agenda, quem-sou, sessões | PASSOU | is-on, visibility visible, opacidade 0,9, dentro do viewport nas 4 seções |
| 5c | Nenhum texto coberto por espiral/estrela/vídeo/chrome (elementFromPoint) | FALHOU | 1440: 20 ocorrências (14 espiral, 6 estrela); 390: 32 ocorrências (espiral e estrela). Print: cobertura-espiral-390-agenda.png (espiral sobre "Espanha"/"Holanda"), cobertura-espiral-1440-sessoes.png. Detalhes abaixo |
| 6a | Uma foto só: nenhum src proibido; story-moldura 1x em #quem-sou | PASSOU (ressalva) | 75 mídias, 0 com story-tatuando/prancheta-glitch/camilo-cubo/retrato-camilo/hero-camilo (nem no HTML). story-moldura: 1 `<img>` (600.webp) em #quem-sou, mais 12 usos como background-image (story-moldura.webp, mesma seção); na leitura de "1 vez" por `<img>`, passa |
| 6b | Contraste de textos < 24 px >= 4.5:1 | FALHOU | Reprovados reais abaixo (vermelho #e0261c sobre #0c0c0d = 4,16-4,18; texto escuro sobre vermelho = 4,18) |
| 6c | Shop: chips filtram | PASSOU | Tudo 8, Prints 2, Telas 2, Quadros 2, Roupas 2 |
| 6d | Shop: diálogo Esc e foco | PASSOU | abre, Esc fecha, foco volta ao botão de origem (ro01); Tab dentro do diálogo cicla (x -> CTA "Pedir pelo formulário") |
| 6e | Selo TEMET NOSCE x2 | PASSOU | 2 `.pcard__marca` visíveis em Roupas, 2 no total |
| 6f | Movimento reduzido | PASSOU | 0 erros; loader some em 1,2 s; estrela com matrix identidade e espiral com transform none, iguais em 2 leituras (y 0/900/2000/60%); foto inteira (1 img 425x756, 0 shards, opacidade 1). Print reduzido-quem-sou.png |
| 6g | Teclado: Tab chega ao CTA do hero, chips, diálogo com foco visível | PASSOU (ressalva) | CTA do hero no 10º Tab com outline 2 px + glow; chips e botões `.pcard__open` com outline vermelho 2 px; no diálogo aberto por teclado, foco no × e depois no CTA com outline visível. Ressalva: diálogo aberto por clique de mouse mostra outline none no × (focus-visible, esperado) |

## Detalhe do 5c (cobertura)
- Espiral (`.espiral-fixa img`, z 0) fica ACIMA de textos que ficaram com `position: static` / `z-index: auto`: `span.row__dt`, `p.row__city`, `p.row__n`, `span.hero__d`, `p.datas__note` (agenda e hero no mobile), `h3.ses__t`, `p.ses__p`, `span.ses__num`, `span.dropcap` (sessões/quem-sou), `span.pf__nw`, `p.pf__cap1` (portfólio, 1440 e 390). A rotina de espiral.js que eleva as "folhas" (z-index 1) não alcançou esses elementos.
- Estrela (`.guia2`, z 35 no trecho "frente"): cruza por cima de `span.pf__chip-n/-t`, `h3.pcard__name`, `p.pcard__cat` em portfólio/shop (1440 y~7560, 7920, 11880; 390 y~7774, 11154), ou seja, no trânsito entre paradas e nas paradas do portfólio/shop.
- Vídeo: no pente fino anterior (b.json) apareceu `video` sobre `textPath` do anel e `.ex-seal` em y~10550 (390), tratado como a estrela (guia) na rodada d.json.
- Parte dos casos são placeholders/selos EXEMPLO ("[A CARREGAR]"), mas há texto real.

## Correções sugeridas (por gravidade)
**Alta**
1. Espiral sobre texto (mobile, agenda/hero/sessões/portfólio). `src/lib/espiral.js` (laço `folhas`, linhas ~40-55) / `src/lib/espiral.css` (`.espiral-fixa`). Garantir que todo texto folha ganhe contexto acima da espiral: incluir `.row__*`, `.hero__d`, `.datas__note`, `.ses__*`, `.dropcap`, `.pf__nw`, `.pf__cap1` (rodar de novo após render tardio/idioma/filtros, ou dar `position:relative; z-index:1` direto no CSS dessas classes). Alternativa: reduzir opacidade da espiral em < 1024 px ou ancorá-la fora da coluna de texto.
2. Estrela sobre texto no portfólio/shop-teaser. `src/lib/guia.js` (trecho portfólio/shop, camada "frente") e `src/lib/guia.css` (`.guia2 { z-index: 35 }`): descer para camada "meio" ou esconder (opacity 0) fora de Agenda/Orçamento/Sessões, ou desviar do eixo do texto.
**Média**
3. Contraste vermelho sobre quase preto (4,16-4,18, mínimo 4,5): `.nav__brand span` (11 px), `.nav a` (Datas/Sessões/Portfólio), `.hero__kicker span` (3,94), `.cap span` do Orçamento (Formulário 3,95, Resposta, Sinal, Data; no mobile 2,71-3,47, possivelmente captado em fade). Clarear o vermelho de texto pequeno (ex.: token `--cl-blood` -> variante ~#ec3a2f; verificar com validador) ou aumentar o corpo para >= 24 px.
4. Texto quase preto sobre vermelho = 4,18: `.lang button` ativo e `.pf__chip` ativo (`.pf__chip-t`, 13 px). Usar fundo levemente mais claro ou texto #000.
**Baixa**
5. Falso positivo conhecido: `.cl-button__text` ("Peça seu orçamento", "Orçamento", "Quote") reporta 1,0 porque o fundo é gradiente/pseudo-elemento; conferir à vista (texto escuro sobre vermelho, ~4,2 como o resto).
6. fps: hero/agenda caem de 144 para ~79 com guia+espiral ativos (em 144 Hz; ainda acima de 60). Reduzir custo da espiral (hero/agenda) se quiser margem em GPU integrada; shop-teaser ~72 fps independe delas (investigar vídeo/filter na seção).
7. story-moldura aparece também como `background-image` em 12 elementos de #quem-sou; se a regra for "no máximo 1 referência", consolidar.

## Prints
home-{1440,390}-{pt,en}-full.png · shop-{1440,390}-{pt,en}-full.png · sec-{hero,agenda,orcamento,orcamento-hover,quem-sou,sessoes,portfolio,shop-teaser,rodape}.png · loader-0.5s.png · loader-1.8s.png · reduzido-quem-sou.png · cobertura-espiral-*.png
