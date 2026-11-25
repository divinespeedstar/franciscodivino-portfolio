# Direção de arte "playful premium" das big techs chinesas (Ardot e afins) para o portfolio de Francisco Divino (IA + marketing + apps, Pará)

Data da pesquisa: 24/11/2026. Base: notas de desconstrução do Ardot (`ardot_tencent_desconstrucao.md`, inspeção ao vivo), relatório anterior "Raio-X" (`reports/Referências chinesas design portfolio IA.md`), buscas WebSearch em chinês, leitura de artigos do 优设 (uisdc.com) e do 摹客 (mockplus.cn), e leitura da busca do zcool no navegador embutido. O zcool liberou **páginas de busca** (com dados embutidos de cada obra: título, autor, views, categoria, campo interno `recommend`). Depois de 2 páginas de obra, **apresentou captcha deslizante e a navegação parou** (não foi contornado). Huaban e 小红书 não foram lidos (login/captcha). Behance só por snippet, sem resultado útil.

Convenção: **[verificado]** = lido na página nesta rodada; **[snippet]** = só trecho de busca; **[não verificado]** = conhecimento prévio ou inferência, sem leitura nesta rodada.

---

## 1. Ilustração: adesivos 2.5D/3D, 盲盒/潮玩, arte clássica remixada e sets AIGC consistentes

### Takeaway
O "uau" do Ardot vem de um **set coeso de recortes-adesivo** (arte clássica remixada + objetos 3D + mascotes) que funciona como sistema, não como ilustração solta. Os designers chineses produzem esses sets com IA, travando estilo (`--sref`), personagem (`--cref` / referência inteligente do 即梦) e regras escritas no prompt (mesma espessura de traço, máx. 4 cores, borda branca de corte e sombra levantada). Depois vem o acabamento manual em PS. A regra do 优设 para 国潮 vale aqui: 3D e ilustração são **acento**, não conteúdo principal.

