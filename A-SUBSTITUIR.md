# A SUBSTITUIR · home Camilo Letter (Fase 4)
Tudo que está provisório na home. Atualizar a cada fatia (F2, F3, F4 acrescentam aqui).

## F1 (Nav, Hero, Agenda, Orçamento, Rodapé)
| Onde | O que está hoje | Situação |
|---|---|---|
| `src/data/datas.json` · Espanha · `fim` | `[A CARREGAR]` (não exibido; tela mostra "A partir de 24 NOV" / "From 24 NOV") | data final de Barcelona a carregar |
| `src/lib/i18n.js` · `hero.text` (PT/EN) | "Freehand direto no corpo, em Dark Ornamental e Dark Letter. Nesta temporada, em guest spot pela Europa." | texto escrito pelo time a partir do DS/mockup; validar com o Camilo e o revisor de texto |
| `src/lib/i18n.js` · `datas.text`, `orc.text`, `orc.sub` (PT/EN) | textos curtos do fluxo (formulário → aprovação → data; resposta pelo WhatsApp) | conferir com o Camilo |
| `src/lib/i18n.js` · `orc.title` EN | "Quote" (volta de texto F4, antes "Booking"; DESIGN §5.4); a tela 0 do formulário em EN diz "Quote request" | resolvido |
| Rodapé · Instagram | `https://instagram.com/camilo.letter` | handle A CONFIRMAR (LEIA-ME da Fase 3 lista o link do Instagram como pendente) |
| `index.html` · `<meta name="robots" content="noindex, nofollow">` | mantido do index anterior | remover quando o site for para o domínio oficial |
| Hero · wordmark "GUEST ✦ EUROPE" e linha de países | temporada atual | trocar depois de novembro (DESIGN §9.1) |
| Agenda · Brasil | "Agenda reabre pelo formulário", sem data | data de volta ao Brasil a carregar quando existir |

## F2 (Quem sou, Sessões) · textos em `src/sections/QuemSou/index.js` e `src/sections/Sessoes/index.js` (objeto `TX`)
| Onde | O que está hoje | Situação |
|---|---|---|
| Quem sou · fatos | "Tatuo há mais de 9 anos, já tatuei em mais de 6 países e, nos últimos 4 anos, viajei para a Europa em guest spots pelo menos duas vezes por ano." | A CONFIRMAR: fonte = apresentação do Workshop (`_insumos/fotos/pdf_p2_0.jpeg`), passada para a 1ª pessoa |
| Quem sou · 1º parágrafo | "Sou tatuador freehand: desenho direto no corpo, sem decalque, entre o Dark Ornamental e o Dark Letter." | escrito pelo time; validar com o Camilo |
| Quem sou · selo `[A CARREGAR]` | "História e processo nas palavras do Camilo" | texto do Camilo a carregar |
| Quem sou · foto | `quem-sou.webp` = processo (mão fazendo freehand), não retrato | retrato do Camilo `[A CARREGAR]`; permissão de imagem do cliente A CONFIRMAR |
| Sessões · III Sinal | "Com o orçamento aprovado, um sinal reserva a data." + `[A CARREGAR]` | valor e regras do sinal a carregar (sem cifrão na tela) |
| Sessões · IV Diária | "um único cliente no dia" | regra informada no pedido; confirmar se vale para toda sessão |
| Sessões · V Preparo | genérico seguro (dormir, comer, água, sem álcool na véspera) + `[A CARREGAR]` | orientações do Camilo a carregar |
| Sessões · VI Cuidados | genérico seguro (pele limpa, sem sol/mar/piscina na cicatrização) + `[A CARREGAR]` | passo a passo do Camilo a carregar |
| Sessões · intro e itens I/II (PT/EN) | textos do time | revisor de texto + Camilo |

