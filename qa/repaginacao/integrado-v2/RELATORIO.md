# QA integrado v2 - site Camilo Letter (03/11/2026)

Build novo (`npm run build`) servido em `localhost:5197` (vite preview de dist). Playwright channel `chrome`, headless, 1 navegador por vez. Scripts: `qa1.mjs` (erros, estrutura, fps, prints), `qa2.mjs` (estrela, anel, contraste, recorte), `qa3.mjs` (shop, reduzido, teclado); dados brutos em `qa1.json`, `qa2.json`, `qa3.json`.
Máquina carregada (~30 processos Chrome e ~35 node de outras sessões, conforme o briefing): afeta o fps. O monitor roda a ~144 Hz, então o teto das medições é ~142 fps.

## Resultado

| # | Item | Resultado | Evidência |
|---|---|---|---|
| 1 | Zero erro de console / pageerror / request >= 400 | PASSOU | 0 ocorrências em home e /shop/, PT e EN, 1440 e 390 (e no reduzido, no guia e no teclado) |
| 2 | fps por seção | PASSOU (com ressalva) | ver tabela abaixo; seção mais pesada = orçamento (~104 fps, ainda fluido) |
| 3a | Sem rolagem horizontal | PASSOU | scrollWidth == clientWidth em 1440 e 390, home e shop, PT e EN |
| 3b | 9 seções, ordem, altura > 0 | PASSOU | nav, topo, datas, orcamento, quem-sou, sessoes, portfolio, shop, rodapé, todos com altura > 0 (1440: 828/1979/1183/960/2717/3573/802, rodapé 261); loader ausente após carga |
| 3c | `#temet-nosce` não existe | PASSOU | `getElementById('temet-nosce')` = null |
| 4a | Guia muda de trecho | PASSOU | hero, agenda, orcamento-1..4, quem-sou, sessoes, portfolio, shop, rodape |
| 4b | Para nos passos 1..4 (<= 40 px) | PASSOU | distância do `__guia` à âncora: 20, 23, 33, 37 px; os 4 passos ficam `is-ativo` |
| 4c | Sem pulo > 300 px | PASSOU | maior salto entre passos de scroll de 100 px = 114 px (y=1200) |
| 4d | Camada muda >= 3 vezes | PASSOU | 4 mudanças (fundo, frente, meio, frente, meio) |
| 4e | Anel gira para a esquerda | PASSOU | rotateY -152,36deg para -158,70deg em 400 ms (decrescente) |
| 5a | Contraste >= 4.5 (3 para >= 24 px) | FALHOU | 12 reprovações em PT 1440 (8 em 390, 11 em EN); lista abaixo |
| 5b | Nada cortado em h1/h2 | PASSOU | 7 títulos x (1440, 1366, 390): texto dentro de 0..vw em todos |
| 6a | Chips filtram | PASSOU | tudo 8, prints 2, telas 2, quadros 2, roupas 2 |
| 6b | Diálogo abre/fecha com Esc, devolve foco | PASSOU | abre, Esc fecha, foco volta ao botão `ro01` |
| 6c | Selo "TEMET NOSCE" nos 2 itens de Roupas | PASSOU | 2 selos visíveis (mas veja contraste, abaixo) |
| 6d | Link home para /shop/ | PASSOU | `#shop a` = `/shop/?lang=pt`, abre "Shop · Camilo Letter" |
| 6e | Movimento reduzido | PASSOU | 0 erro; hero visível (opacidade 1); estrela estática (some fora do orçamento, sem rotação, encostada no passo); retrato inteiro (sem `is-shards`, transforms `none`); anel parado em -12deg |
| 6f | Teclado | PASSOU | Tab chega ao CTA do hero em 10 toques (outline 2 px vermelho); chips e botões "Ver peça" com foco visível; diálogo recebe foco no X e Tab vai ao CTA, ambos com foco visível |

### fps por seção (melhor de 2 rodadas, rolagem de 2 s, 1440x900, PT)