### Cited Findings
- **Ardot (hero)**: ~20 adesivos circulares 2.5D/3D (busto de Davi de óculos escuros e jaqueta, Van Gogh, Moça com Brinco de Pérola, relógio derretido de Dalí, rádio azul, player, letra "a" com cursor) girando num anel 3D CSS (CSS3DRenderer, sem `<canvas>`), com `blur(8px)` nos que ficam ao fundo. No bento, recortes-adesivo vazam das bordas (gato, pégaso, lâmpada 3D verde, patinhas, rabisco) e há ilustração em traço (skatista) [verificado] — [notas Ardot](./ardot_tencent_desconstrucao.md); site [ardot.tencent.com](https://ardot.tencent.com/)
- Ardot entrou em beta público em 18/05/2026, e a tela permite gerar ilustrações com IA direto no canvas [snippet] — [ai-indeed](https://www.ai-indeed.com/encyclopedia/21065.html); [ifeng](https://tech.ifeng.com/c/8tGtocL9P5O); docs oficiais [docs.ardot.tencent.com](https://docs.ardot.tencent.com/en/product/introduction.html)
- **Adesivo "real" por prompt**: no teste do GPT Images 2 no 优设 (阿真Irene, 20/04/2026), o prompt 25 pede 12 adesivos em que "每枚贴纸有模切边缘的白色描边和轻微的翘起阴影模拟真实贴纸效果", ou seja, borda branca de corte e leve sombra de canto levantado, **com no máximo 4 cores por adesivo**. A autora diz que ícones, adesivos e emoji saem com "统一性和精致度都很不错" [verificado] — [uisdc](https://www.uisdc.com/gpt-image-2-3)
- No mesmo teste, o prompt de ícones exige "同一线条粗细+同一笔画端点处理+同一图形重量" (mesma espessura de traço, mesmas pontas, mesmo peso), uma receita de consistência que se copia para qualquer set. A autora critica a ilustração do GPT por "细节强化过度" (excesso de detalhe, "como Midjourney/Niji antigos") e diz que o **Nano Banana é melhor em edição de imagem e em preservar rostos**, enquanto o GPT é melhor em texto e detalhe [verificado] — [uisdc](https://www.uisdc.com/gpt-image-2-3)
- **Consistência de personagem**: o 优设 explica o `--cref` do Midjourney (referência de personagem). Sem descrever o personagem, ele herda a pose da referência; se o resultado sair incoerente, aumentar `--s` e tentar de novo [snippet] — [uisdc](https://www.uisdc.com/midjourney-49). Consistência de estilo por `--sref` [snippet] — [CSDN](https://blog.csdn.net/Xhz181888/article/details/142730015)
- Em projeto real de 3D de presentes de live, o designer "喂图" (alimentou imagens de referência) no Midjourney, e "o estilo é dado sobretudo pelas imagens alimentadas" [snippet] — [uisdc AIGC UI](https://www.uisdc.com/aigc-ui)
- **即梦 (Jimeng)**: o fluxo "智能参考 3.0" importa a imagem de referência, escolhe "referência inteligente" e só então entra o prompt, no modelo Imagem 3.0. Útil para manter o mesmo mascote/盲盒 em várias poses [snippet] — [woshipm](https://www.woshipm.com/ai/6228294.html)
- **Estrutura de prompt de IP**: "IP提示词 = 角色设定 + 视觉语言 + 构图结构 + 输出要求" (personagem + linguagem visual + composição + requisitos de saída), com template de "folha de personagem 3D" [snippet] — [CSDN](https://damodev.csdn.net/6ab9eb6d05257b0857137f86.html)
- **Estilo 盲盒/潮玩 na UI**: o tutorial de 国潮 do 优设 (酸梅干超人, 28/05/2024) indica dois estilos: ilustração plana simplificada (blocos de cor, traço grosso) **ou** "3D 盲盒风". Os modelos devem ser simples, com render cartoon e não fotorrealista, feitos em C4D ou "AIGC 批量生成". E: "ilustração e 3D são acento; se a página está sem graça, melhore os componentes em vez de pôr mais 3D" [verificado] — [uisdc national-ui](https://www.uisdc.com/national-ui)
- **黏土风 (clay)**: tutorial de abril/2026 do 优设 em 3 passos. Primeiro definir forma e cor do personagem, depois reescrever o material por palavra-chave, e por fim retocar no PS. O 优设 distingue o clay do 3D liso: as marcas de mão dão "童真、人文气息" (infância, calor humano) [snippet] — [uisdc 9图](https://www.uisdc.com/group/665901.html); [tag 黏土风](https://www.uisdc.com/tag/%E9%BB%8F%E5%9C%9F%E9%A3%8E)
- **2.5D**: o que decide é estrutura e perspectiva, depois detalhe e textura. Há ilustradores 2.5D comerciais que atendem Tencent, Alibaba e Ping An, e o diferencial é "cor, luz e adequação à marca" [snippet] — [uisdc 2.5D](https://www.uisdc.com/2-5d-design)
- **Adesivo como sistema (método clássico)**: a forma do adesivo segue o contorno da ilustração, contorno externo unifica arte e forma, sombra entra quando a figura "flutua", e "adesivos aparecem em grupo → manter cor e tipografia iguais no set" [verificado, artigo antigo, data na página 2013] — [uisdc sticker-design](https://www.uisdc.com/sticker-design)
- **造景贴纸 (adesivo-diorama de lugar)** é um gênero forte no zcool: a busca por "官网 贴纸 插画" devolve dezenas de séries como "西西里岛｜造景贴纸插画 X 天空岛" (KK插画工作室), "2.5d小场景插画/造景贴纸", "2025年造景贴纸插画合集" [verificado, página de busca] — [zcool busca](https://www.zcool.com.cn/search/content?word=%E5%AE%98%E7%BD%91%20%E8%B4%B4%E7%BA%B8%20%E6%8F%92%E7%94%BB)
- **Arte clássica remixada** é um recurso já estabelecido no marketing chinês: Tmall com o Museu Van Gogh; Douyin, Xiaomi, Nestlé e Nike usando figuras de quadros famosos; em 2026, o anúncio do 伊利优酸乳 reescreveu "A Última Ceia" em tom cômico. O argumento citado é que o quadro famoso "reduz o custo de comunicação" [snippet] — [digitaling](https://www.digitaling.com/articles/1509305.html); [jiemian](https://m.jiemian.com/article/1342373.html)
- **Tendência de imperfeição humana**: o 摹客 (04/01/2026) lista "手写涂鸦" (rabisco à mão sobre logo e foto, "保留了些许瑕疵", mantém imperfeições) como reação à estética polida de máquina [verificado] — [mockplus](https://www.mockplus.cn/blog/post/1862)

### Inferências
- A receita replicável do Ardot para o Francisco é um **"kit de adesivos" de 16–24 peças em 3 famílias**: (a) **arte clássica remixada por setor de cliente**, (b) **objetos 3D 盲盒** dos produtos reais (tigela de açaí, peixe frito, celular aberto, anel de ouro, picolé, tesoura de barbeiro), (c) **rabiscos e ícones em traço** (setas, estrelinhas, balão de WhatsApp, cursor). Exemplos de (a): Moça com Brinco de Pérola com joia da Araújo Joias; Davi com degradê de barbearia e capa de barbeiro (De'la Cruz / Villa Barbearia); Van Gogh pintando a "Noite Estrelada" sobre o rio com barcos (Reels); "O Grito" virando "Pedido pronto!" no celular (Peixaria/Brasilmar). Assim o remix deixa de ser enfeite e vira o mapa dos serviços.
- **Pipeline sugerido** (inferência a partir das fontes acima): (1) 1 imagem-mestre de estilo aprovada → `--sref`/referência inteligente; (2) prompt fixo com bloco de regras ("render cartoon 3D tipo vinil fosco, luz de estúdio suave de cima à esquerda, máx. 4 cores + creme, borda branca de corte 12px, sombra curta, fundo neutro"); (3) Nano Banana/即梦 para **editar** variações mantendo o objeto (melhor em preservar identidade, segundo o 优设); (4) recorte (remove.bg/PS "Selecionar objeto") e borda branca **aplicada em pós** (stroke externo uniforme), não gerada, para garantir espessura idêntica; (5) export AVIF/WebP com transparência, ≤60 KB por adesivo.
- Para produtos de clientes, **adesivos a partir de fotos reais** (recorte + borda branca + leve 3D) dão mais credibilidade que objetos 100% inventados. Isso segue o relatório anterior (mostrar o trabalho real).

### Gaps
- Não foi possível ler, no zcool/小红书, um passo a passo chinês específico de "sticker set para site de marca" com 即梦 + recorte + borda branca. O pipeline acima é síntese, não receita de uma fonte única.
- Não confirmado se os adesivos do Ardot foram gerados por IA ou ilustrados à mão.
- Direitos: o uso de obras clássicas em domínio público (Vermeer, Van Gogh, Michelangelo) é inferência jurídica, não verificada para cada imagem-fonte (fotos de museu podem ter direitos próprios).

---

## 2. Texturas: grão/ruído, halftone, papel quadriculado, spray/risografia, 弥散渐变

### Takeaway
O "premium" chinês quase nunca é cor chapada. Leva **uma camada de matéria** (grão fino, pontos halftone, grade de papel milimetrado, borda de spray) que tira o ar de "template de IA". As receitas são simples e baratas: gradiente com ruído monocromático ~5%, blobs desfocados com borda parcialmente nítida, pontilhado sobre gradiente pastel.

### Cited Findings
- **Ardot** usa três texturas ao mesmo tempo: fundo de **papel quadriculado** claro no hero; **logo com borda de tinta spray/granulada** + assinatura manuscrita verde ("Your eyes, your rules"); seção em gradiente menta→verde-claro com **textura de pontos (halftone)**; e glifos gigantes `* ~ # </> @` como textura num painel lavanda [verificado] — [notas Ardot](./ardot_tencent_desconstrucao.md)
- **Gradiente com ruído em 1 minuto** (优设, jan/2026): gradiente linear + ruído; "颜色别超3个，同色系最安全" (no máximo 3 cores, mesma família é mais seguro); no PS, Filtro → Ruído → Adicionar ruído, **quantidade 5, gaussiano, monocromático** [snippet] — [uisdc 9图](https://www.uisdc.com/group/658449.html)
- **弥散光 (luz difusa)** (Feeelin, 优设, 12/06/2021): diferente do gradiente comum, mantém **algumas bordas nítidas** nas manchas de cor ("颜色边缘保留了一些较为清晰的轮廓"), herda **ruído do estilo ácido** e tem dois usos: foco visual ou fundo de atmosfera. Aparece em material da Alibaba ("阿里巴巴设计新趋势实战篇") e da NetEase. Técnicas: gradiente único (círculos + desfoque gaussiano), combinado (Field Blur) e de fundo (sobreposição + Liquify) [verificado] — [uisdc diffuse-light](https://www.uisdc.com/diffuse-light)
- Variante "**满版同色**": formas Blobs preenchidas com o mesmo gradiente + desfoque dão efeito de **aquarela/晕染** sem transições de cor duras. No Figma: agrupar manchas → Efeitos → Desfoque de camada [snippet] — [uisdc dispersion-gradient-style](https://www.uisdc.com/dispersion-gradient-style); [uisdc 9图](https://www.uisdc.com/group/619818.html)
- **噪点插画 (ilustração granulada)**: é "肌理插画" (ilustração com textura), em que o grão cria volume em ilustração plana. Técnicas: modo de mesclagem "Dissolver" sobre máscara com gradiente e pincel "喷枪粒状" (aerógrafo granulado) do PS; no Illustrator, efeito "Granulação" com tipo **点刻 (pontilhado)** e opacidade reduzida [snippet] — [uisdc noise-illustration](https://www.uisdc.com/noise-illustration-drawing); [parte 2](https://www.uisdc.com/noise-illustration-drawing-2)
- O 优设 de 2024 lista "**手绘肌理 + 描边填色**" (textura à mão + contorno e preenchimento) como os dois estilos de ilustração em alta, e "潮流贴纸" como exercício de entrada [snippet] — [uisdc bibo-course](https://www.uisdc.com/bibo-course)
- O 钉钉 (Alibaba) restringe luz e gradiente animados aos **estados de "IA pensando/gerando"**, nunca a áreas densas de leitura [verificado no relatório anterior] — [uisdc](https://www.uisdc.com/2025-tob-design-trend)
- O 优设 (2025, tendências web traduzidas) aponta os "**AI 背景**" genéricos (nuvens e blobs) como estilo em queda [verificado no relatório anterior] — [uisdc](https://www.uisdc.com/2025-web-trends)

### Inferências
- Regra prática: **grão em tudo (sutil), halftone e grade só em seções específicas, 弥散 só onde há IA ao vivo**. Isso concilia a tendência de 弥散 com a crítica aos "blobs de IA": a mancha difusa vira **sinal semântico** ("a IA está trabalhando aqui"), não papel de parede.
- No web: grão como SVG `feTurbulence` ou PNG 256px em `background-blend-mode: overlay` a 4–8% de opacidade; halftone como `radial-gradient` em CSS repetido (zero imagem); grade de papel milimetrado com `linear-gradient` duplo. Tudo estático, então sem custo de performance nem conflito com "reduzir movimento".
- Spray/risografia combina com a cultura visual de rua do Pará (letreiros pintados, cartazes de festa de aparelhagem). É a ponte local mais natural para a textura (ver seção 6).

### Gaps
- Não encontrei fonte chinesa 2025–2026 que compare quantitativamente "grão" vs. "sem grão" em conversão ou percepção de qualidade.
- O artigo-base de 弥散光 é de 2021. Não achei um balanço de 2026 sobre se o estilo está saturado no mercado chinês.

---

## 3. Sistemas de cor: blocos saturados (azul/lima/verde-escuro), 多巴胺 e 酸性 vs. 低饱和, seções claras mistas

### Takeaway
O padrão Ardot é **base clara neutra (papel/grade) + blocos de cor saturada com cantos grandes** (azul-royal, verde-limão, verde-escuro, lavanda, pastéis) e **preto pesado como âncora** (CTA pílula preta). Isso coincide com a regra do 国潮 do 优设: cores vivas de fundo equilibradas com muito preto. O mercado chinês se divide entre **多巴胺/neon sobre escuro** e **低饱和 (baixa saturação)**, e o "playful premium" fica no meio: poucos saturados em blocos, sobre neutros quentes.

### Cited Findings
- **Ardot**: blocos azul-royal, verde-limão e verde-escuro no bento; gradiente menta→verde-claro numa seção; 3 cards pastel (lilás, azul, verde); painel lavanda enorme; seções com cantos muito arredondados "subindo" sobre a anterior; nav de vidro desfocado [verificado] — [notas Ardot](./ardot_tencent_desconstrucao.md)
- **Receita 国潮 do 优设** (2024): um matiz dominante de fundo (verde, azul, amarelo, laranja, roxo ou rosa, "fluorescentes"), análogos e cores convencionais de apoio, e **muito preto em botões, títulos, números e cards** para ancorar. Gradiente e 弥散 dão riqueza, e choques deliberados (vermelho com verde) são aceitos [verificado] — [uisdc national-ui](https://www.uisdc.com/national-ui)
- **多巴胺**: cores vivas, claras e de alto contraste; nasceu da "多巴胺穿搭" (moda que gera alegria pela cor) [snippet] — [zcool BranD](https://www.zcool.com.cn/work/ZNjU4MzYyMzY=.html); [digitaling](https://www.digitaling.com/articles/950067.html). Há coleção "多巴胺" no zcool com operações e campanhas em ilustração plana [snippet] — [zcool coleção](https://zcool.com.cn/collection/ZNDYzODk3Mjg=)
- **Polarização em 2026** segundo o 优设: de um lado, preto profundo + cores vibrantes (neon, holográfico); do outro, cinzas de baixa saturação, "不刺眼、不抢戏，但特别耐看" (não agridem nem roubam a cena, mas envelhecem bem) [snippet] — [uisdc 2026-ui-design-2](https://www.uisdc.com/2026-ui-design-2); paletas 低饱和 [uisdc 9图](https://www.uisdc.com/group/671930.html)
- O 摹客 (2026) lista "Retro-futurismo / Y2K 3.0": glitch dos anos 90 com "高饱和度色彩" e layout minimalista, voltado à geração Z [verificado] — [mockplus](https://www.mockplus.cn/blog/post/1862)
- O RaDesign/优设 (30/09/2025) lista para 2026 a "volta do brutalismo" (blocos de cor ousados, alto contraste) e **paletas adaptativas** ("明暗模式仅仅是个开始", claro/escuro é só o começo) [verificado] — [uisdc 2026-ui-design](https://www.uisdc.com/2026-ui-design)
- O 少数派 recomenda cor em 60-30-10, com os 10% reservados ao CTA, e critica o gradiente roxo virando "item obrigatório" [verificado no relatório anterior] — [sspai](https://sspai.com/post/105156); [sspai](https://sspai.com/post/97643)
- Paralelo direto do tema local: **"当中国传统纹样遇到多巴胺配色丨蛇年纹样合集"** (苗喵苗喵, Xangai, aprovado em 13/11/2024, 6.387 views, campo `recommend`=2) recria o 宝相花纹 (padrão floral tradicional de "riqueza, sorte, paz") com o animal do ano em **paleta dopamina**, "使花纹更能符合现代人的审美" (para o padrão caber no gosto atual) [verificado] — [zcool](https://www.zcool.com.cn/work/ZNzA3ODc3Njg=.html)

### Inferências
- O tom "playful premium" pede **2 neutros + 1 âncora preta + 3–4 saturados usados em blocos inteiros** (nunca em gradiente arco-íris). Os saturados podem ter origem amazônica e ainda cumprir o papel dos azul/lima/verde-escuro do Ardot: **jambu** (lima) ≈ verde-limão do Ardot; **floresta/rio escuro** ≈ verde-escuro; **azul de barco/rio** ≈ azul-royal; **açaí** (roxo profundo) substitui a lavanda; **urucum** (laranja-vermelho) vira o acento quente de CTA.
- Seções claras e escuras alternadas (claro no hero e no bento; escuro no "momento IA" e no estúdio de Reels) mantêm a continuidade com a direção "Raio-X" sem perder o ar lúdico.
- Para PMEs no celular, contraste AA em texto sobre lima/jambu exige texto **preto**, nunca branco (inferência de regra WCAG; validar com ferramenta).

### Gaps
- Nenhuma fonte trouxe os hex reais do Ardot (a inspeção anterior não extraiu tokens de cor). Os valores propostos adiante são de design, não medidos.
- Não verifiquei a matéria original do 优设 sobre 酸性 (acid) de 2021 (só título, autor 黑狮力, 26/08/2021, citado em [uisdc visual-style](https://www.uisdc.com/visual-style)).

---

## 4. Tipografia: grotesk grande + manuscrito de acento + mono (equivalentes latinos para português)

### Takeaway
O Ardot prova que **a fonte pode ser simples** (Inter variável + PingFang SC), porque o espetáculo vem da composição, enquanto o acento manuscrito (assinatura verde) e os glifos gigantes dão personalidade. As fontes chinesas pedem display **pesada, de traço simples e sem serifa decorativa** para aguentar layouts carregados, e tipografia cinética/"que respira" é a tendência de 2026. Em latim, o trio é: **grotesk variável (display e texto) + script/marcador manuscrito (1–3 palavras por tela) + mono (legendas tipo prompt)**.

### Cited Findings
- **Ardot**: Inter variável (100–900) + PingFang SC; assinatura manuscrita verde "Your eyes, your rules" sobre o logo com textura spray; emoji/ícone embutido no meio dos títulos ("自在掌控👌设计节奏", "精准◎落地"); títulos que entram desfocados e cinza e ficam pretos e nítidos com a rolagem; colchetes de canto 「」 em subtítulo rotativo [verificado] — [notas Ardot](./ardot_tencent_desconstrucao.md)
- **国潮 UI**: usar fonte display própria ou licenciada (checar licença), **peso alto, traço simples, tamanho uniforme, pouca decoração/serifa**, para manter a leitura em layouts carregados [verificado] — [uisdc national-ui](https://www.uisdc.com/national-ui)
- **2026**: "文字即图像" (texto como imagem), "Hero Text" gigante com distorção, troca de cor e animação em caminho, e "tipografia que respira" (tamanho, opacidade e cor reagindo a rolagem e hover) [verificado] — [mockplus](https://www.mockplus.cn/blog/post/1862); tipografia variável ligada à ação do usuário [verificado no relatório anterior] — [uisdc](https://www.uisdc.com/2026-ui-ux-ai-trends)
- **新国潮 em fonte**: o 2024站酷百大设计榜 destacou a 仓耳华新体, que funde caligrafia 馆阁体 com a 黑体 moderna e busca um estilo "新国潮", um exemplo de "tradição + grotesk" [snippet; o resumo da busca não deixou claro qual dos links digitaling traz o trecho, então é provável mas não confirmado] — [digitaling](https://www.digitaling.com/articles/923719.html)
- O 少数派 recomenda escala tipográfica 1,5–1,618 em landing de marketing, 2–3 fontes no máximo e fonte numérica para dados [verificado no relatório anterior] — [sspai](https://sspai.com/post/105156)
- Opções latinas no Google Fonts (existem e cobrem latim estendido com acentos do português; eixos conferidos de memória) [não verificado nesta rodada]:
  - Display/grotesk variável: [Bricolage Grotesque](https://fonts.google.com/specimen/Bricolage+Grotesque) (eixos peso, largura e tamanho óptico, ar "editorial lúdico"); [Archivo](https://fonts.google.com/specimen/Archivo) (eixos peso e **largura 62–125**, boa para títulos que "esticam"); [Unbounded](https://fonts.google.com/specimen/Unbounded) (larga e arredondada, tom 潮玩); [Inter](https://fonts.google.com/specimen/Inter) (a mesma do Ardot, para texto).
  - Manuscrito de acento: [Caveat](https://fonts.google.com/specimen/Caveat) (caneta, legível); [Caveat Brush](https://fonts.google.com/specimen/Caveat+Brush) (pincel); [Permanent Marker](https://fonts.google.com/specimen/Permanent+Marker) (marcador, tom de rua).
  - Serifa de apoio (se mantiver o "Raio-X"): [Instrument Serif](https://fonts.google.com/specimen/Instrument+Serif).
  - Mono: [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono); [Space Mono](https://fonts.google.com/specimen/Space+Mono) (mais "retrô-tech").

### Inferências
- Equivalente direto do par Inter + PingFang + assinatura do Ardot: **Bricolage Grotesque (títulos) + Inter (texto) + Caveat (assinatura) + JetBrains Mono (prompts e contadores)**. São quatro arquivos, mas Inter pode ser dispensada se a Bricolage cobrir o texto em `opsz` baixo, ficando nas 3 fontes recomendadas pelo 少数派.
- Os "glifos gigantes decorativos" do Ardot (`* ~ # </> @`) ganham versão local com **glifos de serviço**: `@` (Instagram), `→` (pedido), `R$`, `✓✓` (lido no WhatsApp), `9:16`, `#` (hashtag). Assim a textura diz o que Francisco faz.
- **Letreiro de barco paraense** (as letras pintadas à mão nos barcos de rio, tradição dos "abridores de letras") é o equivalente local do 新国潮 tipográfico, ou seja, display com raiz popular. Hoje só existe como referência para **lettering customizado do nome/logo**, não como fonte web pronta [inferência; ver gaps].

### Gaps
- Não verifiquei nesta rodada fonte comercial com eixo de largura e licença web acessível (ex.: PP Neue Montreal, Clash Display da Fontshare). Ficam como alternativas não verificadas.
- Não encontrei fonte acessível documentando a tradição dos "abridores de letras" dos barcos do Pará (o projeto "Letras que Flutuam" é lembrado de memória, **não verificado**).

---

## 5. Composição: bento com adesivos vazando, glifos gigantes, seções arredondadas sobrepostas

### Takeaway
A gramática é **"caos organizado"**: grade/bento rígido e limpo, quebrado de propósito por recortes que vazam das bordas, linhas desenhadas ligando cards, glifos gigantes de textura e seções de cantos 40–60px que sobem umas sobre as outras. O 优设 resume o ponto mais difícil: o trabalho está em **proporção e silhueta dos componentes** (cantos chanfrados, recortes), não em adicionar ilustração.

### Cited Findings
- **Ardot**: bento colorido sobre grade de linhas; **recortes-adesivo vazando das bordas**; uma **linha curva verde fina desenhando um caminho** entre os cards; fragmentos reais de UI dentro dos cards com cursor interagindo; ícone em traço grande vazando do topo dos cards; cards em leque; anotações de espaçamento (40/24) como ornamento; seções com cantos grandes sobrepostas na rolagem; cada seção com um "gesto" próprio (coverflow, bento, leque) [verificado] — [notas Ardot](./ardot_tencent_desconstrucao.md)
- **国潮 UI**: componentes com **silhuetas irregulares** (cantos chanfrados ou recortados), **quebra de alinhamento proposital** com sobreposição, perspectiva e escala para criar tensão, e inspiração em módulos de páginas de campanha (运营活动页), porque "a fronteira entre os dois sumiu" [verificado] — [uisdc national-ui](https://www.uisdc.com/national-ui)
- **Bento 2.0**: de blocos estáticos a sistemas modulares (widgets arrastáveis e redimensionáveis), herdado da Apple e da Microsoft [verificado] — [mockplus](https://www.mockplus.cn/blog/post/1862); "caos organizado" [verificado no relatório anterior] — [uisdc](https://www.uisdc.com/2026-ui-ux-ai-trends)
- 3D e holográfico **sem VR completo**: profundidade, sombras e cards flutuantes [verificado] — [uisdc 2026-ui-design](https://www.uisdc.com/2026-ui-design)
- No zcool, **Acumenbot.AI** põe uma palavra gigante ("HEY BOT") atrás do produto, sobreposta em camadas de profundidade; **AI Powerhouse** (TonyaDesign) mistura render de IA, foto de pessoa real e mockup no mesmo bento [verificado no relatório anterior] — [zcool Acumenbot](https://www.zcool.com.cn/work/ZNzIwNjc2OTI=.html); [zcool TonyaDesign](https://www.zcool.com.cn/work/ZNzIxMDA5ODA=.html)
- Estilo "scrapbook" (referência ocidental antiga traduzida pelo 优设): papel com borda rasgada, recortes de foto com **borda branca** empilhados, etiquetas e costuras; o texto já recomendava modernizar com flat [verificado, artigo de 2013] — [uisdc scrapbook](https://www.uisdc.com/scrapbook-website-design)

### Inferências
- Regras propostas: (1) **no máximo 1–2 adesivos vazando por card**, sempre no canto e nunca sobre texto; (2) adesivos **ligeiramente rotacionados** (−8° a +8°) e com sombra curta, para parecerem colados; (3) a **"linha-caminho"** do Ardot vira o **trajeto de um pedido** (mensagem → IA → painel → entrega) desenhado com `stroke-dashoffset` na rolagem e ligando os cards de serviço; (4) seções com `border-radius: 48px` (32px no celular) e `margin-top: -48px` para sobrepor; (5) glifos gigantes em 8–12% de opacidade, só em 1–2 seções.
- No celular, o adesivo que "vaza" precisa caber no gutter de 16px. Pode ser recortado (`overflow: clip`) ou reposicionado para dentro do card.

### Gaps
- Nenhuma fonte deu medidas exatas (raio, rotação, espaçamento) do Ardot além do 40/24 das anotações. Os valores acima são propostas.

---

## 6. Identidade local sem kitsch: análogos 国潮/新中式 e tradução para Amazônia/Pará

### Takeaway
Os chineses fazem tradição + tecnologia **simplificando o símbolo** (só silhueta, só um fragmento do padrão), **atualizando a cor** (padrão tradicional com paleta dopamina) e **levando a cultura para o material e a interação** (nanquim em WebGL, viagem no tempo por interação), em vez de colar ícones de cartão-postal. Para o Pará: geometria marajoara como **grade e textura**, não "vaso de souvenir"; açaí, jambu e urucum como **cor**; Ver-o-Peso e barcos como **dioramas-adesivo (造景贴纸)** e cenário, não como foto turística.

### Cited Findings
- **Simplificar o padrão**: o guia de 中国风 para e-commerce do 优设 manda "化繁为简，保留纹案的古意予以简化", por exemplo ficar só com a silhueta do 华表 (coluna cerimonial) ou com poucas flores de um biombo. Também define 新中式 como "princípios de design modernos aplicando elementos chineses", em que o "novo" é a cultura chinesa contemporânea [snippet] — [uisdc e-commerce chinese style](https://www.uisdc.com/e-commerce-design-chinese-style)
- **Símbolo não basta**: texto clássico do 优设 separa "elementos chineses" (papel recortado, bordado, nanquim) de "pensamento de design chinês" e diz que "光停留在符号层面上是远远不够的" (ficar no símbolo está longe de bastar) [snippet] — [uisdc 中国式设计](https://www.uisdc.com/%E4%B8%AD%E5%9B%BD%E5%BC%8F%E8%AE%BE%E8%AE%A1%E7%9A%84%E4%B8%89%E4%B8%AA%E6%96%B9%E5%90%91)
- A ilustradora 钟金叶 (人民日报) trabalha a "aplicação moderna de padrões tradicionais chineses", com ilustração que "cresce de dentro do ornamento tradicional" [snippet] — [uisdc zhong-jinye](https://www.uisdc.com/zhong-jinye)
- **Padrão + dopamina**: a série de 宝相花纹 em paleta dopamina (zcool, 2024), já citada na seção 3 [verificado] — [zcool](https://www.zcool.com.cn/work/ZNzA3ODc3Njg=.html)
- **Etnia em 盲盒**: "【原创】AI矢量插画/56民族盲盒设计-土家族" (丸子33) leva as 56 etnias chinesas para o formato blind-box, com ilustração vetorial feita com IA (2.001 views no índice de busca; data no índice 31/08/2024, não confirmada na página) [snippet da busca zcool, página da obra bloqueada por captcha] — [zcool](https://www.zcool.com.cn/work/ZNjYyODk4NjQ=.html)
- **Calendário tradicional + comida + IA + textura**: "《四季风光，三餐美味》| AI矢量扁平肌理节气插画" (YaYa设计) cruza os 节气 (24 termos solares), comida, IA e textura plana granulada (índice: 514 views, mar/2026, não confirmado na página) [snippet da busca zcool] — [zcool](https://www.zcool.com.cn/work/ZNzEzNjQxNzI=.html)
- **Cultura como material/shader**: site de 良言视觉 para estúdio de arte com **WebGL de nanquim se espalhando no papel** e rolagem horizontal [verificado no relatório anterior] — [zcool](https://www.zcool.com.cn/work/ZNzAyODcyMTI=.html)
- **Cultura como interação**: o "数字藏经洞" (Caverna da Biblioteca Digital de Dunhuang) usa lógica de game para o visitante "穿越" (viajar) a fases históricas [snippet] — [Tsinghua](https://www.tsinghua.edu.cn/info/1662/103179.htm). Em 2024, o acervo "数字敦煌" teria passado de 23 milhões de acessos em 78 países [snippet, cifra de agregador] — [cloud.tencent](https://cloud.tencent.com/developer/news/974841)
- **IP de museu em design de marca**: o zcool fez colaboração 站酷 × 王者荣耀 × 敦煌研究院 levando IP do museu à criação visual [snippet; link exato não confirmado entre os resultados] — [digitaling](https://www.digitaling.com/articles/923719.html)
- **Marajoara hoje**: estudos da UFPA descrevem "releituras contemporâneas do grafismo indígena marajoara, presentes nas artes visuais, no design, na arquitetura, na moda e em objetos utilitários" e o grafismo como parte da identidade visual paraense e da cultura visual de Belém [snippet] — [periódicos UFPA](https://periodicos.ufpa.br/index.php/complexitas/article/download/8037/pdf); sobre a relação entre grafismo e cosmologia na cerâmica marajoara [snippet] — [Revista Hawò/UFG](https://revistas.ufg.br/hawo/article/view/81134); neomarajoara na arte contemporânea [snippet] — [UFU](https://repositorio.ufu.br/bitstream/123456789/49818/1/Do%20neomarajoaraArteContempor%c3%a2nea.pdf); coleção de moda "Marajó além dos grafismos" em Belém [snippet] — [Diário do Pará](https://diariodopara.com.br/entretenimento/voce/polo-de-moda-do-marajo-lanca-nova-colecao-marajo-alem-dos-grafismos-em-belem)

### Inferências
- **Matriz anti-kitsch** (adaptada das fontes chinesas):
  | Elemento local | Kitsch (evitar) | Tradução "国潮" (usar) |
  |---|---|---|
  | Grafismo marajoara | Vaso de souvenir em foto, padrão cobrindo tudo | Geometria escalonada/greca como **grade de fundo, cantos de card e divisores** a 6–10% de opacidade, ou como caminho da "linha-pedido"; nunca o vaso como mascote |
  | Açaí | Tigela clichê com folha de palmeira | **Cor** (roxo-açaí em bloco) + 1 adesivo 3D 盲盒 da tigela, só no case de food |
  | Jambu | Foto de folha | **Cor lima** dos estados de IA ("tremor" do jambu = a IA "formigando"); flor amarela redonda como ponto "online" |
  | Urucum | Pintura corporal indígena | **Laranja-vermelho de CTA**; textura de pigmento em pó (grão) |
  | Ver-o-Peso | Cartão-postal das torres | **造景贴纸**: diorama 2.5D da banca de peixe/açaí com celular e QR, como "cena" do case Peixaria/Brasilmar |
  | Barcos de rio | Foto de pôr do sol | Barco-adesivo 3D que "entrega" Reels; **lettering de letreiro de barco** no nome |
- **Cuidado ético** (inferência): o marajoara é patrimônio de povos originários. Usar **geometria abstrata e citada** ("inspirado no grafismo marajoara", com crédito no rodapé) e não reproduzir peças de museu nem transformar figuras antropomórficas em personagens cômicos. O remix lúdico fica com a arte clássica europeia (domínio público) e com objetos do comércio.
- Paralelo direto do 56民族盲盒: um **mini-set "盲盒 do comércio paraense"** (vendedora de açaí, peixeiro, barbeiro, técnico de celular, ourives, sorveteiro) que representa **os clientes reais** do Francisco por profissão, no padrão 闪剪 "cidade + profissão" do relatório anterior. Fica lúdico sem caricaturar etnia.

### Gaps
- Não encontrei site de tecnologia **brasileiro/paraense** que já faça essa fusão em nível premium para servir de comparação local.
- Não li as obras zcool 56民族 e 节气 na íntegra (captcha), então os detalhes visuais vêm só do título e da categoria.
- Diretrizes formais sobre uso comercial do grafismo marajoara (IPHAN, comunidades) não foram pesquisadas.

---

## 7. Obras zcool/uisdc de destaque 2024–2026 no estilo "playful premium"

### Takeaway
O zcool não expõe publicamente uma lista de "首页推荐" verificável sem login/captcha. O que foi possível foi extrair do índice de busca (dados embutidos) título, autor, views, categoria e um campo `recommend` (1–3, significado exato **não confirmado**: provavelmente nível de recomendação editorial). Abaixo vão as obras mais próximas do estilo, separando o que foi verificado do que é só índice.

### Cited Findings
- **当中国传统纹样遇到多巴胺配色丨蛇年纹样合集** (苗喵苗喵, Xangai), aprovado em 13/11/2024, 6.387 views, `recommend`=2, ligado à campanha zcool "'蛇'我其谁，生肖创意大集结". Tradição + dopamina [verificado] — [zcool](https://www.zcool.com.cn/work/ZNzA3ODc3Njg=.html)
- **AI Web全案设计** (明则Mainz), categoria 企业官网, ~1,0 mil views, `recommend`=3 (o maior valor visto) [snippet da busca zcool; conteúdo não visto] — [zcool](https://www.zcool.com.cn/work/ZNzA5MDY2MDQ=.html)
- **墨狐 AI 写作平台 · 新版官网设计** (滴滴Asiri), 门户网站, 1.305 views, `recommend`=2, índice com data 20/04/2026 (alinhamento de data não confirmado) [snippet da busca zcool] — [zcool](https://www.zcool.com.cn/work/ZNzI4Njc2MDA=.html)
- **SuperImage官网/品牌形象设计** (酷橙frank), 企业官网, 9.525 views, `recommend`=2 (site + marca de produto de imagem por IA) [snippet da busca zcool] — [zcool](https://www.zcool.com.cn/work/ZNzM1NDY2MjA=.html)
- **给AI喂了10斤"潮流"，吐出了几张插画海报...真香！** (MoliBetty), 海报, 1.338 views, índice 27/08/2024. Ilustração "潮流" (trendy) feita com IA [snippet da busca zcool] — [zcool](https://www.zcool.com.cn/work/ZNzIzNDA4MDQ=.html)
- **【原创】AI矢量插画/56民族盲盒设计-土家族** (丸子33) e **《四季风光，三餐美味》AI矢量扁平肌理节气插画** (YaYa设计), já citadas na seção 6 [snippet da busca zcool]
- **「情绪加工厂」MasterGo 表情贴纸创意设计大赛**: concurso de adesivos de emoção da MasterGo (ferramenta de design chinesa concorrente do Ardot), ~1,6 mil views [snippet da busca zcool] — [zcool](https://www.zcool.com.cn/work/ZNTcwNzAwMzY=.html)
- **SaaS官网-等距插画的新探索** (13号小星球CHU), 企业官网, ~2,2 mil views (isométrico 2.5D para SaaS) [snippet da busca zcool] — [zcool](https://www.zcool.com.cn/work/ZNTY3MDU1NjQ=.html)
- Do relatório anterior [verificado então]: **Future now powered by XYBER** (vista explodida) — [zcool](https://www.zcool.com.cn/work/ZNzIzNzc3MDQ=.html); **Acumenbot.AI** — [zcool](https://www.zcool.com.cn/work/ZNzIwNjc2OTI=.html); **Codex 作品集网页** — [zcool](https://www.zcool.com.cn/work/ZNzM3MDM0ODA=.html); portfolio com agente IA de **沙丁鱼sardine** — [zcool](https://www.zcool.com.cn/work/ZNzQwNTY0NDg=.html)
- A curadoria anual **2025站酷百大设计榜** teve como tema "o superdesigner na era da IA" [verificado no relatório anterior] — [site oficial](https://zcooldesign100.zcool.com.cn/2025/know)
- Fora do zcool, o próprio **Ardot** é a obra-referência mais "playful premium" encontrada (Tencent Design, beta em 05/2026) — [ardot.tencent.com](https://ardot.tencent.com/)

### Inferências
- A busca por "贴纸风 网页" no zcool devolve sobretudo portfolios genéricos de páginas web (ex.: "近期网页设计" 12,6w views, "JDT网页2.0" 22,8w), e não sites com adesivos. Isso sugere que **o estilo Ardot ainda é raro como site completo** no zcool: aparece em ilustração, embalagem e campanha, menos em site. É uma janela para diferenciação.

### Gaps
- **Nenhum selo de 首页推荐/编辑精选 confirmado por obra** (a página de obra mostra esses rótulos também no menu, e o captcha bloqueou a checagem visual). O campo `recommend` é indicativo, não prova.
- Não foi possível ver imagens de nenhuma obra além da 蛇年纹样. Não confirmei que墨狐/SuperImage/AI Web全案 usem adesivos ou 3D: estão na lista por categoria e tema (site de produto de IA).
- Huaban, 小红书 e Behance não renderam exemplos verificáveis nesta rodada.

---

## 8. Direções de arte candidatas (2–3), mapeadas aos projetos reais

### Takeaway
Três caminhos, em ordem de proximidade com o Ardot: **A "Feira Remix"** (claro, adesivos, mais Ardot), **B "Letreiro de Rio"** (dopamina popular paraense, mais autoral) e **C "Jambu Noturno"** (escuro premium, evolução do "Raio-X"). Todos mantêm os princípios já fechados no relatório anterior: o trabalho real é a estrela, a IA aparece trabalhando e "reduzir movimento" tem versão estática.

### Cited Findings
- Princípios herdados: saída de IA com prompt como legenda (Kling/Jimeng), crítica ao roxo genérico e aos blobs de IA, luz animada só em estado de IA (钉钉), 60-30-10, um número por case [verificado no relatório anterior] — [relatório Raio-X](../../reports/Referências%20chinesas%20design%20portfolio%20IA.md)
- Mecânicas do Ardot a reaproveitar (anel orbital CSS3D com desfoque de profundidade, mock gigante com cursores nomeados, coverflow de demos, bento com adesivos, títulos desfoque→nítido) [verificado] — [notas Ardot](./ardot_tencent_desconstrucao.md)
- Projetos reais e números disponíveis (Peixaria Tempero & Cia: 1.265 pedidos/30 dias; Magic Food: 3.034 gerações; SK Store: 958 produtos; Araújo Joias: 240 peças, prévia privada; Ice Pop: só baseline; Brasilmar, De'la Cruz, Villa Barbearia/Cosméticos, Top Cell, Coisas di Criança sem métricas) [verificado no relatório anterior] — [relatório Raio-X](../../reports/Referências%20chinesas%20design%20portfolio%20IA.md)

### Inferências

#### Direção A — "Feira Remix" (Ardot × Ver-o-Peso) — a mais próxima do pedido
- **Conceito**: um "museu-feira" lúdico, em que obras clássicas remixadas e produtos dos clientes viram adesivos colados num caderno quadriculado. "A IA remixa o clássico; eu remixo o comércio do Pará."
- **Paleta** (proposta, ajustar em OKLCH):
  | Token | Hex | Uso |
  |---|---|---|
  | papel | `#F5F2EA` | fundo principal claro |
  | grade | `#E4DFD3` | linhas do quadriculado |
  | tinta | `#111111` | texto, CTA pílula preta (âncora) |
  | rio (azul-royal) | `#2B59FF` | bloco de bento, links |
  | jambu (lima) | `#D6F03C` | bloco de bento, estados de IA (texto preto em cima) |
  | floresta | `#0F3D2E` | bloco escuro, seção "IA ao vivo" |
  | açaí | `#4B1D5E` | bloco profundo (substitui a lavanda do Ardot) |
  | urucum | `#FF5224` | acento quente: números, carimbos, CTA secundário |
  | creme-adesivo | `#FFFDF7` | borda branca dos adesivos |
- **Tipografia**: Bricolage Grotesque (display, eixo de largura na rolagem) + Inter (texto) + Caveat (assinatura manuscrita em jambu/urucum, ex.: "feito no Pará, com IA") + JetBrains Mono (prompts e contadores).
- **Ilustração**: kit de adesivos 3D-vinil 盲盒 + arte clássica remixada **por setor**: *Moça com Brinco de Pérola* com anel/brinco da **Araújo Joias**; *Davi* com degradê e capa de barbeiro (**De'la Cruz / Villa Barbearia**); *Van Gogh* filmando um Reel em 9:16 (**estúdio de Reels: SK Store, Top Cell, Coisas di Criança**); *O Grito* segurando celular com "Pedido confirmado ✓✓" (**Peixaria / Brasilmar**); *Mona Lisa* com tigela de açaí e foto "antes/depois" (**Magic Food / Ice Pop**). Os objetos 3D vêm de fotos reais recortadas (picolé Ice Pop, peça de celular SK Store, prato da Peixaria). Rabiscos em traço e balões de WhatsApp.
- **Textura**: quadriculado no hero, grão a 5% global, halftone em gradiente jambu→menta na seção de demos, borda spray no lettering do nome, geometria marajoara abstrata só nos divisores.
- **Hero-assinatura**: o nome "Francisco Divino" em grotesk gigante com borda spray, rodeado por um **anel orbital CSS3D de ~16 adesivos** (remixes + produtos reais), com desfoque nos de trás. Ao rolar, o anel "cai" e vira o mock gigante do **painel da Peixaria** com cursores nomeados "Cliente", "IA", "Garçom" e notificações de WhatsApp chegando.
- **Mapa de seções**: coverflow de demos (briefing → Reel; foto crua → foto Magic Food; mensagem → pedido no painel) · bento de serviços (WhatsApp IA, apps/sistemas, Reels, tráfego) com adesivos vazando e "linha-pedido" ligando cards · faixa de números com carimbo urucum · CTA WhatsApp.
- **Risco**: é a mais "Ardot" e pode parecer cópia. O remix por setor e os produtos reais são o que a tornam própria.

#### Direção B — "Letreiro de Rio" (dopamina popular paraense, risografia)
- **Conceito**: a energia visual da rua e do rio paraense (letreiros pintados de barco, cartazes de festa, feira) traduzida em 多巴胺 premium: blocos de cor chapada, impressão risográfica e tipografia de abridor de letras.
- **Paleta** (proposta):
  | Token | Hex | Uso |
  |---|---|---|
  | casco (branco quente) | `#FFF8EC` | fundo |
  | breu | `#141414` | texto, contornos grossos |
  | azul-barco | `#1F4FD8` | bloco principal |
  | vermelho-letreiro | `#E5352B` | títulos, CTA |
  | amarelo-sol | `#FFD23F` | bloco, destaque |
  | verde-mata | `#0A9A5B` | bloco, sucesso/WhatsApp |
  | rosa-aparelhagem | `#FF6FB5` | acento pontual (≤5%) |
- **Tipografia**: lettering customizado do nome inspirado em letreiro de barco (sombra deslocada, contorno duplo), feito à mão ou com IA e vetorizado; Archivo variável (largura 62–125 para títulos que "esticam" como faixa de barco) no restante; Permanent Marker como acento; Space Mono nas legendas.
- **Ilustração**: colagem/scrapbook, com **fotos reais recortadas com borda branca grossa** (clientes, produtos, telas dos apps) + ilustração plana de traço grosso (estilo 国潮 "扁平+粗线") + **造景贴纸** (dioramas 2.5D: banca do Ver-o-Peso com QR do cardápio da Peixaria; balcão da SK Store; cadeira de barbeiro da De'la Cruz).
- **Textura**: risografia (desalinho de registro de 1–2px entre camadas de cor, grão grosso), halftone em fotos, spray nas bordas dos blocos.
- **Hero-assinatura**: um **barco de rio 2.5D** atravessa a tela com o nome pintado no casco em letras de abridor, levando "carga" de Reels 9:16 que tocam em loop. Ao rolar, o barco "atraca" e descarrega os cases como caixotes-cards (Peixaria, Magic Food, SK Store, Araújo, Ice Pop).
- **Mapa**: Reels em "faixa de rio" horizontal (scroll-snap) · WhatsApp IA como "conversa no cais" · sistemas como diorama explodido da Peixaria.
- **Risco**: é o mais autoral e o mais regional. Se mal dosado, cai no folclórico. Exige lettering próprio e boa curadoria de fotos.

#### Direção C — "Jambu Noturno" (escuro premium, evolução do Raio-X com alma 潮玩)
- **Conceito**: o palco escuro do relatório anterior ganha um **mascote 3D 盲盒** (um "atendente de IA" amazônico, por exemplo um boto ou tucano de vinil fosco com headset) e seções claras de papel intercaladas. Fica premium e noturno, mas simpático.
- **Paleta** (proposta, compatível com o Raio-X):
  | Token | Hex | Uso |
  |---|---|---|
  | breu | `#0C0D0B` | fundo (~55%) |
  | grafite | `#17191A` | cards |
  | papel | `#F2EEE6` | seções claras alternadas e texto |
  | jambu | `#D4F53C` | **só** IA ao vivo, 弥散 no "pensando" |
  | açaí | `#5A2A82` | 弥散 de fundo do momento IA (com jambu) |
  | urucum | `#FF5A1F` | CTA e números (≤10%) |
  | névoa | `#A7ADA6` | legendas mono |
- **Tipografia**: Bricolage Grotesque (display variável) + Instrument Serif itálica (1 palavra por título) + JetBrains Mono. Caveat só na assinatura do rodapé.
- **Ilustração**: 3D clay/vinil (黏土风) **de um único mascote** em poses (atendendo WhatsApp, editando Reel, montando app), consistente via referência de personagem, mais produtos reais em "vitrine de vidro". Sem arte clássica remixada.
- **Textura**: grão 6% sobre o escuro; 弥散 açaí+jambu com borda parcialmente nítida, só atrás do mascote e nos estados de IA; grade marajoara em linhas finas jambu a 8% no fundo do hero.
- **Hero-assinatura**: o mascote 3D no centro, **segurando um celular onde um WhatsApp real acontece**, com 3 Reels reais orbitando em anel CSS3D com desfoque de profundidade. O nome em grotesk gigante atrás do mascote, à maneira do "HEY BOT" do Acumenbot.
- **Mapa**: Raio-X da Peixaria (vista explodida) · abas por setor · antes/depois Magic Food/Ice Pop · estúdio de Reels · CTA.
- **Risco**: é a mais segura e a menos "uau Ardot". Depende do mascote ser realmente bom.

#### Comparação rápida
| | A Feira Remix | B Letreiro de Rio | C Jambu Noturno |
|---|---|---|---|
| Proximidade Ardot | Alta | Média | Média-baixa |
| Identidade Pará | Média (cor + produtos) | Alta (letreiro, barco, feira) | Média (cor + mascote) |
| Custo de produção visual | Médio (kit de 16–24 adesivos IA) | Alto (lettering + dioramas) | Médio (1 mascote em 5–6 poses) |
| Leitura no celular | Boa (fundo claro) | Boa, mas cheia | Ótima |
| Continuidade com Raio-X | Parcial | Baixa | Alta |
- Sugestão: **A como base**, com **lettering e um diorama do Ver-o-Peso vindos de B** para dar raiz local, e o **modo escuro de C** só no "momento IA" (WhatsApp ao vivo e Raio-X da Peixaria).

### Gaps
- Todas as paletas, fontes e composições são **propostas de design** derivadas das fontes, não medições. É preciso validar contraste (WCAG AA) e testar num Android intermediário.
- Não há dados de conversão para escolher entre A, B e C. Medir cliques no WhatsApp por seção na primeira versão, como recomendou o relatório anterior.
- Autorizações pendentes (faturamento da Peixaria, prévia da Araújo Joias) afetam quais adesivos e números podem aparecer.
