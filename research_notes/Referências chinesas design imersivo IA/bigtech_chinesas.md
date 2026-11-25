# Big techs e marcas chinesas no nível "wow" do Ardot: referências para o portfolio imersivo

Método (24/11/2026): navegador embutido do app (aba própria, viewport 800×600), screenshots a cada rolagem e um script de inspeção. Ele listou os JS carregados (`performance.getEntriesByType('resource')`), baixou cada arquivo e buscou assinaturas de biblioteca: `GreenSock`/`gsap.registerPlugin`, `ScrollTrigger`, `WebGLRenderer`, `CSS3DRenderer`, `bodymovin`/`lottie`, `@rive-app`, `swiper`, `lenis`, `PIXI`, `splinetool`, `framer-motion`/`useMotionValue` e `@react-three`/`useFrame`. Também contou `<canvas>`, `<video>`, elementos `sticky` e altura da página, e conferiu globais (`window.gsap`, `__NEXT_DATA__`, `__NUXT__`, `jQuery`).

Limitações gerais:
- Viewport pequeno.
- Com o painel oculto, as cenas WebGL não pintam, e um screenshot (Insta360) falhou por isso.
- Detecção por regex: um "hit" mostra que a biblioteca está no bundle, não que é usada naquela dobra.
- Itens marcados **(não verificado)** não foram confirmados visualmente.

Ardot (referência-alvo) não foi refeito. Ver `ardot_tencent_desconstrucao.md`.

## 1. Catálogo: os sites comparáveis, desconstruídos

### Takeaway
Dos 18 sites abertos, 11 têm nível de acabamento comparável ao Ardot: Trae, Coze, Jimeng, Kling, Xiaomi YU7, HyperOS 4, DJI Mavic 4 Pro, Insta360 X5, Bambu Lab H2D, vivo iQOO 15 e Genshin. Hunyuan (site principal) e Tongyi Lingma valem por pontos isolados (estética editorial e mascote 3D). Hunyuan 3D, Qwen, Lark/Feishu e Pop Mart ficaram abaixo do nível ou inacessíveis. O "wow" chinês vem menos de WebGL e mais de **vídeo em quantidade, GSAP ScrollTrigger, carrosséis Swiper e UI de produto encenada**.

### Cited Findings

**A. Produtos de IA (Tencent, ByteDance, Kuaishou, Alibaba)**

