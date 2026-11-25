# Referências globais (não-chinesas) de sites de IA / creative-tech no nível "uau" do Ardot — 2025–2026

Escopo: referências secundárias, **todas não-chinesas**, para o portfolio premium de um especialista em IA + marketing + apps no Brasil. O Ardot (Tencent) já foi desconstruído em `ardot_tencent_desconstrucao.md` e não é repetido aqui.

Método (24/11/2026): navegador embutido (aba própria, janela 800×600, prints a 0,4–0,5 durante a rolagem) + JavaScript na página para listar os scripts carregados e procurar nomes de bibliotecas no código (gsap, ScrollTrigger, SplitText, three/WebGLRenderer, CSS3DRenderer, R3F, lottie, rive, lenis, spline, ogl, pixi, motion, shaders GLSL, WebGPU) e contar `<canvas>`, `<video>` e elementos com `matrix3d`. Prêmios e datas vêm das páginas da Awwwards; detalhes de implementação dos portfolios vêm dos estudos de caso no Codrops.

Limites do método:
- A procura por bibliotecas é por regex no código baixado: um "acerto" indica que a biblioteca está no bundle, não prova que ela é usada no herói. Em sites com mais de 220 scripts, nem tudo foi lido.
- **Celular não foi testado ao vivo.** Os comentários sobre celular vêm de estudos de caso ou de sinais no DOM e estão marcados como tal.
- Alguns prints saíram pretos (Raycast no meio da página, Stas Bondar, Jesper Landberg) porque a aba ficou oculta durante o carregamento. Nesses casos a descrição vem do texto da página e das fontes escritas.

---

## 1. Sites de produto de IA / creative-tech: desconstrução

### Takeaway
Os melhores sites de produto de IA de 2025–2026 quase não usam WebGL "de vitrine". O "uau" deles vem de **o produto ser o herói**: a caixa de prompt é a primeira coisa da página (Lovable, Framer, Spline), ou a própria interface é recriada em DOM e dá para mexer nela (Cursor, Linear). O 3D pesado aparece só quando o produto é 3D (Spline, Rive, Raycast).

### Cited Findings

