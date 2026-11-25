# Mídia de design chinesa (优设 uisdc.com, 少数派, 腾讯ISUX, 钉钉设计): tendências de web/landing e motion 2025–2026 para portfolio + landing de especialista em IA / marketing digital / apps

Escopo e método: cerca de 30 buscas e leituras (WebSearch + WebFetch), feitas em 2026-11-24. Os artigos de uisdc.com e sspai.com foram abertos e lidos. ui.cn (UI中国) e huaban.com (花瓣) não aparecem nos índices de busca e não foram lidos (veja Gaps). Artigos de antes de 2025 aparecem marcados como **[antigo]**. Notas de implementação (React/Framer Motion/GSAP/Three.js e custo no celular) que não vêm de uma fonte citada estão em "Inferences", como opinião técnica minha.

## 1. Quais tendências os relatórios de uisdc.com e da mídia chinesa apontam como principais (2025–2026)?

### Takeaway
Os relatórios do 优设 para 2026 convergem em seis pontos: tipografia cinética/variável, scroll como narrativa espacial (2.5D), Bento 2.0, materiais táteis/"Liquid Glass", interfaces geradas ou personalizadas por IA, e um contra-movimento "humano" (rabiscos, imperfeição). O relatório de 2025 (tradução do Michal Malewicz) vai na direção contrária ao exagero: conversão, clareza e velocidade acima de efeitos, e avisa que fundos genéricos gerados por IA e o excesso de informação estão saindo de moda.