## F3 (Portfólio) · dados em `src/data/portfolio.json`, textos em `src/sections/Portfolio/textos.js`
| Onde | O que está hoje | Situação |
|---|---|---|
| `portfolio.json` · `sessoes` das 13 peças | `null` → cartão "Sessões: [A CARREGAR]" (EN "Sessions: [A CARREGAR]"); filtros 1 · 2-3 · 4-5 · 6+ mostram 0 e o estado vazio "O número de sessões de cada peça ainda está sendo registrado." | Camilo informa o nº por peça (aceita número, ex. `3`, ou faixa `"2-3"`); o filtro e a legenda passam a funcionar sem mexer no código |
| `portfolio.json` · `corpo` e `estilo` | inferidos da foto pelo dev-designer (`confirmar: true`) | A CONFIRMAR peça a peça |
| `portfolio.json` · `alt_pt` / `alt_en` | descrições escritas pelo time | revisor de texto |
| Filtro CORPO · "Perna" | existe sem peça (mostra 0, tracejado) | manter ou tirar quando houver foto de perna |
| Fotos p01–p13 | trabalhos do Camilo, P&B assado | permissão de imagem dos clientes A CONFIRMAR |
| Foto ampliada (`<dialog>`) | pedida pelo maestro na F3 ("desejável"); o DESIGN §5.7/§8 dizia "sem lightbox nesta fase" | Camilo/designer decidem se fica |

## F4 (Shop / galeria + câmbio) · dados em `src/data/shop.json`, textos em `src/sections/Shop/index.js` (objeto `TX`)
| Onde | O que está hoje | Situação |
|---|---|---|
| `shop.json` · `quadros[].preco_brl` | 390 · 590 · 890 (BRL), selo EXEMPLO visível em cada cartão | preços reais a carregar; manter `exemplo: true` até lá (com `false` o selo some) |
| `shop.json` · `quadros[].nome`, `tamanho`, `imagem` | `null` → "QUADRO 01 · [A CARREGAR]", tamanho `[A CARREGAR]`, moldura vazia com arco .13 | nomes, tamanhos e fotos dos quadros (imagem 4:5 em `public/img/`, caminho no campo `imagem`) |
| Nº de quadros | 3 cartões (DESIGN §5.8) | acrescentar itens no JSON quando houver |
| `shop.json` · `temetNosce.texto_pt` / `texto_en` | `null` → `[A CARREGAR]` "O que é a Temet Nosce"; selo EXEMPLO | texto e imagem da Temet Nosce a carregar |
| Shop · nota | "Valores em USD/EUR são aproximados pela cotação do dia (frankfurter.app). Cobrança em BRL." (DESIGN §5.8) | confirmar com o Camilo que a cobrança é sempre em BRL |
| Shop · "Tenho interesse →" | leva a `/orcamento/?lang=` (sem carrinho/checkout) | decidir canal próprio de pedido de quadro quando o shop abrir |
| Câmbio · cache vencido | se a API falhar e houver cotação salva com até 7 dias, ela é usada com a nota "(última cotação salva)"; sem cache → aviso e BRL | validar a regra dos 7 dias |