**Linear — https://linear.app/ [não-chinês]**
- Herói: título "The product development system for teams and agents" que entra **desfocado e vai ficando nítido** (o print a 3 s pegou o título ainda borrado), em fundo quase preto. Logo abaixo, uma faixa de logos de clientes (OpenAI, Vercel, Figma, Cursor, Coinbase, Ramp) e o texto "A new species of product tool" — [linear.app, inspeção ao vivo](https://linear.app/)
- Stack detectada: Next.js; **0 canvas, 0 vídeo, 228 SVG**, 3 elementos `matrix3d`; fontes Inter Variable + Berkeley Mono (mono); nenhuma biblioteca de animação reconhecida nos 70 primeiros dos 198 scripts lidos. O produto é mostrado com ilustrações de interface em SVG/DOM, não com vídeo — [linear.app](https://linear.app/)
- Linguagem visual: escuro monocromático, cinzas finos, tipografia grande e sóbria; o luxo vem da contenção — [linear.app](https://linear.app/)

**Framer — https://www.framer.com/ [não-chinês]**
- Herói: "Framer is the pro website builder with a world-class design agent", com uma **caixa de chat de IA ("New Chat", "Ask Framer…") com brilho azul neon** em baixo, que vira um quadro de interface ao rolar. Depois vêm uma faixa de logos (Dribbble, Zapier, Miro, Perplexity, DoorDash) e um mock grande do editor com vídeo (paisagem com grama e joaninha) e a legenda "Start with the agent — describe what you need, and the design agent builds layouts, sections, and advanced components in seconds" — [framer.com](https://www.framer.com/)
- Stack: feito no próprio Framer (meta generator "Framer ad70b6d"); **Lenis** (rolagem suave); 0 canvas, 1 vídeo; 8 famílias de fonte carregadas (EB Garamond, Geist, Inter Tight, Mona Sans, JetBrains Mono, VT323…) porque o site exibe modelos — [framer.com](https://www.framer.com/)
- Demonstração da IA: prompt → layout gerado dentro de um mock do editor (vídeo + DOM) — [framer.com](https://www.framer.com/)

**Spline — https://spline.design/ (abriu em /pt-br) [não-chinês]**
- Herói: "A ferramenta de **design 3D** para sua equipe e seus agentes": a expressão "design 3D" fica dentro de uma **caixa de seleção com alças, como um objeto selecionado no editor**. Abaixo há um mock do editor com campo de prompt, um título "Do prompt à produção…" e cards numerados (01 Prompt, 02 Conecte/MCP, 03 O editor, 04 Publique) com mini cenas 3D — [spline.design](https://spline.design/)
- Stack: Next.js; **4 canvas**; runtime do Spline (11 chunks), Three.js (`WebGLRenderer`), indícios de R3F, código **WebGPU** e shaders GLSL; 7 elementos `matrix3d`; fontes Spline Sans/Mono, Brockmann, Geist — [spline.design](https://spline.design/)
- Demonstração da IA: prompt → cena 3D, com os cards mostrando o fluxo agente → editor → publicação — [spline.design](https://spline.design/)

**Lovable — https://lovable.dev/ (abriu em /pt-br) [não-chinês]**
- Herói: "Crie algo com a Lovable". **A caixa de prompt É o herói**, centralizada sobre um **gradiente granulado** (rosa, azul, laranja e vermelho, desfocado, que sobe do rodapé da dobra). Depois vem "Uma plataforma." com cards de etapas ("Você traz a ideia…", "Refine seu design e publique") mostrando pedaços reais de UI — [lovable.dev](https://lovable.dev/)
- Stack: SPA em Vite (`vendor-motion-*.js` = **Motion/Framer Motion**); **0 canvas, 0 vídeo** (o gradiente é imagem/CSS, sem WebGL); fontes Camera Plain Variable + Roboto Mono; 281 scripts — [lovable.dev](https://lovable.dev/)
- Lição: o efeito mais característico (gradiente granulado + prompt) é **barato**: imagem ou CSS, nada de shader — [lovable.dev](https://lovable.dev/)

**Cursor — https://cursor.com/ (abriu em pt-BR) [não-chinês]**
- Herói: "Cursor é seu agente de programação…" + uma **demonstração interativa da interface em DOM** (o texto alternativo diz "an interactive demo… showing multiple Cursor interfaces: Cursor Desktop, Cursor CLI"), com lista de agentes "EM ANDAMENTO / PRONTO PARA REVISÃO", tarefas com tempo (10m, 30m, 45m), diff "+135 −21" e preview em `localhost:3000` — [cursor.com](https://cursor.com/)
- Stack: Next.js; **0 canvas**, 1 vídeo (hls.js para streaming); sem GSAP/three detectados — [cursor.com](https://cursor.com/)
- Lição: a "interface que parece viva" é DOM + estados encenados. Pesa menos que vídeo e dá para ler e selecionar — [cursor.com](https://cursor.com/)

**Runway — https://runwayml.com/ (redireciona para runway.com) [não-chinês]**
- Herói: "Intelligent tools for scaling content and teams", com faixa de parceiros e três plataformas ("Runway Creative…"); foco em vídeo gerado — [runway.com](https://runway.com/)
- Stack: Next.js; **GSAP + ScrollTrigger**; hls.js; 0 canvas no carregamento; fontes ABC Normal + **Times Now (serifada editorial)**; página curta (≈4.900 px) — [runway.com](https://runway.com/)

**ElevenLabs — https://elevenlabs.io/ [não-chinês]**
- Herói: "Bringing technology to life", com abas ElevenCreative / ElevenAgents / ElevenAPI e **orbes de gradiente** (esferas lilás/laranja). Mais abaixo, um seletor de vozes por categoria ("Characters / Narration / Conversational") e chips (AI Voice Generator, Text to Speech, Music, Voice Cloning…) — [elevenlabs.io](https://elevenlabs.io/)
- Stack: Next.js; **3 canvas** com shaders GLSL (os orbes); 16 `matrix3d`; fontes carregadas incluem antoineDropCaps, goudyMediaeval, Spectral, Hedvig Letters Serif e Waldenburg. Isso sugere **uma tipografia diferente para cada "personagem" de voz** (inferência a partir das fontes) — [elevenlabs.io](https://elevenlabs.io/)
- Demonstração da IA: tocar amostras de voz por categoria dentro da página — [elevenlabs.io](https://elevenlabs.io/)

**Raycast — https://www.raycast.com/ [não-chinês]**
- Herói: "Your shortcut to everything." centralizado no escuro; páginas longas (≈16.300 px) — [raycast.com](https://www.raycast.com/)
- Stack: Next.js; **1 canvas com Three.js + R3F + shaders**; fontes Inter, GeistMono, JetBrains Mono, **Instrument Serif** e **VT323 (pixel)** — [raycast.com](https://www.raycast.com/)
- Não verificado: o conteúdo visual da cena 3D (os prints do meio da página saíram pretos).

**Rive — https://rive.app/ [não-chinês]**
- Herói: "BUILD GAMES, APPS, AND INTERACTIVE UI" sobre uma cena escura de cidade/robôs. Depois, a seção "DIRECT YOUR AGENT. THEN SHAPE IT BY HAND." traz uma **lista de etapas fixa à esquerda** (Start with a prompt, Watch it build, Give notes, Shape it by hand, Ship it anywhere) e, à direita, o **prompt literal** usado ("Install the Rive CLI… build a drivable night city…") seguido do resultado ("Rive City") — [rive.app](https://rive.app/)
- Stack: feito no Framer (generator "Framer 0d9ff52") + Lenis + **runtime Rive (31 canvas, 10 vídeos)**; fontes Orbitron, Tomorrow, Be Vietnam Pro, Fragment Mono — [rive.app](https://rive.app/)
- Lição: "**mostrar o prompt exato + o resultado**" passa credibilidade — [rive.app](https://rive.app/)

### Inferences
- Nos sites de produto, a IA é demonstrada de três jeitos, do mais barato ao mais caro: (a) **caixa de prompt como herói** (Lovable, Framer); (b) **interface encenada em DOM** (Cursor, Linear); (c) **cena 3D/Rive gerada pelo próprio produto** (Spline, Rive). Para o Francisco, (a) e (b) bastam e combinam com o que ele vende (bot de WhatsApp, painel, Reels).
- Tipografia de "assinatura" virou padrão: serifa editorial (Runway Times Now, Raycast Instrument Serif, ElevenLabs serifas por voz) + mono/pixel (VT323 aparece em Framer e Raycast).
- Rolagem suave com Lenis aparece em Framer, Rive, MindMarket, Lando, Nothin' e Stas Bondar: é o "tecido" comum dos sites premiados.

### Gaps
- Não inspecionados ao vivo por limite de tempo: Vercel/v0, Pika, Luma, Arc/Dia, Figma Config/Make, Notion AI, Perplexity Comet, Granola, Midjourney, Replit, Bolt, Readymag, Cosmos, HAOQI.DESIGN e The Monolith Project.
- Comportamento no celular desses sites de produto: não testado.

---

## 2. Vencedores Awwwards 2025–2026 com tema de IA/marca (não-portfolio)

### Takeaway
Os sites premiados que mais se aproximam do Ardot unem **um gesto-assinatura só** (uma moeda-produto em 3D, um personagem-chatbot que guia a visita, um caminho ilustrado que se desenha com a rolagem, um rabisco de assinatura) com Lenis + GSAP. Três dos cinco são "anti-SaaS": ilustração, humor e material físico (cortiça, tricô, água).

### Cited Findings

**Oryzo AI (Lusion) — https://oryzo.ai/ [não-chinês] — SOTD 13/04/2026 (7,86), listado como SOTM**
- Conceito: um **produto falso** ("the world's most unnecessarily sophisticated cork coaster", um porta-copos de cortiça) contado como lançamento de luxo para provar o ofício do estúdio: "We caught your attention with a non-existent product. If we can sell a coaster, imagine what we can do for your brand" — [oryzo.ai](https://oryzo.ai/); [Awwwards](https://www.awwwards.com/sites/oryzo-ai)
- Herói observado: fundo verde-oliva com **linhas de construção tipo CAD laranja** ao redor de um círculo. Ao rolar, o desenho técnico vira o **porta-copos fotorrealista sobre uma base de corte quadriculada**, com lápis e estilete, e então aparece o logo gigante "ORYZO" — [oryzo.ai](https://oryzo.ai/)
- Efeitos listados pela Awwwards: transição 3D → 2D → 3D, interação de introdução, partículas interativas no rodapé, WebGL Sketches, transição de galeria, revelação. Paleta: #100904 + #FF8539 — [Awwwards](https://www.awwwards.com/sites/oryzo-ai)
- Stack: **Three.js + GSAP + SplitText + Rive + shaders** num único bundle (`hoisted.*.js`, padrão do Astro); 6 canvas, 2 vídeos + Vimeo; página de ≈47.900 px; fontes Halyard, Literata e DM Mono — [oryzo.ai](https://oryzo.ai/)

**Kriss.ai (Studio 28K) — https://kriss.ai/ [não-chinês] — SOTD 24/10/2024 (7,45), listado como SOTM (fora da janela 2025–26, mantido pela relevância)**
- Conceito: chatbot de IA para dentistas. **O próprio chatbot narra o site**: "Hi, I'm Kriss. An AI chatbot for dentists". O texto aparece digitado ("I'm integrated into your website to help…") e uma bolha no canto diz "I will live down here on your website. Click to try me!" — [kriss.ai](https://kriss.ai/); [Awwwards](https://www.awwwards.com/sites/kriss-ai)
- Efeitos: transição com zoom, hover na navegação, **hotspots clicáveis** ("Scroll or click hotspots to explore"), navegação em vidro com cantoneiras; paleta #D1CACC / #0F0F0F — [Awwwards](https://www.awwwards.com/sites/kriss-ai)
- Stack: Vite; **OGL** (WebGL leve) + shader, 1 canvas; altura do documento = 768 px, ou seja, **rolagem virtual/sequestrada** (a página não rola de verdade; o scroll avança uma cena) — [kriss.ai](https://kriss.ai/)

**MindMarket (Louis Paquet + KOKI-KIKO) — https://mindmarket.com/ [não-chinês] — SOTD 29/12/2025 (7,85), listado como SOTM**
- Conceito: pesquisa qualitativa com "pessoas reais". **Personagens ilustrados chapados e coloridos** (grupo correndo, mão apontando, relógio, nuvens, rabiscos amarelos) sobre fundo creme — [mindmarket.com](https://mindmarket.com/)
- Efeitos listados: página-hub lúdica, hover lúdico, **"Path scroll with Rive animations"** (um caminho que avança com a rolagem e dispara animações Rive) e **cards empilhando na rolagem** — [Awwwards](https://www.awwwards.com/sites/mindmarket)
- Stack: **Astro 5.17 + GSAP + ScrollTrigger + DrawSVGPlugin + Lenis + Rive (14 canvas)**; fonte Inter; 0 vídeo — [mindmarket.com](https://mindmarket.com/)
- É o par não-chinês mais próximo dos adesivos e ilustrações do Ardot.

**Lando Norris (OFF+BRAND.) — https://landonorris.com/ [não-chinês] — SOTD 17/11/2025 (8,18); selo SOTY na lista de Sites of the Month**
- Herói: tela de carregamento verde-limão com o monograma "LN", que dá lugar a um **retrato frontal enorme** sobre fundo claro com **linhas topográficas** finas. Ao rolar: **marquee gigante** ("WE DID IT… A BRITISH…") sobre foto P&B e uma **assinatura manuscrita verde-limão desenhada por cima** — [landonorris.com](https://landonorris.com/)
- Paleta: #D2FF00 + #111112; fontes Brier + Mona Sans; tags Awwwards: Colorful, 3D, Gestures, WebGL, GSAP, Webflow — [Awwwards](https://www.awwwards.com/sites/lando-norris)
- Stack: **Webflow + bundle próprio com GSAP, SplitText, ScrollTrigger, Lenis, Rive e Three.js**; 20 canvas — [landonorris.com](https://landonorris.com/)
- Celular: a Awwwards destaca um "Great element from Mobile" (não verificado ao vivo) — [Awwwards](https://www.awwwards.com/sites/lando-norris)

**Why Zero (Sindhur Dutta / Zero) — https://why.zero.university/ [não-chinês] — SOTD 07/09/2026 (7,73), listado como SOTM**
- Conceito: narrativa de rolagem com um **contador gigante que cai de 99 → 0** no canto, uma régua de profundidade "-100 BZ … 0 BZ" e fundo verde-água com **cáusticas/água em shader** que aparecem conforme se "desce" — [why.zero.university](https://why.zero.university/)
- Efeitos listados: **formulário de lista de espera que gera um origami personalizado**, mapa interativo com controles de game, desbloqueio de página, **"hold to proceed"** (segurar para avançar), interações com shader, narrativa de rolagem — [Awwwards](https://www.awwwards.com/sites/why-zero)
- Stack: Three.js + GSAP + ScrollTrigger num bundle Vite; 1 canvas, 2 vídeos; documento com 768 px (rolagem virtual); fontes **Caveat (manuscrita)** + Newsreader + Supply Sans — [why.zero.university](https://why.zero.university/)

**Nothin' (estúdio de Paris) — https://www.noth.in/ [não-chinês] — SOTD 10/08/2026 (7,45)**
- Estúdio de "fashion, luxury and tech. Branding, editorial, art direction and **AI systems**". Elementos listados: **"IA Video background"** (fundo em vídeo gerado por IA), shaders no herói, "Attractive 3D" com o mouse — [Awwwards](https://www.awwwards.com/sites/nothin)
- Observado: tela preta, depois o logo "N ♥ '" com um **coração 3D de textura tricotada** no lugar da letra; frases curtas ("Most brands produce content. We prefer ideas.") — [noth.in](https://www.noth.in/)
- Stack: **Webflow + GSAP + ScrollTrigger + Lenis + Three.js**; 4 vídeos; fontes PP Neue Montreal + IBM Plex Mono — [noth.in](https://www.noth.in/)

**Outros SOTM 2025–26 vistos na lista (não inspecionados):** Santioni Spirits (Active Theory), Era Residence e Son Daven (The First The Last), Lama Lama, Floema (Bürocratik, SOTM maio/2026 segundo a busca), GQ & AP The Extraordinary Lab (Immersive Garden), The Renaissance Edition (Shopify Design), Ponpon Mania (Patrick Heng), Terminal Industries (REJOUICE) — [Awwwards Sites of the Month](https://www.awwwards.com/websites/sites_of_the_month/)

### Inferences
- "Produto absurdo tratado como luxo" (Oryzo) é uma ótima metáfora para o Francisco: dá para pegar **um item humilde de cliente local (um açaí, um corte de cabelo, um peixe)** e tratá-lo como lançamento da Apple. A versão barata é uma sequência de imagens ou um vídeo controlado pela rolagem, em vez de Three.js.
- Kriss.ai prova que **o bot pode ser o guia do site**, o que encaixa direto com os bots de WhatsApp do Francisco.
- Rolagem virtual (Kriss, Why Zero) impressiona, mas costuma prejudicar acessibilidade e celular. Para um portfolio que precisa converter no celular, é melhor manter rolagem nativa + Lenis.

### Gaps
- Mês exato de SOTM de Oryzo, MindMarket, Why Zero e Kriss.ai: a lista mostra o selo, mas não confirmei o mês em cada página.
- Lando Norris como SOTY 2025: o selo aparece junto do card na lista oficial, mas não abri a página dos prêmios anuais.
- HAOQI.DESIGN e The Monolith Project (citados no briefing): não verificados.

---

## 3. Portfolios pessoais premiados (designers-desenvolvedores)

### Takeaway
Os portfolios de ponta seguem uma fórmula: **um "motivo de movimento" repetido** (dithering, falling text, espiral, carro físico) + transições entre páginas sem corte + vídeo dos trabalhos tratado por shader para tudo parecer da mesma família. A maioria roda em **Astro ou Nuxt + GSAP**, com Three.js só onde ele faz diferença.

### Cited Findings

**Bruno Simon — https://bruno-simon.com/ [não-chinês] — SOTD 21/01/2026 (8,11), listado como SOTM**
- Mundo 3D jogável: o visitante dirige um carrinho num cenário ("please don't break anything!"). Tags: Games & Entertainment, 3D, WebGL, GSAP, Three.js — [Awwwards](https://www.awwwards.com/sites/brunos-portfolio)
- Stack detectada: **Three.js com WebGPURenderer + TSL (NodeMaterial)**, física **Rapier**, áudio **Howler**, GSAP; 1 canvas — [bruno-simon.com](https://bruno-simon.com/)
- Custo: altíssimo. Serve como referência de "uau", não como modelo para um portfolio que precisa vender.

**Stas Bondar — https://www.stabondar.com/ [não-chinês] — Site of the Week e Site of the Month da GSAP (status na Awwwards não verificado)**
- Efeitos descritos pelo autor: (1) **dithering (matriz de Bayer 8×8) em quase todas as imagens e vídeos**, inclusive o reel do herói; (2) **"Falling Text"**: o "about me" vira texto com física que desmorona quando o visitante interage; (3) **cubo 3D de prêmios feito só com CSS 3D + GSAP**; (4) grade de projetos com shader de dithering reagindo ao hover (uniform `uHover` animado com GSAP); (5) transições de página com Barba.js — [Codrops](https://tympanus.net/codrops/2025/03/25/stas-bondar-25-the-code-techniques-behind-a-next-level-portfolio/)
- Stack confirmada ao vivo: **Astro + GSAP (SplitText, ScrollTrigger) + Barba + Lenis**; 2 canvas, 1 vídeo; fonte NeueMachina. Visual: fundo grafite, texto laranja-avermelhado, logo vertical "stabondar" — [stabondar.com](https://www.stabondar.com/)

**Stefan Vitasović — https://stefanvitasovic.dev/ [não-chinês] — estudo de caso no Codrops (prêmios não verificados)**
- Design "cru", inspirado no design impresso suíço: grid deslocado, muito espaço vazio, tipografia como protagonista, "motivos de movimento" repetidos — [Codrops](https://tympanus.net/codrops/2025/03/05/case-study-stefan-vitasovic-portfolio-2025/)
- **Grade de vídeos em WebGL**: cada vídeo vira textura com **sobreposição de LED + grão no fragment shader**. Isso permite comprimir mais os vídeos sem artefatos visíveis e faz todos os projetos parecerem "vistos pela mesma lente". Na troca de projeto, um deslocamento por ruído nos vértices ganha tempo para o próximo vídeo carregar; curvatura no vertex shader dá profundidade — [Codrops](https://tympanus.net/codrops/2025/03/05/case-study-stefan-vitasovic-portfolio-2025/)
- Stack: Next.js (pages router) + Motion + R3F/Three.js + SCSS modules + vídeos no Cloudflare R2 + Vercel — [Codrops](https://tympanus.net/codrops/2025/03/05/case-study-stefan-vitasovic-portfolio-2025/)
- **Celular: mantém as mesmas interações e o mesmo movimento, mas tira a camada WebGL e usa `<video>` nativo** — [Codrops](https://tympanus.net/codrops/2025/03/05/case-study-stefan-vitasovic-portfolio-2025/)
- Dica do autor: usar **.gif como imagem de og** para a prévia animar onde houver suporte — [Codrops](https://tympanus.net/codrops/2025/03/05/case-study-stefan-vitasovic-portfolio-2025/)

**Jesper Landberg — https://jesperlandberg.com/ [não-chinês] — SOTD 29/09/2026 (7,73)**
- Efeitos listados: transição home → projeto, home → perfil (modal), projeto → projeto, rolagem infinita; paleta preto/branco — [Awwwards](https://www.awwwards.com/sites/jesper-landberg-4)
- Stack: **Nuxt + GSAP + ScrollTrigger + Three.js + shaders**; 1 canvas; preloader com traços "— — —". O próprio site diz "Awwwards Independent of the Year in 2022 and 2024" e "77 awards — 30× Awwwards, 40× FWA" (afirmação do próprio autor) — [jesperlandberg.com](https://jesperlandberg.com/)

**Elliott Mangham — https://elliott.mangham.dev/ [não-chinês] — SOTD 02/12/2025 (7,24)**
- Single page "limpa": revelação de conteúdo na rolagem, **vitrine interativa de prêmios**, modal de vídeo com walkthrough do projeto, animação de preloader. Stack declarada: **GSAP + JavaScript + Vite** (sem 3D) — [Awwwards](https://www.awwwards.com/sites/elliott-mangham)
- É a prova de que um portfolio sem WebGL também ganha SOTD.

**Pacôme Pertant Portfolio (Louis Bocquet + Colin Demouge) — https://pacomepertant.com/ [não-chinês] — SOTD 09/06/2026 (7,76)**
- **Galeria em espiral 3D que vira lista** ao trocar de visualização, rastro do mouse, transição de rodapé na rolagem, player de vídeo. Stack: GSAP + Three.js + Nuxt. Não foi inspecionado ao vivo — [Awwwards](https://www.awwwards.com/sites/pacome-pertant-portfolio)

### Inferences
- O truque do Stefan (shader único de grão/LED em cima de todos os vídeos) resolve um problema real do Francisco: Reels de clientes diferentes, com cores e qualidades diferentes, passariam a parecer uma coleção curada. Versão barata: overlay CSS de grão + `mix-blend-mode` em `<video>` nativo, que é o mesmo caminho que o Stefan usa no celular.
- O cubo 3D de prêmios em CSS puro (Stas) é da mesma família técnica do anel CSS3D do Ardot: 3D bonito sem WebGL.

### Gaps
- Os prêmios Awwwards de Stas Bondar e Stefan Vitasović não foram confirmados (só GSAP/Codrops).
- Nenhum portfolio premiado encontrado é de especialista em "IA + marketing para negócios locais". O mais próximo é o Nothin' (estúdio, não pessoa).

---

## 4. Síntese: momentos de "suspiro", custo e ranking para o portfolio do Francisco

### Takeaway
O "suspiro" nasce de **um gesto-assinatura por seção, ligado ao conteúdo real**, e não de quantidade de efeitos. Os gestos mais transferíveis são baratos (DOM/SVG/CSS + GSAP/Motion + Lenis) e mostram **trabalho real de IA rodando**: prompt → Reels, conversa de WhatsApp → pedido no painel, foto crua → foto IA.

### Cited Findings
- Momentos de "suspiro" observados e o que os dispara:
  - Produto comum transformado em objeto de luxo, com o desenho técnico virando objeto real (Oryzo) — [oryzo.ai](https://oryzo.ai/)
  - Bot que fala com você e "mora" no canto do site (Kriss) — [kriss.ai](https://kriss.ai/)
  - Assinatura manuscrita desenhada por cima da foto + marquee gigante (Lando) — [landonorris.com](https://landonorris.com/)
  - Caminho ilustrado que se desenha com a rolagem, com personagens animados (MindMarket) — [Awwwards](https://www.awwwards.com/sites/mindmarket)
  - Contagem regressiva + profundidade + formulário que devolve um origami personalizado (Why Zero) — [Awwwards](https://www.awwwards.com/sites/why-zero)
  - Prompt literal ao lado do resultado (Rive) — [rive.app](https://rive.app/)
  - Interface do produto "viva" já na primeira dobra (Cursor) — [cursor.com](https://cursor.com/)
- Custo (pela stack detectada):
  - **Baratos (DOM/CSS/SVG, sem canvas):** Linear (0 canvas), Lovable (0 canvas, gradiente em imagem/CSS), Cursor (0 canvas, demo em DOM), Elliott Mangham (GSAP + Vite).
  - **Médios (GSAP + Lenis + Rive/SVG):** MindMarket, Lando (Webflow + bundle), Stas Bondar (Astro + GSAP).
  - **Caros (WebGL/WebGPU, física, cenas inteiras):** Oryzo (Three + 6 canvas, 47.900 px), Bruno Simon (WebGPU + Rapier), Spline, Why Zero.
  — [linear.app](https://linear.app/); [lovable.dev](https://lovable.dev/); [cursor.com](https://cursor.com/); [mindmarket.com](https://mindmarket.com/); [oryzo.ai](https://oryzo.ai/); [bruno-simon.com](https://bruno-simon.com/)

### Inferences
**Ranking dos 10 efeitos mais transferíveis** para o portfolio do Francisco (Vite + React + Tailwind + Framer Motion, que é a stack atual do projeto):

1. **Prompt como herói, com resultado real** (Lovable/Framer/Rive). Uma caixa digita sozinha "Cria um Reels de 15 s pra barbearia do Zé" e abaixo aparece o Reels de verdade tocando. Mostrar o prompt literal ao lado (padrão Rive). *Barato*: Motion + `<video>`.
2. **Interface viva em DOM: conversa de WhatsApp → pedido no painel** (Cursor/Linear). Bolhas chegando, o bot respondendo, o card do pedido aparecendo no painel da Peixaria. Melhor que vídeo: nítido, leve, legível. *Barato–médio.*
3. **O bot como guia do site** (Kriss.ai). Uma bolha estilo WhatsApp no canto ("Oi, sou o bot que atende a Peixaria. Quer ver como eu trabalho?") que comenta cada seção. *Médio*, sem WebGL.
4. **Grade de Reels com "lente" única** (Stefan/Stas). Grão + leve dither/LED por cima de todos os vídeos de clientes para virar uma coleção coesa. Começar com overlay CSS (SVG noise + blend); WebGL só no desktop, se valer. *Barato (CSS) / médio (shader).*
5. **Caminho que se desenha na rolagem ligando os cases** (MindMarket, e também a linha verde do Ardot). Um traço SVG (stroke-dashoffset ligado a `useScroll`) passando por adesivos dos clientes. *Barato.*
6. **Rabisco/assinatura manuscrita desenhada por cima da foto + marquee gigante** (Lando). A assinatura do Francisco ou "feito com IA" em traço neon sobre o retrato. *Barato* (SVG path + Motion).
7. **"Produto humilde tratado como lançamento de luxo"** (Oryzo), aplicado a um item de cliente (açaí, corte de cabelo, joia). Sequência de frames ou vídeo controlado pela rolagem, com anotações técnicas tipo CAD em volta. *Médio* (sem Three.js); a versão com Three.js seria cara.
8. **Contador de impacto controlado pela rolagem** (Why Zero 99 → 0), invertido para resultados: "0 → 1.240 pedidos pelo bot", com régua lateral. *Barato.*
9. **Tipografia por cliente/voz** (ElevenLabs). Cada card de cliente usa uma fonte que combina com a marca (serifa para joalheria, condensada para barbearia), sobre a base Inter. *Barato.*
10. **Título que sai do desfoque para o nítido** (Linear, igual ao Ardot) e **gradiente granulado atrás do prompt** (Lovable). *Baratíssimos*: `filter: blur` + opacity com Motion, e imagem com grão.

Evitar ou deixar para depois: mundo 3D jogável (Bruno Simon), rolagem virtual/sequestrada (Kriss, Why Zero) e cenas Three.js de página inteira (Oryzo). São caros, pesam no celular e não mostram melhor o trabalho real de IA.

Regra que sai dos premiados: **um gesto forte por seção**, Lenis + Motion/GSAP como base, WebGL só onde ele muda a leitura, e **no celular remover o WebGL e manter o movimento** (padrão do Stefan Vitasović).

### Gaps
- Nenhum dos sites foi medido no celular ao vivo (Lighthouse/INP). O custo acima foi inferido da stack e do número de canvas, não medido.
- O peso real (KB de JS) de cada site não foi coletado.
