# Ardot (腾讯设计 / Tencent) — desconstrução ao vivo (24/11/2026)

URL: https://ardot.tencent.com/ — "腾讯设计 Ardot — AI 驱动的智能设计工具". Referência-alvo escolhida pelo usuário: "quero algo no nível deste site".
Método: navegação no Chrome do usuário (viewport 1440×659), screenshots por rolagem e inspeção do DOM/JS com javascript.

## Stack confirmada (inspeção dos chunks JS carregados)
- Next.js (App Router: `_next/static/chunks/main-app`, `layout`, `page`), CDN static.d.gtimg.com/cocraft/.
- **GSAP + ScrollTrigger** (presentes em 3 chunks, um deles junto com `preserve-3d`/`rotateY`).
- **Three.js** (chunk de 694 KB com `WebGLRenderer`), mas **nenhum `<canvas>` na página**: o hero usa **CSS3DRenderer** (29 elementos com `matrix3d`, câmera com perspectiva ~1/795). Ou seja, 3D feito com DOM/imagens, não com WebGL.
- **Swiper** (carrossel 3D das demos de IA). IntersectionObserver para disparos.
- Fonte Inter variável (100–900) + PingFang SC. Classes `txd-*` (TDesign, design system da Tencent: `t-button`).
- Vídeos MP4 de interface (`interface-video.mp4`, `...AI01/02/03.mp4`) para as demos.
- Imagem estática de fallback do hero: `carousel-static-pc.png`.

## Estrutura e efeitos, seção por seção
1. **Hero "anel orbital 3D"** (`txd-carousel-banner`): ~20 adesivos circulares (ilustrações 2.5D/3D: busto de Davi com óculos escuros e jaqueta, Van Gogh, Moça com Brinco de Pérola, relógio derretido de Dalí, rádio azul, player de música, letra "a" com cursor) girando num anel em perspectiva ao redor do logo. Cada elemento é um card de duas faces (`--back`) e recebe **`filter: blur(8px)` quando está ao fundo** → profundidade de campo falsa. Fundo papel quadriculado claro. Logo "ardot" com **textura de tinta spray/granulada nas bordas** + assinatura manuscrita verde "Your eyes, your rules". Subtítulo "智能设计工具，让灵感鲜活落地" e CTA pílula preta "开始设计".
2. **Transição hero → produto**: ao rolar, o anel some e entra um **mock gigante do app (vídeo da interface)** ocupando a largura — painel de camadas, 3 telas mobile (player "Aurora"), painel de propriedades e chat de IA com DeepSeek. **Cursores multiplayer nomeados (Amy, Lee, Zhao) se movem sobre as telas** (colaboração ao vivo encenada).
3. **"从文字到界面，AI✨协同落地每一个想法"**: seção com cantos muito arredondados que "sobe" sobre a anterior, fundo gradiente menta→verde-claro com **textura de pontos (halftone)**. Subtítulo entre colchetes de canto 「文生UI，描述即生成」 que troca ciclicamente («图片秒变设计稿»…). **Carrossel coverflow 3D** de cards inclinados (Swiper) com demo: prompt digitado ("生成一个旅游网站首页，极简风格") → site gerado aparece; outra demo: imagem → design editável (banner "新品上市 草莓奶油贝果" virando "今日推荐"). Paginação em barrinhas. Logo do DeepSeek num card lateral.
4. **Títulos com revelação "desfoque → nítido"**: os títulos de seção entram cinza-claro desfocados e ficam pretos e nítidos conforme a rolagem.
5. **Bento colorido sobre grade de linhas** ("从布局到细节 自在掌控👌设计节奏"): cards azul-royal, verde-limão e verde-escuro com ilustração em traço (skatista), fragmentos reais de UI (chat, design system com tokens), cursor interagindo, e **recortes tipo adesivo que vazam das bordas** (gato cinza, pégaso, lâmpada verde 3D, patinhas, rabisco). Uma linha curva verde fina desenha um caminho entre os cards. Emoji/ícone embutido no meio do título.
6. **Segurança/gestão**: 3 cards em gradiente pastel (lilás, azul, verde) com UI real e ícone em traço grande vazando do topo.
7. **"从设计到开发 每个细节 都精准◎落地"**: painel lavanda enorme com cards empilhados em leque, anotações de espaçamento (40/24) sobre um card de voo, painel de inspeção de código, e **glifos decorativos gigantes `* ~ # </> @`** como textura.
8. Rodapé: título + 3 botões redondos de download (macOS/Windows/Web). Nav com vidro desfocado o tempo todo; botão "voltar ao topo" redondo.

## O que faz o site "causar suspiro"
- Um **momento-assinatura no hero** (anel 3D com profundidade de campo) feito de forma barata (CSS3D, sem WebGL), com fallback estático.
- **Personalidade**: adesivos, recortes, arte clássica remixada, manuscrito, texturas (grão, halftone, quadriculado) — o oposto do "SaaS roxo genérico".
- **A IA mostrada trabalhando**: prompt → resultado em loop, cursores de pessoas colaborando, chat de IA dentro do produto.
- **Ritmo de seções**: blocos de cor saturada e cantos 40–60px que se sobrepõem na rolagem; cada seção tem um gesto (coverflow, bento, leque).
- Tipografia simples (Inter + PingFang): o espetáculo vem da composição e do movimento, não da fonte.

## Tradução para o portfolio do Francisco (hipóteses)
- Anel orbital 3D com adesivos = **os clientes/trabalhos reais** (logo da Peixaria, frame de Reel da SK Store, foto IA da Ice Pop, joia da Araújo, app da barbearia) girando ao redor do nome, com desfoque por profundidade. CSS 3D puro em React é suficiente.
- Mock gigante do app com cursores = **painel real da Peixaria / app da barbearia** com "cursores" rotulados (Cliente, IA, Garçom) e notificações de WhatsApp chegando.
- Coverflow de demos de IA = **briefing → Reel pronto**, **foto crua → foto IA (Magic Food)**, **mensagem → pedido no painel**.
- Bento com adesivos vazando = serviços (WhatsApp IA, apps, Reels, tráfego) com recortes de produtos reais dos clientes.
- Identidade local: adesivos/ilustrações com elementos do Pará (açaí, jambu, peixe, barco) no estilo "arte remixada".