## Etapa 2 (03/11/2026) · seções reescritas · cada bloco tem selo EXEMPLO (`data-exemplo="<id>"`)
Substitui as linhas F2 (Quem sou, Sessões III/V/VI) e F4 (Shop, Temet Nosce) acima onde houver conflito. Preço, data e fato biográfico = `[A CARREGAR]`; nunca número inventado.
| id (`data-exemplo`) | Onde | O que está hoje | Fonte do texto | A carregar |
|---|---|---|---|---|
| `quem-sou` | `src/sections/QuemSou/index.js` (TX, PT/EN) | 1º parágrafo "freehand, sem decalque, Dark Ornamental e Dark Letter"; 2º "temporada em guest spot: Alemanha, Bélgica, Holanda e Espanha" | `01 - Instagram Agenda Europa/POSTAR MANUAL/legenda-geral.txt` e `hero.text` do site | anos de carreira, países, estúdios, história nas palavras do Camilo, retrato (foto atual = processo) |
| `sessao-iii` | `Sessoes/index.js` · III Sinal | "Com o orçamento aprovado, a data é combinada." | `datas.text` do site (i18n.js) | valor e regras do sinal |
| `sessao-v` | idem · V Preparo | "Orientações para antes da sessão." (sem conselho genérico) | sem fonte além do título | orientações de preparo do Camilo |
| `sessao-vi` | idem · VI Cuidados | "Orientações para depois da sessão." (sem conselho genérico) | sem fonte além do título | passo a passo de cuidados do Camilo |
| `shop-q01` a `shop-q06` | `src/sections/Shop/index.js` + `src/data/shop.json` (6 cartões) | 3 "Quadro" + 3 "Peça" em slot EM BREVE / SOON; nome, tipo, preço `[A CARREGAR]` | "Quadros e impressões" (Shop anterior); "galeria de quadros" (CLAUDE.md, pilar Temet Nosce) | nome, tipo, tamanho, imagem 4:5 e `preco_brl` por peça. Seletor de moeda e câmbio ficam ocultos até algum `preco_brl` numérico; os preços de exemplo 390/590/890 foram removidos |
| `temet-nosce` | `src/sections/TemetNosce/index.js` (nova seção `#temet-nosce`, fora do Shop) | "Marca de roupa. Streetwear com posicionamento premium, em drops exclusivos." | `Obsidian Vault/Temet Nosce/Temet Nosce.md` ("streetwear, premium, drops exclusivos") | imagem 16:10, data do próximo drop, link do CTA "Conhecer a marca" (hoje aponta para a própria seção), logo |
Estilo do selo: `.ex-seal` em `src/styles/base.css`. Fontes liberadas pelo DS Camilo (Bodoni Moda, Maguntia, arco gótico) usadas como no resto do site; nada do Ben.

## Fatia C (03/11/2026) · Shop vira página `/shop/` + ShopTeaser na home
Substitui as linhas F4 e `shop-q01`–`shop-q06` acima. Dados em `src/data/shop.json` (`produtos`), textos em `src/sections/Shop/index.js` e `cards.js` (TX/TXC).
| id (`data-exemplo`) | Onde | O que está hoje | A carregar |
|---|---|---|---|
| `shop-pr01`, `shop-pr02` | Prints | "Print · lettering", "Print · ornamental"; slot EM BREVE; "Preço a confirmar" | nome, tamanho, foto 4:5, `preco_brl` |
| `shop-te01`, `shop-te02` | Telas | "Tela · lettering", "Tela · ornamental" | idem |
| `shop-qu01`, `shop-qu02` | Quadros | "Quadro emoldurado · lettering / ornamental" | idem |
| `shop-ro01`, `shop-ro02` | Roupas | "Camiseta oversized", "Moletom oversized" (peças citadas no pilar Temet Nosce, sem afirmar marca) | confirmar se roupas do shop são Temet Nosce ou Camilo Letter; tamanhos/variantes |
| Diálogo · Descrição | `[A CARREGAR] Descrição da peça.` | texto por peça (campo novo no JSON quando houver) |
| Diálogo · "Pedir pelo formulário" | leva a `/orcamento/?lang=` | **checkout ainda não existe**: decidir canal (WhatsApp, link de pagamento, loja) |
| Ornamento do cartão | estrela SVG do DS em `--cl-chrome-mid` 40% (`data-placeholder="flow-05"`) | ornamento chrome do Flow item 05 |
| Seletor BRL/USD/EUR | oculto (nenhum `preco_brl` numérico) | aparece sozinho quando houver preço |