- **Trae (ByteDance, IDE com agentes)**: [trae.ai](https://www.trae.ai/)
  - Hero: fundo preto com um **mosaico de pixels/voxels quadrados em WebGL**, verde-acinzentado, formando uma onda/galáxia em diagonal. Título "Ship Faster with TRAE" em Inter, grande e alinhado embaixo à esquerda.
  - Efeitos:
    - etiquetas numeradas `[00] [01] [02]` em verde-neon monoespaçado sobre cards de features;
    - diagramas de linhas finas com nós (projetos ligados ao logo TRAE no centro);
    - mock de agente no terminal ("SOLO") e janela da IDE com lista de tarefas;
    - carrossel horizontal com setas.
  - Linguagem visual: preto + verde-neon (#3f3 aprox., CTA "Download"), estética de terminal/engenharia, Inter.
  - Como a IA aparece: UI real encenada (agente rodando comandos, cards "Agent/User", projetos em paralelo).
  - Stack: 4 `<canvas>` (o do hero tem 1259×844 e outro tem 1952×488). Bundles com **three.js (WebGLRenderer) + React Three Fiber**, **GSAP + ScrollTrigger** e **Rive**. 44 JS, 0 vídeo, página de 6067 px. CDN `traecdn.ai`.
- **Coze / 扣子 (ByteDance, agentes de trabalho)**: [coze.cn/overview](https://www.coze.cn/overview)
  - Hero: off-white quente, **6 anéis coloridos finos em fila** (pastel → preto), título em **serifa chinesa** "工作交给扣子 / 创造不必等待", dois CTAs pílula (preto e branco).
  - Efeitos:
    - "app gigante" de chat com o agente executando tarefas: checklist com spinners ("正在读取文件夹…"), card de entregável com mini gráfico de barras;
    - painel com abas "你的电脑 / 云端服务器 / 云手机" mostrando o agente agindo em cada ambiente;
    - trio de cards com mock de celular, nuvem e calendário;
    - cards de cantos grandes sobre fundo bege.
  - Tipografia: **Source Han Serif SemiBold** nos títulos.
  - Títulos de seção: "招募你的 AI 同事", "你可以离开，工作不会停下", "到了时间，Agent 自己开工" etc.
  - Stack: Next.js, 52 imagens, 0 canvas, 0 vídeo. Nenhuma biblioteca de animação detectada, então animações próprias/CSS (não verificado). Página de 6684 px.
- **即梦 Jimeng AI (ByteDance/剪映, geração de imagem e vídeo)**: [jimeng.jianying.com](https://jimeng.jianying.com/)
  - Hero: **vídeo full-bleed gerado por IA** (águas-vivas luminosas em azul profundo) com logo "即刻造梦" em lettering itálico e CTA "前往即梦".
  - Efeitos:
    - cada feature é um **vídeo gerado** dentro de card arredondado, com um **chip-rótulo da técnica sobre o vídeo** ("保持镜头");
    - fundo em gradiente azul-royal;
    - seções em sequência: "流畅运镜", "从首帧到尾帧，精准掌控", "中文创作", "智能画布";
    - tabela de planos no fim.
  - Fonte Albert Sans + PingFang.
  - Stack: **Lenis** (rolagem suave), **Framer Motion** (provável, por `useMotionValue`), **Swiper**. 9 vídeos, 3 canvas pequenos (300×150, provavelmente utilitários), página de 6590 px.
- **Kling AI (Kuaishou, vídeo por IA)**: [kling.ai](https://klingai.com/) (redireciona)
  - Hero: preto, vídeo ao fundo, título "All-New Kling 4.0" em **serifa itálica** aparecendo em fade.
  - Efeitos:
    - carrossel de **vídeos grandes com "peek" do próximo card** e setas, legenda + bolinhas de paginação;
    - seção "Industry Applications" com **cases reais**: curtas premiados em Cannes, filme da Longchamp "Paris Vertigo", série "House of David" da Amazon Prime;
    - seções "Canvas" e "MCP / CLI".
  - Stack: Vite (chunks `index-*.js`, `below-fold-*.js`, `use-near-viewport-media-*.js`, ou seja, **mídia carregada só perto da viewport**), Swiper. **34 vídeos**, 184 imagens, 0 canvas.
- **Tencent Hunyuan / 腾讯混元 (site principal, rebatizado "Hy")**: [hunyuan.tencent.com](https://hunyuan.tencent.com/)
  - Hero: carrossel de banners com **ilustração geométrica de "construção"**: triângulo hachurado, linhas de cota, grade tracejada, pontos de controle, "flash" em serifa itálica manuscrita e "Hy" em serifa grande.
  - Efeitos:
    - círculos/elipses sobrepostos em traço fino com um disco amarelo-limão (post "Hyra 2.0", datado 2026-11-01);
    - lista editorial de pesquisas com datas e equipes, no estilo laboratório de pesquisa;
    - seção "Co-design".
  - Fundo #F8FAFC, PingFang.
  - Stack: Vite + Swiper, 4 vídeos, 0 canvas.
  - Não é imersivo; vale como **referência de estética editorial "diagrama técnico"**.
- **Tencent Hunyuan 3D**: [3d.hunyuan.tencent.com](https://3d.hunyuan.tencent.com/)
  - **Redireciona para tela de login** (não entrei). Atrás do login há um **piso de pontos em onda** escuro.
  - Bundles com three.js + React Three Fiber + Swiper.
  - Sem landing pública avaliável.
- **Tongyi Lingma / 通义灵码 (Alibaba, assistente de código)**: [lingma.aliyun.com](https://lingma.aliyun.com/)
  - Hero: **mascote 3D**, um robô de cabeça-TV com "Enter ↵" na tela e moletom roxo com estrelinha. Ao lado, texto de terminal digitando ("Registering for 2.0 Update…"). Abaixo, mock de IDE com código e chat.
  - Fundo escuro com glow roxo.
  - Stack: Umi.js (framework React da Alibaba) + Swiper, 1 vídeo.
  - Em 11/2026 o site abre um modal avisando que o produto virou **Qoder CN**.
- **Qwen (Alibaba)**: [qwen.ai/home](https://qwen.ai/)
  - Caixa de prompt central ("Pergunte ao Qwen"), chips de modo, screenshot do app em moldura gradiente azul-lilás e cards em gradiente pastel com chip central.
  - Sem bibliotecas de animação detectadas, 0 vídeo.
  - **Abaixo do nível**: SaaS limpo e genérico.
- **Lark (versão global do Feishu/飞书)**: [feishu.cn](https://www.feishu.cn/)
  - De fora da China redireciona para [larksuite.com](https://www.larksuite.com/en_sg/?from_site=feishu).
  - Hero centrado "The workspace where AI delivers" (palavra "AI" em gradiente), faixa de logos de clientes (7-Eleven, Xiaomi, Pop Mart…), abas por departamento com mock de UI e grade de ícones de módulos.
  - Fonte proprietária "Lark Circular". Lottie no bundle, 5 vídeos, 490 imagens.
  - Nível médio. Não consegui ver a landing chinesa do Feishu.

**B. Hardware e produto (Xiaomi, Huawei, vivo, DJI, Insta360, Bambu Lab)**

- **Xiaomi YU7 (SUV elétrico)**: [xiaomiev.com/yu7](https://www.xiaomiev.com/yu7)
  - Hero: paisagem de salar ao entardecer, **"YU7" gigante em branco atrás do carro**, com o carro na frente das letras (camadas de profundidade). Embaixo, a embaixadora em recorte à direita, assinatura manuscrita, preço "23.35万起" e dois CTAs.
  - Efeitos:
    - transição para vídeo panorâmico do carro na estrada;
    - **carrossel com card central grande e laterais "espiando"** cortadas (traseira/dianteira do carro);
    - seções pretas com texto pequeno e paginação de cores;
    - grids de detalhe (roda, pinça vermelha).
  - Fonte **MiSans VF** (variável, proprietária).
  - Stack: **GSAP + ScrollTrigger**, Swiper (3 chunks), chunk com three.js (não confirmei onde é usado), 4 vídeos, 168 imagens. Chunks no padrão Next.js (provável).
- **Xiaomi HyperOS 4 / 小米澎湃OS 4**: [hyperos.mi.com](https://hyperos.mi.com/)
  - Hero: preto, provavelmente vídeo de abertura (não pintou com o painel oculto).
  - Efeitos:
    - "本次更新亮点": **carrossel de cards de vídeo com cantos grandes**, o primeiro com uma **cápsula de vidro fosco 3D** sobre gradiente azul;
    - faixa larga **desfocada em cores pastel** sob o título "营造有温度、鲜活的数字空间" (sugere revelação de desfocado para nítido, não verificado);
    - mocks de celular com relógio gigante;
    - narrativa por títulos curtos: "柔光玻璃，会呼吸的材质", "一气呵成，流畅到底".
  - Stack: Next.js, **34 vídeos**, Swiper, 101 imagens, MiSans, página de 19 125 px.
- **Huawei HarmonyOS**: [consumer.huawei.com/cn/harmonyos](https://consumer.huawei.com/cn/harmonyos/)
  - **Redireciona para a página do HarmonyOS 4** (2023), então não é a mais recente.
  - Hero: **"4" inflado em 3D azul brilhante** (estilo balão/líquido), com bolhas azuis e o logo HarmonyOS.
  - Efeitos:
    - títulos de **duas palavras gigantes quebradas em duas linhas** ("玩转/个性", "效率/高手", "玩乐/同享", "安心/畅玩") abrindo cada capítulo;
    - **ondas de transição entre seções** (`section-notice-wave`, `section-share-wave`, `section-safe-wave`).
  - Stack: **GSAP + ScrollTrigger + Swiper + jQuery** (globais `window.gsap`, `window.Swiper`), 28 vídeos, Manrope, página de 14 591 px.
- **vivo iQOO 15**: [vivo.com.cn/vivo/iqoo15](https://www.vivo.com.cn/vivo/iqoo15/)
  - Hero: preto/vermelho, "iQOO 15 未来性能旗舰" e **"跨代领先" gigante**, com dois celulares em ângulo com reflexos vermelhos.
  - Na rolagem, tela preta com **anel de luz vermelho/branco** girando em volta do texto "超越换代 / 跨代登场".
  - Stack: Nuxt + **GSAP + ScrollTrigger.min.js + Swiper + jQuery**, 20 vídeos, 319 imagens, **página de 50 679 px**.
  - Um artigo do Juejin desconstrói a técnica de **vídeo controlado pela rolagem** desta página: `ScrollTrigger` com `scrub` (true ou 0,2), seção alta com `sticky h-screen`, `video.currentTime = progress * duration`, vídeo `muted playsInline preload="auto"` e ffmpeg `-g 1` (todo frame é keyframe) para o seek não engasgar. A altura usada é ~8 px de rolagem por frame a 60 fps (vídeo de 4 s = 1920 px) — [Juejin](https://juejin.cn/post/7586587644823928866).
- **DJI Mavic 4 Pro**: [dji.com/mavic-4-pro](https://www.dji.com/cn/mavic-4-pro)
  - Redirecionou para /br, com conteúdo em PT-BR.
  - Hero: vídeo aéreo full-bleed (geleira), título centralizado e CTAs "Onde comprar" / "Assistir vídeo".
  - Efeitos:
    - frase-manifesto com **destaques coloridos em laranja** no meio do parágrafo;
    - close do gimbal com spec em sobreposição;
    - **título em gradiente laranja** ("Domine cada ângulo") sobre preto;
    - bento de specs ("Tempo de voo de 51 min");
    - faixas de vídeo panorâmico com legenda;
    - sub-nav fixa (Comparar/Especificações/Vídeos).
  - Stack: **Next.js**, 15 vídeos, **9 elementos sticky** (rolagem pinada com CSS sticky), **página de 36 332 px**. Sem GSAP detectado, só Swiper no rodapé, então provavelmente um motor de rolagem próprio.
- **Insta360 X5**: [insta360.com/product/insta360-x5](https://www.insta360.com/product/insta360-x5)
  - Screenshots falharam (painel oculto). Inspeção só pelo DOM.
  - Fundo preto. Seções `sec-first`, **`sec-bento`**, `sec-8k-video`, `sec-active-HDR`, **`sec-ai-director`**, `page-ai-powered`, `page-shot-lab`, **`sec-compare`** (comparativo), `sec-specs`.
  - Stack: Next.js + **GSAP + ScrollTrigger** (3 chunks) + Swiper, **59 vídeos**, 181 imagens, 7 sticky, **página de 39 353 px**.
- **Bambu Lab H2D (impressora 3D)**: [bambulab.com/en/h2d](https://bambulab.com/en/h2d)
  - Hero: produto saindo do **preto total com luz de recorte** (vídeo), "Rethink Personal Manufacturing".
  - Efeitos:
    - **bento escuro** de cards com foto/vídeo e título ("Dual-Nozzle", "AI-Powered Simplicity" com visualização das câmeras/sensores);
    - **galeria "Endless Possibilities"** de objetos feitos com a máquina (tênis, abajur-borboleta, armadura, cartão), cada card com **chips das técnicas usadas** ("3D Printing", "Laser Cutting");
    - palavras-chave em **verde da marca** no meio do texto;
    - sub-nav fixa com "Buy".
  - Stack: Next.js + **GSAP + ScrollTrigger + Lenis + Swiper**, 14 vídeos, fonte Manrope, **página de 36 815 px**.

**C. Games/entretenimento**

- **Genshin Impact (HoYoverse)**: [genshin.hoyoverse.com/pt](https://genshin.hoyoverse.com/pt/)
  - **Loader de marca**: emblema dourado com linhas de constelação.
  - Depois, **cena-conceito em WebGL** (`webgl-element`, canvas de 1920×1152): mesa ilustrada com sextante, cartas e pingente-Visão, feixes de luz e texto poético em serifa sobreposto. Tem **botão de áudio** (`controller__audio--on/off`) e entrada para vídeo (`poster__video--entry`).
  - Stack: **Nuxt + Vue + jQuery**, **GSAP + ScrollTrigger + three.js** no mesmo bundle, Swiper.
  - Carrega devagar (~14 s até a cena aparecer neste ambiente).

**D. Descartados como referência de "wow"**

- **Pop Mart**: [popmart.com/br](https://www.popmart.com/br) é e-commerce Next.js comum (0 canvas, 0 vídeo, 2 imagens na primeira carga).
- **Qwen**: ver acima.
- **Hunyuan 3D**: login obrigatório.
- **Lark**: SaaS padrão.

**E. Contexto da comunidade (busca em chinês)**

- Não encontrei desconstruções públicas e detalhadas dos sites de Xiaomi, DJI ou Tencent. O material chinês disponível é de tutoriais e recriações; a exceção é o caso vivo — [busca/Juejin](https://juejin.cn/post/7586587644823928866).
- Um artigo do Juejin recria em three.js um efeito "estilo SU7" com túnel, ondas e reflexo no chão; a atribuição a three.js é inferência do autor — [Juejin](https://juejin.cn/post/7452197418593566770).

### Inferences
- **Vídeo é o meio principal, não WebGL.** Contagens de `<video>`: Insta360 59, HyperOS 34, Kling 34, Huawei 28, vivo 20, DJI 15, Bambu 14. Canvas WebGL real só apareceu em Trae (hero), Genshin (cena de abertura) e Hunyuan 3D. O padrão é reservar o 3D a um único momento-assinatura, como o Ardot faz com CSS3D.
- **GSAP + ScrollTrigger é o padrão da indústria chinesa** em páginas de produto: Xiaomi, Huawei, vivo, Insta360, Bambu, Genshin, Trae e Ardot. **Swiper aparece em quase todos** (14 de 18). Lenis só em Bambu e Jimeng. Lottie só no Lark. Spline e PIXI em nenhum.
- Os sites de IA dividem-se em dois modos. **Ferramentas** (Coze, Trae, Lingma, Ardot) mostram a IA como UI encenada: agente executando passos, cursores, terminal. **Geradores de mídia** (Jimeng, Kling) mostram o resultado em tela cheia com o rótulo da técnica.
- Páginas de hardware são longuíssimas (36–50 mil px) e pinadas. Um portfolio pessoal deve pegar o **ritmo** (capítulos com título curto e grande + mídia), não o comprimento.

### Gaps
- Feishu (飞书) chinês, Doubao, Yuanbao, ISUX/CoDesign, OnePlus, Meituan, NetEase e Xiaohongshu não foram abertos (tempo/redirecionamento geográfico). Hunyuan 3D exige login.
- As cenas WebGL (hero do Trae, abertura do HyperOS, Insta360) não foram vistas em movimento. Com o painel oculto o browser não pinta frames, então a descrição do movimento é parcial.
- A página atual do HarmonyOS 5/6 não foi localizada (a URL genérica redireciona para a do HarmonyOS 4).
- A detecção de bibliotecas por regex pode gerar falso positivo (ex.: "framer-motion" no Jimeng, three.js no YU7 sem canvas visível).

## 2. Padrões recorrentes do "wow" das big techs chinesas

### Takeaway
O "wow" chinês se repete em 8 gestos: (1) um único momento-assinatura no hero; (2) palavra/número gigante atrás ou em volta do objeto; (3) capítulos com título curto e enorme; (4) vídeo em todo lugar, muitas vezes controlado pela rolagem; (5) IA provada por UI encenada ou por resultado real rotulado; (6) bento de cards com cantos grandes; (7) carrossel com peek/coverflow; (8) material/textura própria (vidro, inflado, grão, pixel, serifa editorial).

### Cited Findings
- **Momento-assinatura único no hero**:
  - anel orbital CSS3D — Ardot (nota anterior);
  - mosaico de pixels WebGL — [Trae](https://www.trae.ai/);
  - "4" inflado azul — [HarmonyOS](https://consumer.huawei.com/cn/harmonyos/);
  - vídeo gerado de águas-vivas — [Jimeng](https://jimeng.jianying.com/);
  - mascote robô 3D — [Lingma](https://lingma.aliyun.com/);
  - cena ilustrada com luz e som — [Genshin](https://genshin.hoyoverse.com/pt/).
- **Tipografia gigante atrás ou em volta do objeto**:
  - "YU7" atrás do carro — [Xiaomi](https://www.xiaomiev.com/yu7);
  - "跨代领先" e anel de luz em volta do texto — [vivo](https://www.vivo.com.cn/vivo/iqoo15/);
  - pares de palavras gigantes por capítulo — [HarmonyOS](https://consumer.huawei.com/cn/harmonyos/).
- **Destaque colorido no meio do texto** (palavras-chave na cor da marca): laranja em [DJI](https://www.dji.com/cn/mavic-4-pro), verde em [Bambu](https://bambulab.com/en/h2d), "AI" em gradiente no [Lark](https://www.feishu.cn/).
- **IA encenada em UI**:
  - agente executando checklist com spinners — [Coze](https://www.coze.cn/overview);
  - agente no terminal + projetos paralelos — [Trae](https://www.trae.ai/);
  - terminal digitando + IDE — [Lingma](https://lingma.aliyun.com/);
  - cursores multiplayer e prompt → UI — Ardot.
- **Prova por resultado real rotulado**:
  - chip da técnica sobre o vídeo — [Jimeng](https://jimeng.jianying.com/);
  - cases com marcas e prêmios (Cannes, Longchamp, Amazon) — [Kling](https://klingai.com/);
  - objetos feitos + chips das técnicas — [Bambu](https://bambulab.com/en/h2d).
- **Bento/cards de cantos grandes**: [Bambu](https://bambulab.com/en/h2d), [DJI](https://www.dji.com/cn/mavic-4-pro), [Insta360 `sec-bento`](https://www.insta360.com/product/insta360-x5), [HyperOS](https://hyperos.mi.com/), [Coze](https://www.coze.cn/overview).
- **Carrossel com peek/coverflow**: [Xiaomi YU7](https://www.xiaomiev.com/yu7), [Kling](https://klingai.com/), [HyperOS](https://hyperos.mi.com/), Ardot (Swiper coverflow).
- **Vídeo controlado pela rolagem** (`scrub` + `currentTime`, ffmpeg `-g 1`, seção sticky) — [vivo / Juejin](https://juejin.cn/post/7586587644823928866). Também há páginas pinadas com `sticky` no [DJI](https://www.dji.com/cn/mavic-4-pro) (9 elementos) e no [Insta360](https://www.insta360.com/product/insta360-x5) (7).
- **Materiais próprios**:
  - vidro fosco ("柔光玻璃") — [HyperOS](https://hyperos.mi.com/);
  - inflado/líquido — [HarmonyOS](https://consumer.huawei.com/cn/harmonyos/);
  - pixel/voxel — [Trae](https://www.trae.ai/);
  - diagrama geométrico + serifa itálica — [Hunyuan](https://hunyuan.tencent.com/);
  - serifa chinesa sobre bege — [Coze](https://www.coze.cn/overview).
- **Fontes proprietárias** como marca: MiSans VF ([Xiaomi](https://www.xiaomiev.com/yu7)) e Lark Circular ([Lark](https://www.feishu.cn/)).
- **Sub-nav fixa de produto com CTA** sempre visível: [DJI](https://www.dji.com/cn/mavic-4-pro), [Bambu](https://bambulab.com/en/h2d), [vivo](https://www.vivo.com.cn/vivo/iqoo15/).

### Inferences
- A estrutura que se repete é **"hero-assinatura → manifesto curto → capítulos (título enorme + mídia) → bento → prova/galeria → CTA"**. Muda só o material.
- Há **duas temperaturas**. Escura e cinematográfica (Trae, Kling, Bambu, DJI, vivo, Lingma) passa potência/tecnologia. Clara e calorosa (Ardot, Coze, HyperOS, Hunyuan) passa ferramenta amigável e criativa. Para um especialista que atende negócios locais, a clara-calorosa com um capítulo escuro de contraste (ex.: Reels/vídeo) combina mais.
- O que separa esses sites do "portfolio chato" não é a biblioteca: é **ter um conceito de material** (vidro, pixel, adesivo, serifa) e **mostrar trabalho real em movimento**.

### Gaps
- Não medi desempenho (LCP/peso) desses sites. O de Genshin claramente sacrifica tempo de carga, mas não tenho números.
- Não verifiquei o comportamento mobile de nenhum deles: o viewport foi desktop pequeno.

## 3. Ranking dos efeitos mais transferíveis para o portfolio (IA para negócios locais)

### Takeaway
Os 10 efeitos abaixo estão em ordem de impacto ÷ custo para o stack atual do projeto (Vite + React 18 + Tailwind + Framer Motion, sem GSAP). Todos rodam com Framer Motion (`useScroll`/`useTransform`) e CSS 3D, sem WebGL obrigatório. O nº 1 e o nº 2 dão o "suspiro" e os nº 3–5 dão a prova.

### Cited Findings (de onde vem cada efeito)

1. **Palavra gigante atrás do objeto + objeto na frente** ([Xiaomi YU7](https://www.xiaomiev.com/yu7), [vivo](https://www.vivo.com.cn/vivo/iqoo15/), [HarmonyOS](https://consumer.huawei.com/cn/harmonyos/)).
   - No portfolio: "FRANCISCO" ou "IA" enorme atrás da foto recortada ou de um celular com Reel tocando.
   - Custo baixo (camadas z-index + parallax leve com `useScroll`).
2. **Momento-assinatura 3D barato no hero**: anel orbital CSS3D do Ardot, ou a versão "mosaico de pixels" do [Trae](https://www.trae.ai/).
   - No portfolio: anel girando com logos e frames de clientes, ou mosaico de pixels que forma o rosto/nome.
   - Custo médio (CSS 3D em React; o mosaico pode ser canvas 2D em vez de WebGL).
3. **IA encenada em UI real, passo a passo** ([Coze](https://www.coze.cn/overview), [Trae](https://www.trae.ai/), [Lingma](https://lingma.aliyun.com/)).
   - No portfolio: conversa de WhatsApp com o bot do cliente → checklist com spinners ("lendo cardápio… montando pedido…") → pedido aparecendo no painel.
   - Custo baixo/médio (componentes React + `AnimatePresence`).
4. **Vídeo controlado pela rolagem** ([vivo](https://www.vivo.com.cn/vivo/iqoo15/) e técnica do [Juejin](https://juejin.cn/post/7586587644823928866)).
   - No portfolio: "foto crua → foto IA" ou "briefing → Reel pronto" avançando com a rolagem.
   - Requer seção `sticky`, `video.currentTime = progress*duration` via `useScroll` e vídeo exportado com ffmpeg `-g 1`, `muted playsInline`.
   - Custo médio (peso do vídeo).
5. **Galeria de resultados com chips da técnica** ([Bambu](https://bambulab.com/en/h2d), [Jimeng](https://jimeng.jianying.com/), [Kling](https://klingai.com/)).
   - No portfolio: cards de Reels e fotos de clientes com chips "Remotion 3D", "Foto IA", "Meta Ads", "WhatsApp IA" e o resultado ("+X pedidos").
   - Custo baixo.
6. **Bento de serviços com cantos grandes, mídia dentro e recortes vazando** ([Bambu](https://bambulab.com/en/h2d), [Insta360](https://www.insta360.com/product/insta360-x5), [HyperOS](https://hyperos.mi.com/), Ardot).
   - Custo baixo.
7. **Carrossel com peek/coverflow de vídeos verticais** ([Xiaomi YU7](https://www.xiaomiev.com/yu7), [Kling](https://klingai.com/), [HyperOS](https://hyperos.mi.com/)).
   - No portfolio: Reels 9:16 dos clientes.
   - Custo baixo (CSS scroll-snap ou Embla). Swiper é o padrão chinês, mas não é obrigatório.
8. **Capítulos com título curto e enorme + palavra-chave na cor da marca** ([HarmonyOS](https://consumer.huawei.com/cn/harmonyos/) "效率/高手", [DJI](https://www.dji.com/cn/mavic-4-pro), [Bambu](https://bambulab.com/en/h2d)).
   - Pode ser combinado com a revelação "desfocado → nítido" do Ardot.
   - Custo baixo.
9. **Material/estética próprios**: vidro fosco ([HyperOS](https://hyperos.mi.com/)), serifa editorial calorosa ([Coze](https://www.coze.cn/overview)), diagrama técnico com serifa itálica ([Hunyuan](https://hunyuan.tencent.com/)).
   - No portfolio: serifa nos títulos + texturas (grão/halftone) e adesivos com elementos do Pará.
   - Custo baixo, decisão de direção de arte.
10. **Mascote/objeto 3D de marca** ([Lingma](https://lingma.aliyun.com/) robô, [HarmonyOS](https://consumer.huawei.com/cn/harmonyos/) "4" inflado).
    - No portfolio: um mascote/ícone 3D gerado por IA (imagem estática ou loop curto), recurso que o próprio Francisco sabe produzir.
    - Custo baixo se for imagem/vídeo, alto se for WebGL interativo.

Evitar ou deixar por último: **intro com loader longo + som** no estilo [Genshin](https://genshin.hoyoverse.com/pt/) (~14 s para aparecer neste ambiente) e páginas de 36–50 mil px como as de hardware. Para um portfolio que precisa converter no WhatsApp, isso custa atenção.

### Inferences
- O GSAP não é necessário. O projeto já usa Framer Motion com motion values (regra do AGENTS.md), e `useScroll`/`useTransform` cobrem parallax, scrub de vídeo, revelação de títulos e o anel 3D. Trocar de biblioteca só se justificaria por pinagem complexa em cadeia, que um portfolio não precisa.
- A combinação com maior chance de "suspiro":
  - hero com nome gigante + anel de trabalhos reais (efeitos 1 e 2);
  - capítulo escuro com Reel controlado pela rolagem (4);
  - capítulo claro com bot de WhatsApp encenado (3);
  - galeria com chips de resultado (5).
- Respeitar "reduzir movimento": o anel para, o vídeo vira poster com play e os spinners viram estado final.

### Gaps
- Faltam números de conversão/engajamento que provem que esses efeitos aumentam contatos num portfolio pessoal. Não há fontes.
- Não testei o custo real (peso, FPS no celular médio brasileiro) de vídeo com `-g 1`. O artigo do Juejin não quantifica o aumento de tamanho do arquivo.