| Seção | média | pior quadro | sem guia | sem anel | sem ambos |
|---|---|---|---|---|---|
| hero | 139,7 | 28,8 | 140,7 | 142,2 | 141,6 |
| agenda | 135,6 | 28,8 | 138,2 | 140,2 | 139,2 |
| orcamento | 103,9 | 28,7 | 102,7 | 103,7 | 103,3 |
| quem-sou | 142,1 | 28,8 | 141,2 | 142,2 | 142,6 |
| sessoes | 141,7 | 28,9 | 141,7 | 141,6 | 142,7 |
| portfolio | 139,2 | 24,0 | 141,7 | 141,7 | 141,7 |
| shop-teaser | 141,7 | 36,0 | 141,6 | 140,1 | 141,6 |

390x844: hero 141, agenda 131 (pior 20,6), orçamento 105, quem-sou 138, sessões 140 (pior 20,5), portfólio 139, shop 142.
Leitura: a seção mais pesada é o orçamento (~104 fps), e o custo NÃO vem do guia nem do anel (ocultar não muda: 102,7 a 103,7). Causa provável é o próprio conteúdo/animação da seção. Os "piores quadros" de 20 a 36 fps são picos isolados (1 quadro em ~280), compatíveis com a máquina carregada; nenhuma seção tem média abaixo de 100 fps. Observação: o seletor `[data-guia]` não existe; a estrela-guia é `.guia2`.

### Contraste: reprovados (fundo calculado, sem imagem)
Todos são o vermelho `rgb(224,38,28)` sobre fundo quase preto (4,16 a 3,94:1) ou o inverso (texto `#0b0b0c` sobre vermelho, 4,18:1), em textos pequenos:
- `.nav__brand span` "Dark Ornamental x Dark Letter" 11 px, 4,16
- `.hero__kicker span` "Próxima parada" 12 px, 3,94
- links do nav ativo/âncoras `a` (Datas, Sessões, Portfólio) 12 px, 4,16
- `.cap span` nos 4 passos do orçamento (Formulário, Resposta, Sinal, Data) 15 px, 3,94 a 4,09
- `.lang button` ativo (PT/EN) 12 px, texto escuro sobre vermelho, 4,18
- `.pf__chip span.pf__chip-t` (Todas/Todos/All) 13 px, 4,18
Mesmos itens em 390 e EN. Indeterminados (fundo é imagem/gradiente, contraste calculado inválido; conferir à vista): `.row__a .row__n` (numeração 01..05, calculado 1,1 a 3,9), `.row__city`/`.row__st` (Amsterdã, calculado 1,55 a 2,4; provável linha atenuada), `.verbete` (3,94), `.pcard__marca` TEMET NOSCE (selo cromado cinza sobre cinza, calculado 1,15; no print do diálogo o texto do selo está pouco legível).

## Correções sugeridas (por gravidade)
1. Média: contraste do vermelho de marca em texto pequeno. Clarear o vermelho só para texto (ex. `#ff4a3d`, ~5:1 sobre `#0c0c0d`) e escurecer o texto sobre vermelho (`.lang button[aria-pressed=true]`, `.pf__chip.is-on` -> preto puro). Arquivos prováveis: `src/styles/tokens.css`/`theme-dark.css` (token do vermelho), `src/sections/Nav/nav.css`, `src/sections/Hero/hero.css` (`.hero__kicker`), `src/sections/Orcamento/orcamento.css` (`.cap`), `src/sections/Portfolio/portfolio.css` (`.pf__chip`).
2. Média: selo `.pcard__marca` (TEMET NOSCE) com texto cinza sobre fundo cromado; escurecer o texto ou o fundo (`src/sections/Shop/shop.css` ou `cards`).
3. Baixa: conferir à vista `.row__n`, `.row__city`, `.row__st` na Agenda (`src/sections/Datas/datas.css`) e `.verbete` (`src/styles/editorial.css`); se forem estados atenuados de propósito, ok.
4. Baixa: nome do trecho do guia fica 1 à frente nos passos (passo 1 reporta `orcamento-2`); só rótulo, sem efeito visual (`ancoras()` em `src/lib/guia.js`, `estado.trecho`).
5. Informativa: foco por mouse no X do diálogo não mostra anel (`:focus-visible` correto; teclado mostra).

Prints: `home-{1440,390}-{pt,en}-full.png`, `shop-{1440,390}-{pt,en}-full.png`, `sec-{hero,agenda,orcamento,quem-sou,sessoes,portfolio,shop-teaser,rodape}.png`, `guia-passo-2.png`, `shop-dialogo-1440.png`, `reduzido-*.png`, `teclado-cta.png`.