## Repaginação · fatia B (03/11/2026) · placeholders de asset
| slot | Onde | O que está hoje | A carregar |
|---|---|---|---|
| `flow-04` | `src/sections/Datas/index.js` (`.datas__scene`) | canvas void + filete-estrela do DS + legenda "cena em produção" (só PT, aria-hidden) | frames `public/frames/t1/f_001.webp` … `f_090.webp` (≤ 1280 px, ≤ 12 MB); depois trocar `FRAMES_READY = false` → `true` (e `FRAME_COUNT` se mudar) |
| `flow-05` | `src/sections/TemetNosce/index.js` (`.tn__orn`) | estrela-4 SVG em gradiente chrome | PNG alpha do ornamento chrome (Flow 05) |
| retrato | `src/sections/QuemSou/index.js` | **04/11: `/img/story-retrato.webp`** (STORY 2 · gorro + mão no rosto, duotone vermelho, moldura ornamental), escolhida pelo Camilo por voz; alt "Retrato de Camilo Letter em duotone vermelho". Anterior (`story-moldura`, tatuando) em `_backup/quem-sou-foto-2026-11-04/` | nada: foto definitiva. Regra mantida: única foto do site; demais seções só objetos cyber |

## Repaginação 03/11 · fatia A (loader, anel, guia, hero, orçamento, nav)
| id | Onde | O que está hoje | A carregar |
|---|---|---|---|
| `orc-passo-3` | `src/sections/Orcamento/index.js` · passo III Sinal (`orc.p3t`, PT/EN) + selo EXEMPLO | "Valor e forma de pagamento do sinal [A CARREGAR]." | valor e regras do sinal |
| `flow-01` | `src/sections/Loader/` (`data-placeholder="flow-01"`) | estrela-8 chrome em SVG girando em CSS 3D | vídeo/turntable do Flow (objeto de loading) |
| `flow-03` | `src/lib/guia.js` (`.guia`, `data-placeholder="flow-03"`) | estrela-8 chrome em SVG | estrela-chrome do Flow (PNG alpha) |
| `hero-verbete` | `src/sections/Hero/index.js` · verbete "Dark Lettering" (`hero.vbDef`, PT/EN) + selo EXEMPLO | definição escrita pela fatia D v2 | definição do Camilo (ou aprovar a atual) |

## Repaginação v2 · fatia F (03/11/2026) · estrela-guia, Shop
| id | onde | hoje | fonte | a substituir |
|---|---|---|---|---|
| `shop-ro01`, `shop-ro02` · `marca` | `src/data/shop.json` (`"marca": "Temet Nosce"`) + selo "TEMET NOSCE" no cartão | Camiseta e moletom oversized marcados como Temet Nosce, selo EXEMPLO mantido | REPAGINACAO-v2 §2 ("produtos Temet ficam na categoria Roupas do /shop/ com selo Temet Nosce") | confirmar peças, nome, foto e preço reais da Temet Nosce |
| `temet-nosce` (decisão) | home | **Temet Nosce sai da home e vive só dentro do /shop/ (categoria Roupas) até ter site próprio.** A remoção da seção `TemetNosce` do `main.js` é feita pela fatia responsável pelo main | pedido do Camilo, REPAGINACAO-v2 cabeçalho | quando houver site próprio: link do selo para ele |

## Repaginação v2 · fatia E (03/11/2026)
- **Temet Nosce saiu da home** (decisão do Camilo, REPAGINACAO-v2 §2). Os produtos Temet ficam no `/shop/`, categoria **Roupas**, com selo "Temet Nosce" (fatia F). A pasta `src/sections/TemetNosce/` continua no disco, sem uso.
- **Quem sou · verbete "Freehand"** (`/ˈfriː.hænd/ s. · desenho feito à mão livre, direto na pele, sem decalque.`): definição derivada do texto já existente da seção; Camilo confirmar a redação.
- **Agenda · canvas flow-04**: continua placeholder ("cena em produção"), agora sobre a arte `story-moldura` com o `morcego` chrome no centro até os frames do anjo chegarem.

## Regra de imagem (Camilo, 03/11, voz) · fatia M
- Uma foto só do Camilo no site: `public/img/story-moldura.webp`, no Quem sou (com o efeito de lâminas). Demais seções usam objetos cyber (estáticos ou em vídeo). Agenda = vídeo espinhoV-giro; Sessões = recorte cyber/brutal sobre void + metal líquido. Fotos antigas seguem em public/img, sem uso no código.