### Cited Findings
**优设: 《重磅发布！2026 UI/UX 领域7大设计趋势》 (陈子木, 2025-12-30)**: https://www.uisdc.com/2026-ui-ux-ai-trends
- 一、生成式界面 (GenUI): a IA monta a UI em tempo real a partir da intenção e do contexto. O designer passa a definir restrições, arquitetura de componentes e casos-limite. Exemplos citados: Figma Make, Google Stitch, 妙多. O artigo propõe trocar o teste A/B por um "A/N testing". — [uisdc](https://www.uisdc.com/2026-ui-ux-ai-trends)
- 二、液态玻璃美学 (Liquid Glass, iOS 26/macOS Tahoe/visionOS 26): ao rolar, o conteúdo de fundo é refratado ("smear"), não apenas desfocado. As bordas têm brilho especular que acompanha o giroscópio. No web, o artigo cita WebGPU para 60–120 fps. — [uisdc](https://www.uisdc.com/2026-ui-ux-ai-trends)
- 三、多模态与感知交互: voz, gesto e olhar. Exemplos: Hume AI, BMW Panoramic Vision, Hyundai Mobis. — [uisdc](https://www.uisdc.com/2026-ui-ux-ai-trends)
- 四、空间化叙事与滚动: o scroll funciona como linha do tempo narrativa, com mudança de cena (manhã→entardecer), modelo 3D que gira ou "explode" para mostrar o interior, *smart snapping* nos pontos-chave e parallax ligado ao cursor ou giroscópio, com sombras que seguem o cursor. — [uisdc](https://www.uisdc.com/2026-ui-ux-ai-trends)
- 五、超个性化与自适应布局: tokens de design semânticos e uma "assinatura de microinteração" que funciona como identidade de marca. — [uisdc](https://www.uisdc.com/2026-ui-ux-ai-trends)
- 六、隐形界面与零 UI: o usuário passa objetivos para agentes, e o design se concentra nos fluxos de "confirmar" e "status", mostrando o raciocínio e o resultado do agente. — [uisdc](https://www.uisdc.com/2026-ui-ux-ai-trends)
- 七、动态排版与微交互叙事: títulos que mudam de forma, cor, se esticam ou se quebram com hover, scroll ou voz. Eixos de fonte variável (peso, largura, inclinação) ligados à ação do usuário. Exemplo de "like" que explode em partículas ou faz efeito de gelatina. — [uisdc](https://www.uisdc.com/2026-ui-ux-ai-trends)
- O artigo lista como referências elementor.com, wannathis.one, forrester.com/predictions, uxdesigninstitute.com, touch4it.com e um texto da qss-technosoft no Medium. Ou seja, é uma compilação de fontes ocidentais. — [uisdc](https://www.uisdc.com/2026-ui-ux-ai-trends)

**优设: 《别落伍了！2026年值得关注的 8 个 UX/UI 设计新趋势》 (三分设, 2026-01-21)**: https://www.uisdc.com/2026-ui-design-2
- Os exemplos vêm do mercado indiano: Blinkit, CRED, Zomato, Myntra, Spotify India, Pocket FM, Jar, Tata Neu, Cult.fit e Pepperfry. Provavelmente é adaptação de um artigo em inglês, mas a página não diz isso. — [uisdc](https://www.uisdc.com/2026-ui-design-2)
- 一、触觉极致主义: botões com aparência de gelatina, cromo ou argila, que afundam quando pressionados e voltam com mola. — [uisdc](https://www.uisdc.com/2026-ui-design-2)
- 二、动态字体和排版: títulos que deformam, quicam ou "derretem" com o scroll (CRED, Zomato). — [uisdc](https://www.uisdc.com/2026-ui-design-2)
- 三、便当网格 2.0："有序的混乱", cards modulares arredondados (Myntra FWD). — [uisdc](https://www.uisdc.com/2026-ui-design-2)
- 四、AI 主导角色 (layout que se adapta ao humor e ao contexto); 五、科幻"赛博"渐变 (paletas escuras com neon, coral e prata holográfica); 六、交互式历程：卷轴叙事 (elementos que entram, mudam de cor e se deformam com o scroll, como num "unboxing", ex.: Tata Neu); 七、涂鸦与人为瑕疵 (rabiscos e stickers como reação à interface polida por IA, ex.: Cult.fit Curo); 八、沉浸式 3D 购物. — [uisdc](https://www.uisdc.com/2026-ui-design-2)

**优设: 《2025 值得关注的3大网页设计趋势》 (tradução de Michal Malewicz, Medium; editor 陈子木, 2025-01-08)**: https://www.uisdc.com/2025-web-trends
- 1. 直观呈现: menos layout pesado. Animação decorativa só quando não sobrecarrega. Exemplos: paywithpeppermint.com (copy clara, espaço em branco, animação sutil), heavn-one.webflow.io, daylightcomputer.com (scroll-hijacking adequado para produto físico, mas a troca de direção do scroll incomodou o autor). Também cita as páginas de produto da Apple, mais sutis, e thelinestudio.com, que serve para estúdio de animação, não para negócio comum. — [uisdc](https://www.uisdc.com/2025-web-trends)
- 2. BentoUI: Apple, Samsung, Nothing; lovi.care, new.pasteapp.io (o favorito do autor), chroniclehq.com. Exemplo ruim: imagens de IA jogadas aleatoriamente nas caixas. — [uisdc](https://www.uisdc.com/2025-web-trends)
- 3. 注重转化率的传统排版: apresentada como "a maior tendência de 2025". Exemplos: PhotoAI.com, perspective.co, getdropset.app, buffer.com. — [uisdc](https://www.uisdc.com/2025-web-trends)
- Em queda: brutalismo (exceções: Figma, Gumroad, shaderapp.com); design com excesso de informação (motchiri.com, hatom.com, labs.chaingpt.org, noon.ai, este último lento); **"AI 背景"** genéricos (nuvens, blobs, anime) sem relação com o produto. Linear aparece como exemplo de quem simplificou o próprio site. — [uisdc](https://www.uisdc.com/2025-web-trends)

**钉钉设计 (série "2025 B端设计趋势", publicada no 优设)**
- 风格和质感篇 (2025-01-22): 一、弥散渐变 (gradiente difuso de luminosidade uniforme, sem ponto focal, bom para fundo local); 二、玻璃拟态 (vidro fosco que resolve fronteira e hierarquia; "叠加代替跳转", ou seja, sobrepor em vez de navegar); 三、动态色彩与光效 (para estados de espera da IA); 四、柔和光影与微质感材质 (luz ambiente sem direção; os sites de 阿里云, WPS, 钉钉 e 腾讯云 são citados); 五、几何图形与手绘元素 (o site da Figma e o Material são citados; traços à mão para circular destaques, hover e setas). — [uisdc](https://www.uisdc.com/2025-tob-design-trend)
- 版式篇: Bento usado na home do 钉钉, no AI 助理 e no site oficial. — [uisdc (via busca, não lido na íntegra)](https://www.uisdc.com/2025-tob-design-trend-3)

**腾讯ISUX: 「六月」行业设计趋势速递 (2025-07-17, republicado no 人人都是产品经理)**
- Destaques: Google M3 Expressive (movimento físico com molas, elementos que "自然跳跃", animação de forma); Apple Liquid Glass (refração em tempo real); Airbnb "Lava" (formato de ícone 3D animado com canal alfa, pensado para substituir Lottie e vídeo); 小云雀AI (agente de execução de conteúdo da ByteDance/剪映). — [woshipm/ISUX](https://www.woshipm.com/ucd/6243362.html)
- A ISUX publica "速递" mensais (1–2月, 3月, 4–5月, 6月, 7月 de 2025). Não encontrei um relatório anual próprio de 2025. — [busca woshipm](https://www.woshipm.com/it/6259058.html)

**Bento (outros textos do 优设)**
- 腾讯出品《5分钟带你快速了解Bento box设计趋势》 e 《顶级发布会都爱用的 BentoUI 设计风格》: origem na marmita japonesa e na linguagem Metro. Exemplo web: diagram. Repositório recomendado: bentogrids.com. **[datas não verificadas; provavelmente 2023–2024]** — [uisdc](https://www.uisdc.com/bento-box); [uisdc](https://www.uisdc.com/bentoui-2)
- iPhone 16e: a Apple levou o Bento para 3D no lançamento (2025). — [uisdc hunter](https://www.uisdc.com/hunter/0221612007.html)

### Inferences
- A tendência mais citada nas duas listas de 2026 é a **tipografia cinética/variável**, seguida de **scroll narrativo**. Bento continua presente, agora como "2.0", menos rígido.
- A posição editorial do 优设 tem duas camadas: as listas de 2026 celebram a expressividade, enquanto a tradução de 2025 e o 钉钉 pedem contenção, conversão e performance. Para o portfolio, isso sugere expressividade concentrada em poucos pontos (hero e tipografia) e sobriedade no resto.
- Boa parte do conteúdo de tendências do 优设 é compilação ou tradução de fontes ocidentais ou indianas. Vale como termômetro do que a comunidade chinesa lê e repete, não como pesquisa original.

### Gaps
- Não encontrei um relatório anual de tendências web de 2026 da ISUX, do 阿里 UED/阿里设计, do 字节 Design ou do 网易 UEDC. A busca só retornou os 速递 mensais da ISUX e a série do 钉钉 (Alibaba).
- ui.cn e huaban.com não aparecem nos resultados (sem indexação, ou conteúdo atrás de login ou JS). Não há dados verificados desses dois sites.

## 2. Quais sites premiados (Awwwards SOTD/SOTY, FWA, CSSDA) esses artigos analisam, e por quê?

### Takeaway
Nas fontes de 2025–2026 lidas, o 优设 **não publicou análise sistemática** de vencedores do Awwwards/FWA/CSSDA. Os exemplos que aparecem são sites de produto e SaaS (Linear, Raycast, Perspective, Buffer, Daylight), escolhidos por clareza, conversão ou estilo, e não por prêmio. O Awwwards aparece citado como "风向标" (cata-vento de tendências) em listas de recursos.

### Cited Findings
- O 优设 descreve o Awwwards como referência e cata-vento de inovação, com as categorias SOTD, SOTM e SOTY, mas em artigos de recursos e não de análise. — [uisdc inspiration-workflow](https://www.uisdc.com/inspiration-workflow); [uisdc dribbble-behance-substitutes](https://www.uisdc.com/dribbble-behance-substitutes)
- O artigo do Linear-风 (2023) cita como exemplos linear.app, linear.app/releases/2020-12 (site antigo), raycast.com, cron.com, feyapp.com e linears.art (coleção de sites no estilo). **[antigo: 2023-05-04]** — [uisdc](https://www.uisdc.com/linear)
- Exemplos do relatório de 2025 e por que foram escolhidos: paywithpeppermint.com (sutileza), daylightcomputer.com (scroll-hijack que funciona para hardware), Apple (animação contida), perspective.co (CTA com checkmarks e demo antes do cadastro), buffer.com (CTA claro e métricas), getdropset.app (animação a serviço da narrativa). — [uisdc](https://www.uisdc.com/2025-web-trends)
- CSSDA: existe 《引领网页设计潮流！CSS Awards获奖网站赏析》, mas é **[antigo]**. — [uisdc](https://www.uisdc.com/css-awards-websites-three)
- 《超多案例！那些让人眼前一亮的网页设计动效细节》 (2024): botões com flip 3D no hover e transição de cards. **[antigo: 2024]** — [uisdc](https://www.uisdc.com/web-design-6)
- Fonte externa (não chinesa) citada na busca: o Webflow tornou o GSAP 100% gratuito, plugins incluídos, em 2025-04-30, e refez o Interactions com split de texto por palavra ou letra. Isso popularizou o motion "tipo Awwwards". — [Digidop](https://www.digidop.com/blog/5-web-design-trends-2025)

### Inferences
- Para referências de sites premiados, a comunidade chinesa usa o Awwwards direto, e o 优设 serve de porta de entrada. Os casos de interesse para um especialista em IA (Linear, Raycast) entram como "estilo", não como prêmio.

### Gaps
- Não encontrei análise chinesa de 2025–2026 dos SOTY ou do FWA. Foi buscado com "Awwwards 年度网站 拆解 动效 2025" em 优设, 站酷 e 知乎, sem resultado relevante.

## 3. Que orientação dão para sites de produtos de IA (transmitir "inteligência")?

### Takeaway
O consenso chinês é usar luz e cor em movimento como significante de "IA pensando" (fluxo de luz, gradiente animado, borda luminosa) apenas nos estados de espera, geração e voz, nunca em áreas densas de leitura. Ao mesmo tempo, há crítica forte à homogeneização (roxo/azul, brilhos, "estrelinhas", estética Linear/Tailwind/shadcn) e recomendação de diferenciar com marca, tipografia e prova real do produto. Para agentes, o foco é mostrar raciocínio, status e confirmação.

### Cited Findings
- 《拆解了50+AI产品，总结了这份AI界面设计全景指南》 (风筝KK, 优设, 2025-10-12): divide o estilo de IA em C端 ("好玩", gradiente com vidro fosco, motion leve, som antropomórfico) e B端 ("好用", contido). Diz que geradores de conteúdo (豆包, Kimi, DeepSeek, 夸克) usam tela clara para destacar o resultado e **animação de progresso para aliviar a ansiedade de espera**. A WPS usa um gradiente azul-roxo leve como "sinal de IA". Define três formas de a IA aparecer: 嵌入式 / 侧边栏 / 全屏式. O método tem cinco passos: 定位置→定人设 (assistente, especialista ou criativo)→定模式→抠细节→做验证. Como armadilhas, aponta prever fallback ("重新生成" e "手动编辑") e educar o usuário aos poucos (exemplo: Coze). Resumo do autor: "C端怕不够嗨，B端怕不够稳". — [uisdc](https://www.uisdc.com/ai-design-styles)
- 钉钉 2025 (三、动态色彩与光效): gerar uma imagem leva de 10 a 120 s, e cor fluindo alivia a ansiedade e sinaliza "生成中". Exemplos do 钉钉: fluxo de luz no balão de chat enquanto a IA responde, borda da tela com luz colorida durante a voz, gradiente dinâmico em tela cheia no login e na home de busca por IA. Restrição: não usar em áreas densas de informação. — [uisdc](https://www.uisdc.com/2025-tob-design-trend)
- 钉钉 2025 (动效, acessibilidade): oferecer alternativa em texto ao motion, por exemplo um rótulo "正在为你生成..." enquanto o assistente de IA carrega. — [uisdc](https://www.uisdc.com/2025-tob-design-trend-5)
- 优设 2026 (六、零 UI): o design de agentes deve se concentrar nos fluxos de confirmação e status, mostrando o raciocínio e o resultado do agente. — [uisdc](https://www.uisdc.com/2026-ui-ux-ai-trends)
- Crítica à homogeneização visual da IA: brilhos, cintilações e gradiente roxo virando "必选项", com Microsoft e Google como exemplos. Contraexemplos: OpenAI (gradientes quentes e ilustração tipo aquarela) e Cohere (formas tridimensionais com gradiente quente e frio). — [少数派《以人文本的 AI 品牌设计》](https://sspai.com/post/97643) (data não verificada)
- Explicação da comunidade para o "azul-roxo de sites feitos por IA": o padrão do Tailwind e a frequência desse tom nos dados de treino. É especulação da comunidade, não fato verificado. Remédio sugerido: fundo cinza-escuro, ícones à mão, layout assimétrico e "拒绝蓝紫色". — [腾讯云开发者社区](https://cloud.tencent.com/developer/article/2687093)
- 少数派 《AI 编程颜值急救课：4个设计法则》 (2026-01-12): o vibe coding com shadcn/ui produz sites homogêneos. Regras: escala tipográfica (1.25 para SaaS, **1.5 ou 1.618 para landing de marketing**), no máximo 2–3 fontes, combinar serifa e sans como em Luma AI e Perplexity, fonte numérica para dados (exemplo: Dify), cor 60-30-10 (os 10% vão para CTA), espaçamento em múltiplos de 4/8, linha de 45–75 caracteres, AVIF/WebP abaixo de 500 KB, lazy loading fora da dobra. — [sspai](https://sspai.com/post/105156)
- Aviso do relatório de 2025: fundos gerados por IA (blobs, nuvens) sem ligação com o produto estão "desaparecendo". — [uisdc](https://www.uisdc.com/2025-web-trends)
- Linear como arquétipo do "visual de produto tech/IA": fundo escuro, gradiente com blur, glow, ruído, hairline borders, Inter cinza, "流光" (luz deslizando pela borda). — [uisdc](https://www.uisdc.com/linear) **[antigo: 2023]**; [少数派《什么是 Linear 设计风格？》](https://sspai.com/post/79347) **[antigo]**
- O redesign do Linear (少数派, 2025-12-11): troca de HSL por LCH, variáveis de tema reduzidas de 98 para 3 (base, accent, contrast), menos azul, Inter Display nos títulos com tracking mais fechado, alinhamento no pixel. O hero de 2019 tinha uma animação "laser" e glow, ruído e gradientes feitos em CSS (`mask-image`, `radial-gradient`), não em imagem. — [sspai](https://sspai.com/post/104449)
- A norma de visual de IA da Hisense: gradiente escuro só em gatilhos (botão, tag), não em grandes áreas. — [pangea.hisense.com](https://pangea.hisense.com/design/ai-vision.html) (não lido na íntegra)
- "Aurora gradient" é descrito como estilo nascido na comunidade japonesa em 2021 e muito usado em páginas de ferramentas de IA. O número de "37 mil obras no Dribbble" não foi verificado. — [少数派](https://sspai.com/post/100641) (via resumo de busca; não verificado)

### Inferences
- Para um especialista em IA e marketing no Brasil, a fórmula que aparece nas fontes é: **prova viva em vez de decoração**. Demos reais (texto em streaming, um agente executando passos, um fluxo do tipo Coze/Dify em cards) passam "inteligência" melhor que orbes e gradientes roxos, que hoje sinalizam template. Reservar luz e gradiente animado para um único "momento IA" (por exemplo, o input do hero ou um botão de demo), seguindo o 钉钉.
- Fugir do azul-roxo do Tailwind: uma cor de marca própria em OKLCH (como o Linear), fundo neutro com leve tom de marca e a regra 60-30-10.
- O "人设" (persona) do 风筝KK pode virar decisão de marca: o especialista se apresenta como 专家型 (confiável) ou 创意型? Isso define o tom de copy e de motion.

### Gaps
- Não encontrei artigo chinês dedicado de 2025–2026 sobre "AI 产品官网设计" (estrutura de home de site de produto de IA). As buscas devolveram guias de UI de produto, não de site.
- Texto em streaming e diagramas de fluxo de agente como recurso de landing não são discutidos explicitamente nas fontes lidas.

## 4. Que princípios e técnicas de motion específicos são recomendados?

### Takeaway
O cânone chinês de motion (钉钉, 优设) é físico e funcional: easing de desaceleração para entrar e de aceleração para sair, durações em degraus de 100 ms, molas (spring) para peso e material, nenhuma colisão de trajetórias, profundidade em Z com perspectiva e acessibilidade (no máximo 3 flashes por segundo, alternativa estática). As tendências de 2026 acrescentam tipografia variável reativa, scroll narrativo com snapping, parallax por cursor ou giroscópio, "流光" e materiais tipo Liquid Glass.

### Cited Findings
- 钉钉 《2025 B端设计趋势：动效》 (2025-03-21): duração mínima de 100 ms, depois degraus de 100 ms; abaixo de 100 ms a mudança é imperceptível e acima de 1 s gera impaciência. O easing simula gravidade e atrito. A elasticidade simula peso e material (bola de basquete). Princípios: 连贯性, 自然性, 不碰撞, 助交互, 不干扰, 明确性. Regras espaciais: elementos de mesmo nível se movem esquerda→direita, cima→baixo ou no sentido horário; o elemento subordinado se move junto do principal; no eixo Z, "近大远小". Acessibilidade: no máximo 3 flashes por segundo e alternativa em texto. O artigo **não traz valores de cubic-bezier nem de spring**. — [uisdc](https://www.uisdc.com/2025-tob-design-trend-5)
- Durações de microinteração: 200–300 ms para elementos pequenos e 400–500 ms para mudanças grandes (《9个章节帮你从零掌握微交互设计》). Ease-out para entrar, ease-in para sair, ease-in-out para mover dentro da tela. Ferramentas: easings.net e cubic-bezier.com. **[datas não verificadas; provavelmente antes de 2025]** — [uisdc](https://www.uisdc.com/micro-interaction-design); [uisdc](https://www.uisdc.com/ui-motion)
- Scroll narrativo e espacial (2026): mudança de cena, modelo 3D girando ou explodindo, smart snapping, parallax por cursor ou giroscópio, sombra que segue o cursor. — [uisdc](https://www.uisdc.com/2026-ui-ux-ai-trends)
- Scroll de "unboxing" (2026, Tata Neu): elementos entram voando, mudam de cor e se deformam. — [uisdc](https://www.uisdc.com/2026-ui-design-2)
- Tipografia cinética: títulos que mudam de forma, quebram ou se esticam, e eixos variáveis ligados à interação. — [uisdc](https://www.uisdc.com/2026-ui-ux-ai-trends); [uisdc](https://www.uisdc.com/2026-ui-design-2)
- Botões táteis: afundam quando pressionados e voltam com mola (Blinkit, gelatina ou argila). — [uisdc](https://www.uisdc.com/2026-ui-design-2)
- "流光" do Linear, receita Framer: retângulo de 100×1 px com gradiente de #5E6AD2 a #6875E8, loop, delay de 3 s, ease-out de 1,5 s, deslocamento em X e opacidade indo a 0. Uma segunda faixa vertical com delay de 2 s fica defasada da primeira. **[antigo: 2023]** — [uisdc](https://www.uisdc.com/linear); tutorial relacionado: [少数派《如何打造 Linear 官网流光动效？》](https://sspai.com/post/79368) **[antigo]**
- Parallax: elementos interativos se movem mais rápido, ficam no primeiro plano e chamam o clique; o fundo se move devagar. No celular, usar o acelerômetro no lugar do mouse. **[antigo: 2014–2018]** — [uisdc parallax-effects-compared](https://www.uisdc.com/parallax-effects-compared); [uisdc interactive-mobile-background](https://www.uisdc.com/interactive-mobile-background)
- Fluido/WebGL: páginas com efeito líquido usando WebGL, GSAP e Three.js para guiar o olhar e dar "质感 físico". **[antigo: 2018]** — [uisdc](https://www.uisdc.com/liquid-web-design)
- 优设 recente (2026, mencionado na busca): o recurso "Kinetics" reúne 153 microinterações com física de mola, cada uma copiável como CSS, React ou prompt de IA. A URL do Kinetics não foi verificada. — [busca uisdc](https://www.uisdc.com/reverse-design-workflow) (não lido; não verificado)
- Ícones 3D animados: Airbnb "Lava" como alternativa ao Lottie (2025). — [woshipm/ISUX](https://www.woshipm.com/ucd/6243362.html)
- M3 Expressive: motion baseado em física de molas, a referência de 2025 para springs. — [woshipm/ISUX](https://www.woshipm.com/ucd/6243362.html)
- Fonte técnica não chinesa: as CSS scroll-driven animations (scroll-timeline e view-timeline) rodam fora da main thread, e o caso da NRK mostra que guiam a atenção. O Chrome 145 (2026) adiciona animações *scroll-triggered*. — [Chrome dev NRK](https://developer.chrome.com/blog/nrk-casestudy?hl=zh-cn); [Chrome scroll-triggered](https://developer.chrome.com/blog/scroll-triggered-animations?hl=zh-cn)

### Inferences
Estas são notas técnicas minhas, sem fonte citada:
- **Framer Motion (já no projeto)**: dá conta de tipografia cinética por palavra ou letra (`motion.span` com `staggerChildren`), botões táteis (`whileTap={{scale:0.94}}` com `type:"spring"`, por volta de stiffness 400 e damping 17), cursor magnético (`useMotionValue` + `useSpring` no `pointermove`, desligado em `(hover: none)`), parallax e progressão de scroll (`useScroll`/`useTransform`, que o projeto já usa sem setState). Fonte variável (por exemplo Inter, Roboto Flex ou Fraunces) animando `fontVariationSettings` dentro de `useTransform` tem custo baixo, só de layout de texto. Evite animar `font-size`, `width` e `top`: prefira `transform` e `opacity`.
- **Durações**: os degraus de 100 ms do 钉钉 combinam bem com tokens do tipo 100/200/300/500. Para o portfolio: hover 150–200 ms, entrada de seção 400–600 ms com ease-out (por exemplo `[0.22,1,0.36,1]`, minha sugestão, que não vem da fonte).
- **"流光", glow e ruído**: CSS puro (`conic-gradient`/`linear-gradient` + `@property` animando o ângulo, `mask-image`, ruído em SVG `feTurbulence` aplicado uma vez como background estático). Custo baixo no celular se forem poucas camadas. `backdrop-filter: blur()` (glassmorphism) é caro no celular quando cobre áreas grandes ou está empilhado, ainda mais sobre conteúdo que rola: limitar a 1–2 elementos pequenos (por exemplo a navbar).
- **Liquid Glass "de verdade"** (refração) exige shader WebGL/WebGPU ou SVG `feDisplacementMap`. O displacement em SVG é pesado e inconsistente no Safari. Fica como enfeite só no desktop, com fallback de blur simples.
- **GSAP + ScrollTrigger** (gratuito desde 2025): melhor que Framer para timelines de scroll longas com pin e scrub (scroll narrativo, "unboxing", modelo que explode). Custa cerca de 25–45 KB gz a mais. O pin pode brigar com a barra de endereço do iOS. Teste com `ScrollTrigger.normalizeScroll` ou prefira CSS scroll-driven animations com fallback.
- **Three.js / R3F / shaders** (orbe, partículas, gradiente em shader): cerca de 150 KB gz ou mais, bateria e GPU no celular. Recomendo carregar com lazy (`React.lazy` + IntersectionObserver), limitar DPR a 1.5, pausar fora da viewport e usar imagem AVIF estática como fallback em `prefers-reduced-motion` ou em aparelho fraco (`navigator.hardwareConcurrency <= 4`). Um shader de gradiente em fullscreen quad (sem Three, com WebGL cru ou bibliotecas leves como ogl) sai bem mais barato que uma cena 3D.
- Partículas: Canvas 2D com menos de cerca de 300 partículas é aceitável no celular. Milhares exigem WebGL.
- Acessibilidade: o projeto já respeita `prefers-reduced-motion`. Somar a regra do 钉钉 (no máximo 3 flashes por segundo) e um rótulo de texto nos estados "gerando".

### Gaps
- Nenhuma fonte chinesa lida traz valores numéricos de cubic-bezier ou spring de 2025–2026.
- Cursor magnético (磁吸光标): não encontrei artigo do 优设 dedicado ao tema.
- Ruído com gradiente (噪点渐变) aparece só dentro do estilo Linear (2023), sem artigo próprio de 2025–2026.

## 5. Notas sobre landing focada em conversão (CTA, prova social, cases)

### Takeaway
A mensagem do 优设 em 2025 é que conversão vence efeito: título alinhado à esquerda e claro, CTA óbvio que reduz atrito (checkmarks, demo antes do cadastro), poucas métricas-chave, carregamento rápido e animação a serviço da história. Os guias de landing do 优设 (mais antigos) acrescentam proposta de valor em menos de 8 segundos e o "teste dos cinco segundos". Prova social quase não aparece nas fontes lidas.

### Cited Findings
- O relatório de 2025 chama de maior tendência o "注重转化率的传统排版". PhotoAI.com: título à esquerda, ação clara, sem efeitos. perspective.co: copy concisa, CTA com checkmarks, demo visível antes do cadastro. getdropset.app: narrativa com animação que apoia a mensagem. buffer.com: CTA claro e algumas métricas-chave. Prioridade declarada: função, depois facilidade de navegar, depois estética. O noon.ai aparece como exemplo de lentidão que estraga a experiência. — [uisdc](https://www.uisdc.com/2025-web-trends)
- 《如何设计落地页，才能获得更高的转化率？》: comece pela proposta de valor, porque o visitante dá menos de 8 s de atenção; use o "五秒测试" para checar a hierarquia. **[antigo; data não verificada]** — [uisdc](https://www.uisdc.com/landing-page)
- 《如何做落地页设计？这儿有20个顶尖的案例和优点分析》: elogia o Slack por não ter animação ou ornamento desnecessário que distraia. **[antigo]** — [uisdc](https://www.uisdc.com/landing-page-20-design-case)
- Tipografia para landing de marketing: escala de 1.5 a 1.618, com 10% de acento reservado ao CTA (60-30-10). Copy do hero decide qual de duas páginas geradas por IA é melhor. — [sspai](https://sspai.com/post/105156)
- Bento para mostrar casos de uso e recursos: chroniclehq.com usa caixas não uniformes com texto discreto. Mantenha cards visualmente complexos leves e não preencha as caixas com imagens de IA aleatórias. — [uisdc](https://www.uisdc.com/2025-web-trends)
- Ferramenta citada pelo 优设: Kage, biblioteca de landings reais com botão "Copy as prompt" para colar no Claude Code ou no Cursor. — [busca uisdc reverse-design-workflow](https://www.uisdc.com/reverse-design-workflow) (não lido na íntegra)

### Inferences
- Para o portfolio, faz sentido montar um hero com título à esquerda e um único CTA (WhatsApp ou agendar). Os cases entram em grade Bento com uma métrica de resultado por card (estilo Buffer). Uma demo de IA "viva" fica logo após o hero, cumprindo o papel de "demo antes do cadastro" (perspective.co). A animação pesada fica restrita a um momento só. A velocidade (LCP) é tratada como requisito de conversão, como o próprio 优设 enfatiza.

### Gaps
- Não encontrei nas fontes chinesas de 2025–2026 orientação específica sobre prova social (depoimentos, logos de clientes, selos).
- Não há dados quantitativos de conversão (taxas, A/B) nas fontes lidas.