## 04/11/2026 · ajustes por voz do Camilo (sessão principal, Fable)
| id | onde | hoje | a carregar / decisão |
|---|---|---|---|
| `retrato` | Quem sou | `story-retrato.webp` (STORY 2: gorro + mão no rosto, duotone vermelho, moldura) — **definitiva**, única foto do site | nada |
| anel do hero | `public/video/anel-neon.webm/.mp4` + poster | vídeo novo `Dark_letter_ring_rotating_d0874fdf.mp4` (Flow), contraste +45 % e saturação +30 % assados no ffmpeg, alpha por colorkey no preto | Camilo avaliar o contraste no monitor dele; a versão anterior está em `_backup/videos-2026-11-04/` |
| espinho da Agenda | `espinhoV-giro.webm` | re-encodado **a partir dos 2 s** (o início piscava); poster regerado | nada |
| Agenda | `Datas/index.js` + css | **pin** no desktop: escultura à esquerda parada girando, só a coluna dos países sobe até acabar; sem canvas/quadrado (placeholder flow-04 removido). Celular/movimento reduzido: fluxo normal | se um dia chegarem os frames do anjo (flow-04), reabrir a cena |
| metal líquido | Sessões, Portfólio, Shop | **removido**; fica **só no rodapé** (`tex-rodape`) | nada |
| escultura chrome | Portfólio (`pf__esc`, `escultura-giro.webm`) | vídeo `Metallic_chrome_sculpture_rotating_fdb89bbb.mp4` recortado (alpha), 72vh, acompanha a tela por trás das fotos (GSAP; sticky não funciona com overflow hidden) | Camilo mandou dizer que outras 2 animações vêm; podem entrar em Sessões/Shop |
| espinho do Quem sou | `cyber/espinhos-2k.webp` (1600×918) | recorte BiRefNet do `Chrome_object_with_sharp_spikes_5362e9c9_2K.jpg`; substituiu o `espinho.webp` de 638 px que ficava embaçado | nada (o antigo segue em `cyber/espinho.webp`, sem uso) |
| `orc-passo-1..4` · textos | Orçamento (`i18n.js` orc.*) | reescritos, PT/EN: quem age (Seu passo / Minha resposta / Reserva da data / Sessão) + 1 parágrafo. Sem número inventado. II mantém selo A CONFIRMAR (WhatsApp); III mantém EXEMPLO (valor do sinal) | Camilo confirmar as frases; valor e regra do sinal continuam [A CARREGAR] |
| Orçamento · pilha | `Orcamento/index.js` + css | cards sticky empilhando (degrau 28 px), entrada y/opacity/rotateX por scrub, anterior recua (scale .94); índice 01/04 | nada |
| **topo "Camilo Letter"** | Nav + título do hero | **PENDENTE**: Camilo vai mandar um lettering na pele do cyberpunk para substituir o texto atual | esperar a imagem |
| **topo "Camilo Letter"** (atualizado 01h) | Hero (`hero__emblema`) | emblema chrome `Neon_glass_fusion_emblem_c62442fb.jpg` recortado (BiRefNet) → `public/img/emblema-camilo-letter.webp` (1400) + `-700`; 56vw (máx. 820) no topo do hero; motion leve (flutua ±7 px / respira 1,5 % / inclina 0,6°); h1 mantém "Camilo Letter" só para leitor de tela. Nav continua com o texto | Camilo avaliar tamanho vs. anel; o título em texto está em `_backup/codigo-2026-11-04/Hero/` |
| hero · emblema (01h20) | Hero | emblema **80vw (máx. 1540)**, quase de ponta a ponta, respeitando as cruzes dos cantos e os objetos laterais; o hero cresce além da dobra (anel e CTA ficam logo abaixo). Lua (lâmina crescente) agora **inteira na tela e espelhada**, abertura para dentro | Camilo avaliar na tela dele; o anel ficou abaixo da dobra em telas baixas |
| Orçamento · preso (01h30) | `Orcamento/index.js` (`pinPilha`) + css `.orc.is-pin` | no desktop a seção fica presa como a Agenda: título, kicker, CTA e garra parados; os cards passam pela janela (42vh), um por cima do outro. Celular: pilha sticky simples | nada |
| espiral · rota (02h) | `src/lib/espiral.js` + `cyber/espiral-v3.webp` | asset refeito do PNG com alpha (sem o quadrado cinza), 92vh, mais claro. Rota por scroll: em pé no topo → 90° apontando pras infos do hero → em pé ao lado de "Agenda" → some quando os países começam → volta em pé à direita do título "Orçamento", parada durante os passos → sai. Depois do Orçamento ela não aparece mais (Quem sou, Sessões, Portfólio, Shop ficam sem a espiral) | Camilo dizer se quer a espiral de volta nas seções depois do Orçamento |
| estrela-guia (02h) | `src/lib/guia.js` | nasce centrada na estrela do emblema (16 % da altura, na frente) e segue a rota antiga | nada |
| divisor-anel (02h) | `src/sections/Divisor/` entre Agenda e Orçamento | anel "Dark Lettering" saiu do hero; faixa void com filetes vermelhos, 72vw | nada |
| divisor-logo (02h) | `src/sections/Divisor/` entre Sessões e Portfólio | logo chrome girando saiu de trás das fotos; 62vh | Camilo confirmar a posição (li "depois de Como funciona e antes de Portfólio" como "logo antes do Portfólio"; mover para logo depois do Orçamento é 1 linha no `main.js`) |
| hero · palco 3D (02h30) | `src/sections/Hero/palco.js` | perspective 1200 px; camadas com translateZ (tinta −160, emblema 40, infos 20, lua 110) inclinam com o mouse (±7°/±4,5°, inércia .07) e afastam no scroll. Só desktop com mouse; reduzido/touch parado | o CENÁRIO de fundo com profundidade real ainda não existe: prompt pronto em `flow-prompts/HEAD-cenario-3D-prompt.md` + print `flow-prompts/ENTREGAS/head-atual-2026-11-04.png` |
| tintas brancas (02h30) | `public/img/tinta-teia.webp` (atrás, centralizada, 118vh, 13 %) e `tinta-gota.webp` (primeiro plano, 96vh, 20 %) | das duas imagens de tinta preta (`_briefing/texturas-tinta/`), invertidas para branco com alpha | Camilo avaliar opacidade/posição; licença das imagens (Pinterest?) A CONFIRMAR antes de publicar |
| grão da página (02h30) | `.grao-pagina` (`base.css`, `main.js`) | tile `grao-cartao.webp` fixo por cima de tudo, 8,5 % | nada |
| ORÇAMENTO fixo (02h30) | `src/lib/ctaFixa.js/.css` | canto inferior direito, caps, vidro (backdrop-filter 14 px) com borda/brilho vermelhos; aparece após 120 px e some no rodapé; só desktop (celular já tem a barra) | nada |
| tinta-teia (03h) | hero | **removida** de trás do emblema (Camilo: "nada interessante"); a gota em primeiro plano ficou. Arquivo segue em `public/img/tinta-teia.webp`, sem uso | nada |
| divisores (03h) | `sections/Divisor` | viraram elementos **flutuantes**: sem faixa, sem filetes, fundo em degradê entre as duas seções vizinhas, margens negativas (o anel invade o fim da Agenda e o começo do Orçamento; a logo idem entre Sessões e Portfólio) | nada |
| Orçamento · kicker (03h) | `.orc.is-pin .orc__h2` | "PRÓXIMO PASSO" não fica mais embaixo do O gótico (40 px de respiro, kicker acima) | nada |
| costura (04h) | `.datas::before`, `.ses::before`, `.orc::before`, `.pf::before`, divisores #09090A | um tom flat só (#09090A, média do fundo-chumbo) nas emendas: Agenda e Sessões esmaecem para ele na base, os divisores são esse tom, Orçamento e Portfólio nascem dele no topo. O chumbo fixo do body puxava para o azul e marcava a emenda | Camilo avaliar se ainda percebe a divisão |
