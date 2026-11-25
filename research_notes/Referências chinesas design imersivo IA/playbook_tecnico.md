# Playbook técnico: efeitos nível Ardot (Tencent) em Vite + React 18 + TS + Tailwind 3 + Framer Motion 12

Contexto do projeto (lido em 24/11/2026): `package.json` tem só `react`/`react-dom` 18.3, `framer-motion` ^12.23, `lucide-react`, Vite 6, Tailwind 3.4. `src/App.tsx` (955 linhas) já usa `useScroll`, `useTransform`, `useReducedMotion`, `motion.create`, imagens com `loading="lazy"`, revelação de texto por caractere ligada à rolagem (opacity 0.2→1) e cards que encolhem (`targetScale`) na rolagem. O AGENTS.md exige motion values (sem `setState` por evento de rolagem) e respeito a "reduzir movimento". Ardot (desconstrução anterior): Next.js + GSAP/ScrollTrigger + three.js **CSS3DRenderer** (sem `<canvas>`, ~29 elementos com `matrix3d`, perspectiva ~795) + Swiper + vídeos MP4 de interface + PNG estático de fallback do hero; itens ao fundo do anel recebem `filter: blur(8px)` (classe `--back`).

Convenção: "(não verificado)" = afirmação vinda de conhecimento prévio, sem fonte aberta nesta sessão. Tamanhos "gzip" vêm da API do bundlephobia (pacote inteiro, sem tree-shaking), consultada em 24/11/2026.

## Tabela-resumo de bibliotecas (tamanho e licença)

### Takeaway
Dá para fazer quase tudo com o que o projeto já tem (Framer Motion + CSS). GSAP (27 KB gz core, grátis desde 2025) só vale se houver timelines complexas; three/R3F só para um momento WebGL lazy; ogl é a opção leve.

### Cited Findings
- `gsap` 3.15.1: 70.628 B min / **27.434 B gzip** (só o core; ScrollTrigger é extra) — [bundlephobia API gsap](https://bundlephobia.com/api/size?package=gsap)
- GSAP ficou 100% gratuito em abril/2025 (Webflow), incluindo plugins antes pagos (SplitText, MorphSVG), para uso comercial — [Webflow blog](https://webflow.com/blog/gsap-becomes-free); [GSAP 3.13 release](https://gsap.com/blog/3-13/); licença "standard no charge", PI continua da Webflow (não é OSI/MIT) — [gsap.com/standard-license](https://gsap.com/standard-license); [README @gsap/react](https://unpkg.com/@gsap/react@2.1.2/README.md)
- `lenis` 1.3.28: 18.983 B min / **5.483 B gzip** — [bundlephobia lenis](https://bundlephobia.com/api/size?package=lenis) (licença MIT — [npm lenis](https://npmjs.com/package/lenis))
- `embla-carousel-react` 8.6.0: 17.975 B min / **7.277 B gzip** — [bundlephobia embla](https://bundlephobia.com/api/size?package=embla-carousel-react) (MIT, não verificado)
- `swiper` 14.4.0: 67.089 B min / **20.499 B gzip** (pacote inteiro; importando só core + EffectCoverflow tende a ser menor) — [bundlephobia swiper](https://bundlephobia.com/api/size?package=swiper) (MIT, não verificado)
- `three` 0.187.0: 742.263 B min / **185.679 B gzip** (sem tree-shaking) — [bundlephobia three](https://bundlephobia.com/api/size?package=three); o tree-shaking do three "não é ideal" — [three.js forum](https://discourse.threejs.org/t/tree-shaking-three-js/1349?page=3)
- `@react-three/fiber` 9.8.2: 182.891 B min / **57.672 B gzip** (soma-se ao three) — [bundlephobia R3F](https://bundlephobia.com/api/size?package=@react-three/fiber)
- `ogl` 1.0.11: 131.430 B min / **34.177 B gzip** (pacote inteiro; é modular, uso real costuma ser bem menor) — [bundlephobia ogl](https://bundlephobia.com/api/size?package=ogl); "minimal WebGL library", mais baixo nível que three — [github oframe/ogl](https://github.com/oframe/ogl); [comparativo webgl-libs](https://awesome.ecosyste.ms/projects/github.com%2Fjsulpis%2Fwebgl-libs-comparison)
- O chunk do Ardot com three.js tinha 694 KB (não gzip), mesmo usando só CSS3DRenderer — [desconstrução local](./ardot_tencent_desconstrucao.md)

### Inferences
- Framer Motion já está no bundle: cada efeito feito com ele custa ~0 KB extra. GSAP + ScrollTrigger somaria ~40–45 KB gz (ScrollTrigger estimado, não verificado). Three inteiro (~186 KB gz) no caminho crítico seria inaceitável para mobile; só dentro de `import()` dinâmico.
- Ardot paga 694 KB de three só para posicionar DOM em 3D — isso é exatamente o que dá para replicar com ~60 linhas de CSS 3D + motion values.

### Gaps
- Tamanho isolado de `gsap/ScrollTrigger`, `@react-three/drei` (tree-shakeable, varia por import) e de `swiper/modules` EffectCoverflow não medidos.
- Licenças de Swiper/Embla/three (MIT pelo conhecimento prévio) não reabertas nesta sessão.

## 1. Anel orbital 3D de "adesivos" ao redor do logo, com desfoque por profundidade, controlado por rolagem/arraste/mouse

### Takeaway
Recomendo **CSS 3D "calculado em JS" com motion values do Framer** (cada item recebe `translate3d/scale/zIndex/blur` a partir de um ângulo único), que reproduz o que o CSS3DRenderer faz no Ardot sem baixar three. R3F/drei só se o anel virar WebGL de verdade (reflexos, luz), o que não é necessário.

### Cited Findings
- Ardot: 29 elementos com `matrix3d`, câmera perspectiva ~1/795, sem canvas; itens ao fundo com `filter: blur(8px)` (classe `--back`), cards de duas faces; PNG estático `carousel-static-pc.png` como fallback — [desconstrução local](./ardot_tencent_desconstrucao.md)
- CSS3DRenderer transforma elementos HTML arbitrários em espaço 3D usando CSS 3D e fica fora da distribuição padrão do three (import separado, `examples/jsm`) — [Three.js Cookbook (trecho)](https://m.isave.qq.com/read/1036704205/21)
- Exemplos oficiais de referência: [three.js css3d_periodictable](https://threejs.org/examples/#css3d_periodictable) (layout em hélice/esfera) e [css3d_sprites](https://threejs.org/examples/#css3d_sprites) (não reabertos nesta sessão)
- Tutoriais chineses: "CSS 实现3d轮播图的一些思路" — loop infinito com keyframes CSS + `animation-delay` negativo por item, mais performático que a versão com transições Vue — [juejin 7375526202805207074](https://juejin.cn/post/7375526202805207074); `perspective` + `transform-style: preserve-3d` para carrossel 3D de canto — [juejin 7137091192876957703](https://juejin.cn/post/7137091192876957703); versão WebGL com kokomi.js — [juejin 7142655026451152904](https://juejin.cn/post/7142655026451152904); um post Vue3 + CSS3DRenderer/CSS3DObject inspirado no periodictable (URL exata entre [7105676443639611405](https://juejin.cn/post/7105676443639611405) / [7362725616569663503](https://juejin.cn/post/7362725616569663503) / [7389643363161505802](https://juejin.cn/post/7389643363161505802), não verificado qual)
- Codrops: carrossel 3D girando com a rolagem (GSAP) — [On-Scroll 3D Carousel, mai/2025](https://tympanus.net/codrops/2025/05/07/on-scroll-3d-carousel/); imagens em caminho ondulado com `perspective`/`preserve-3d` + ScrollTrigger + Lenis — [Exploring 3D Image Rotations on Scroll](https://tympanus.net/codrops/?p=116660); carrossel infinito com `perspective` no palco — [Building a 3D Infinite Carousel, nov/2025](https://tympanus.net/codrops/2025/11/11/building-a-3d-infinite-carousel-with-reactive-background-gradients/)
- `filter`, `opacity<1`, `clip-path`, `mask`, `overflow≠visible`, `mix-blend-mode`, `isolation` são "grouping properties" que achatam `preserve-3d` — [MDN transform-style](https://developer.mozilla.org/en-US/docs/Web/CSS/transform-style) (não reaberto nesta sessão)

### Inferences
- **Comparativo**:
  - *CSS 3D puro em React (recomendado)*: 0 KB extra, DOM acessível (`<img alt>`), nítido em qualquer DPR, fácil de ter fallback. Limite: >~30 itens com blur começa a pesar no mobile.
  - *three CSS3DRenderer*: mesma técnica de saída (DOM + `matrix3d`), mas com câmera/cena do three; útil só se for animar layouts complexos (esfera/hélice/grade estilo periodictable com tween entre eles). Custo: three no bundle.
  - *R3F + drei `<Image>`/`<Html>`*: WebGL real (texturas, shader de desfoque/DoF, curvatura). +~240 KB gz (three + fiber) antes do drei; `<Html>` volta a ser DOM sobreposto, perdendo a vantagem. Só se houver um shader-assinatura.
- **Receita (CSS 3D calculado)**:
  - Um `const angle = useMotionValue(0)` global. Cada item `i` deriva `θ = angle + i·360/N`; `x = R·sin θ`, `z = R·cos θ`, `y = R·0.18·cos θ` (inclinação do anel), `scale = P/(P − z)` com P≈800 (≈ perspectiva 795 do Ardot); `zIndex = round(z)`; `depth = (z+R)/2R` (0 fundo → 1 frente). Aplicar via `useTransform(angle, fn)` em `style={{ x, y, scale, zIndex }}` → sem re-render React.
  - Não usar `preserve-3d` no container se for usar blur: posicionar itens em 2.5D (translate + scale + zIndex) evita bugs de achatamento e de ordenação do Safari. Se usar `preserve-3d` (rotateY no container + `rotateY(i·step) translateZ(R)` nos filhos + contrarrotação para encarar a câmera), colocar o `filter` só no `<img>` folha, nunca no pai 3D.
  - **Desfoque por profundidade barato**: em vez de `filter: blur(Npx)` contínuo (repinta a cada frame), empilhar duas imagens por adesivo — nítida e pré-desfocada (gerada no build/export) — e cruzar `opacity` por `depth`. Opacity é composta na GPU; blur contínuo não. Alternativa estilo Ardot: alternar classe `--back` (blur 8px) com `transition: filter .4s` quando `depth < 0.35` — muda poucas vezes por volta.
  - **Controle**: auto-rotação com `useAnimationFrame((t, dt) => angle.set(angle.get() + speed*dt))`; arraste com `onPan` (somar `info.delta.x * k`) e, no `onPanEnd`, `animate(angle, angle.get() + info.velocity.x*k2, { type: "inertia" })`; rolagem com `useScroll({ target })` → `useTransform(scrollYProgress, [0,1], [0, 180])` somado ao ângulo; mouse com `useSpring` no `rotateX` do palco (±6°) só em `(hover:hover) and (pointer:fine)`.
  - Pausar com `useInView(ref)` (parar o `useAnimationFrame`) e em `document.hidden`.
- **Mobile**: N=10–14 itens, imagens AVIF 2× do tamanho exibido (~160–240 px), sem blur contínuo; arraste horizontal com `touch-action: pan-y` para não brigar com a rolagem vertical.
- **Reduced motion**: sem auto-rotação nem inércia; mostrar o anel parado num ângulo "bonito" (ou o PNG estático, como o Ardot) e permitir no máximo troca por botões.

### Gaps
- Não foi possível confirmar se o Ardot alterna `--back` por classe ou calcula blur contínuo por frame (só se observou o valor 8px).
- Sem benchmark público de custo de `filter: blur` em N camadas em Android low-end.

## 2. Transição hero → mockup gigante do produto, "pinado" na rolagem (scale / clip-path)

### Takeaway
No projeto atual, prefira **`position: sticky` + `useScroll` do Framer** (o navegador faz o "pin" nativamente, sem pin-spacer nem JS no iOS). Use GSAP ScrollTrigger só se precisar de timelines encadeadas com vários pins; aí use `useGSAP` + `gsap.matchMedia`.

### Cited Findings
- ScrollTrigger `pin`: não animar o próprio elemento pinado, animar filhos; `pinSpacing` adiciona padding (`false` ou `"margin"`); por padrão usa `position: fixed` quando o scroller é o body, senão transforms; `will-change: transform` em ancestral pode quebrar o `fixed`; `anticipatePin: 1` evita "flash" em rolagem rápida; `invalidateOnRefresh` regrava valores no resize; resize só recalcula após 200 ms de pausa; `ScrollTrigger.matchMedia()` está DEPRECATED → usar `gsap.matchMedia()` — [Docs ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/)
- `ScrollTrigger.normalizeScroll(true)` move a rolagem para a thread JS para sincronizar e conter a barra de endereço; no iOS recente em retrato a barra ainda mostra/esconde; doc sugere combinar com `ScrollTrigger.config({ ignoreMobileResize: true })` — [normalizeScroll()](https://gsap.com/docs/v3/Plugins/ScrollTrigger/static.normalizeScroll()); [config()](https://gsap.com/docs/v3/Plugins/ScrollTrigger/static.config%28%29/)
- Relatos de normalizeScroll inconsistente no iOS (saltos em iPhones novos, quebra em antigos), chamado pela própria equipe de "best attempt" — [fórum GSAP 36502](https://gsap.com/community/forums/topic/36502-scrolltriggernormalizescroll-doesnt-work-on-some-ios-devices/); momentum morto ao passar do fim da página no iOS Safari — [fórum 45397](https://gsap.com/community/forums/topic/45397-normalizescroll-momentum-killed-after-attempting-to-scroll-past-page-bottom-ios-safari/); problemas em modo economia de bateria — [fórum 39457](https://gsap.com/community/forums/topic/39457-persistent-issue-with-gsap-scroll-trigger-on-iphone-in-battery-save-mode/); jank só no iPhone com pin + imagens pesadas — [fórum 45355](https://gsap.com/community/forums/topic/45355-iphone-scroll-performance-issues-%E2%80%93-pinned-scrolltrigger-motionpath-heavy-images/)
- `useGSAP()` (pacote `@gsap/react`) substitui `useEffect/useLayoutEffect` e faz cleanup automático via `gsap.context()`; registrar `gsap.registerPlugin(useGSAP, ScrollTrigger)` fora do componente; sem ele, usar `gsap.context()` + `ctx.revert()` no `useEffect` — [README @gsap/react](https://unpkg.com/@gsap/react@2.1.2/README.md); [GSAP + frameworks](https://gsap.com/resources/frameworks/)
- `gsap.matchMedia()` aceita condições como `(prefers-reduced-motion: reduce)` e reverte automaticamente — [gsap.matchMedia docs](https://gsap.com/docs/v3/GSAP/gsap.matchMedia()) (não reaberto nesta sessão)
- Unidades `svh/lvh/dvh` resolvem a variação da barra de endereço — [web.dev viewport units](https://web.dev/blog/viewport-units) (não reaberto); `useScroll` com `target`/`offset` — [motion.dev useScroll](https://motion.dev/docs/react-use-scroll) (não reaberto)

### Inferences
- **Receita Framer (recomendada)**: `<section ref={ref} className="relative h-[300vh]">` → `<div className="sticky top-0 h-[100svh] overflow-clip">`. `const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] })`. Hero: `opacity/y/scale` em [0, .25]. Mockup: `scale: [0.55, 1]` em [.15, .6]; revelação com `clipPath: useTransform(p, [.1,.5], ["inset(30% 20% 30% 20% round 48px)", "inset(0% 0% 0% 0% round 24px)"])`. Animar `transform` e `clip-path` (inset) em vez de `width/height`. Usar `100svh` (não `100vh`/`dvh`) para não recalcular quando a barra some.
- Pitfalls de `sticky`: qualquer ancestral com `overflow: hidden` mata o sticky → usar `overflow: clip` (ou `overflow-x: clip` no body); não colocar `transform` no ancestral direto.
- **Se usar GSAP**: `useGSAP(() => { const mm = gsap.matchMedia(); mm.add({ ok: "(prefers-reduced-motion: no-preference)" }, () => { gsap.timeline({ scrollTrigger: { trigger: ref.current, start: "top top", end: "+=200%", pin: true, scrub: 0.5, anticipatePin: 1, invalidateOnRefresh: true } }).to(mock, { scale: 1, clipPath: "inset(0% round 24px)" }) }) }, { scope: ref })`. No React 18 StrictMode (dev), sem cleanup os triggers duplicam — o `useGSAP` resolve. Chamar `ScrollTrigger.refresh()` depois que imagens/vídeo do mockup carregarem (altura muda). Não misturar GSAP e Framer animando a mesma propriedade do mesmo elemento.
- Evitar `normalizeScroll` por padrão; testar primeiro só com `ignoreMobileResize: true`.
- **Reduced motion**: sem pin/scrub; seção com altura natural, hero e mockup em sequência com fade simples (ou nada).

### Gaps
- Não encontrei benchmark comparando jank de sticky nativo vs ScrollTrigger pin no iOS 18/26; a preferência por sticky é inferência (menos JS na rolagem).

## 3. Demo roteirizada dentro do mockup: prompt digitado → resultado, cursores multiplayer com nome, chat de WhatsApp

### Takeaway
Para o portfolio, **animação DOM** (Framer `useAnimate` + motion values) é melhor que vídeo: nítida em qualquer escala do mockup, poucos KB, editável, traduzível e com estado estático para reduced-motion. Vídeo só para gravações reais de tela complexas (Reel, painel real) — MP4 H.264 mudo, `playsinline`, `poster`, e nunca depender do autoplay.

### Cited Findings
- Ardot usa vídeos MP4 de interface (`interface-video.mp4`, `AI01/02/03.mp4`) e cursores nomeados (Amy, Lee, Zhao) sobre as telas — [desconstrução local](./ardot_tencent_desconstrucao.md)
- iOS: vídeos `muted` podem autoplay; `playsinline` permite tocar inline sem fullscreen — [WebKit: New video policies for iOS](https://webkit.org/blog/6784/new-video-policies-for-ios/)
- Low Power Mode desativa autoplay de vídeos silenciosos e mostra botão de play — [WebKit bug 168985 (via auto-bugs)](https://auto-bugs.webkit.org/show_bug.cgi?id=168985); [WebKit bug 216887](https://bugs.webkit.org/show_bug.cgi?id=216887); relatos atuais — [Apple Dev Forums 813352](https://developer.apple.com/forums/thread/813352); até muted é pausado em Low Power Mode (fonte secundária) — [TestMu blog](https://www.testmuai.com/blog/video-audio-autoplay-policies-across-browsers/)
- O botão de play aparece em Low Power Mode mesmo sem atributo `controls` — [WebKit bug 216887](https://bugs.webkit.org/show_bug.cgi?id=216887)
- `useAnimate` permite sequências de animação imperativas com escopo — [motion.dev useAnimate](https://motion.dev/docs/react-use-animate) (não reaberto)

### Inferences
- **Digitação**: `const n = useMotionValue(0); const shown = useTransform(n, v => prompt.slice(0, Math.round(v)))` e renderizar `<motion.span>{shown}</motion.span>` (motion value como filho, sem re-render). `animate(n, prompt.length, { duration: prompt.length*0.045, ease: "linear" })`. Cursor piscante em CSS `@keyframes`.
- **Resultado gerado**: skeleton shimmer (gradiente animado em `background-position`) → cards entram com `staggerChildren`. Orquestrar tudo num `async` loop com `useAnimate`: `await animate(...)` em sequência, `while (inView)`.
- **Cursores multiplayer**: componente `<Cursor name="IA" color>` (SVG seta + pílula com nome); caminho por keyframes `animate(scope, { x: [..], y: [..] }, { duration, ease: "easeInOut", times })`; "clique" = scale 0.9 + ripple. Coordenadas em % do mockup para escalar junto. Ex. Peixaria: cursores "Cliente", "IA", "Garçom".
- **Chat WhatsApp**: lista de mensagens com `AnimatePresence` + `layout` (as anteriores sobem), indicador "digitando…" de 3 pontos, ticks azuis aparecendo com delay. Tudo DOM, ~2–5 KB.
- **Vídeo (quando usar)**: `<video muted playsInline loop preload="none" poster="frame.avif">` + IntersectionObserver para `play()`/`pause()`; tratar a Promise de `play()` (rejeitada → manter poster). Codificar 720p, 8–12 s, sem áudio, H.264 (`-crf 26 -preset slow -movflags +faststart -an`) e opcional AV1/VP9 WebM como primeira `<source>`. Ordem de grandeza (não verificado): 0,5–1,5 MB para UI de 10 s em 720p; UI com fundo chapado comprime muito bem.
- **Reduced motion**: mostrar o estado final (prompt completo + resultado + chat completo), sem cursores andando; vídeo não toca automático, fica no poster com botão.

### Gaps
- Política de autoplay do iOS 26 não confirmada em documentação oficial atual da Apple (fontes são bugs WebKit e fóruns).
- Sem medição real de MP4 vs WebM para gravações de UI; os números acima são estimativa.

## 4. Carrossel coverflow 3D

### Takeaway
Para 3–6 cards de demo, **Framer custom** (drag + snap + `useTransform` por card) é suficiente e não adiciona peso. Swiper EffectCoverflow (o que o Ardot usa) é o caminho mais rápido se quiser loop, paginação e acessibilidade prontos (~20 KB gz inteiro). Embla (7 KB gz) é ótimo para o arrasto, mas o 3D você escreve. A versão "só CSS" com scroll-snap + `view()` é elegante, mas o suporte ainda exige fallback.

### Cited Findings
- Swiper 14.4.0 ~20,5 KB gz (pacote completo) — [bundlephobia swiper](https://bundlephobia.com/api/size?package=swiper); efeitos Coverflow/Creative/Cards documentados — [Swiper API](https://swiperjs.com/swiper-api) e [Swiper demos](https://swiperjs.com/demos) (não reabertos)
- Embla React 8.6.0 ~7,3 KB gz — [bundlephobia embla](https://bundlephobia.com/api/size?package=embla-carousel-react)
- Cover Flow só com CSS (scroll snap + scroll-driven animations, sem JS) — [Addy Osmani, Cover Flow with Modern CSS](https://addyosmani.com/blog/coverflow/); carrosséis CSS-only experimentais — [Codrops jan/2024](https://tympanus.net/codrops/2024/01/24/experimental-css-only-carousels-with-scroll-driven-animations)
- `animation-timeline: view()`: Chrome/Edge 115+, Safari e iOS 26.0+, Samsung Internet 23+, Firefox listado a partir da 159 — [caniuse animation-timeline view()](https://caniuse.com/mdn-css_properties_animation-timeline_view); antes ficava atrás de flag no Firefox — [Mozilla support](https://support.mozilla.org/it/questions/1512085)

### Inferences
- **Receita Framer**: `const x = useMotionValue(0)`; trilho `drag="x"` com `dragConstraints` e `onDragEnd` → índice = `round(-x/step)` limitado, `animate(x, -i*step, { type: "spring", stiffness: 300, damping: 35 })`. Para cada card: `const d = useTransform(x, v => (v + i*step)/step)` (distância em cards do centro); `rotateY = d * -35°`, `z = -|d|*120`, `scale = 1 - |d|*0.12`, `opacity = 1 - |d|*0.25`. Palco com `perspective: 1200px`; filtro/sombra no filho. Teclado: setas mudam índice; `aria-roledescription="carousel"`.
- Swiper: `import { Swiper, SwiperSlide } from "swiper/react"; import { EffectCoverflow, Pagination, A11y } from "swiper/modules"` e `coverflowEffect={{ rotate: 30, depth: 120, modifier: 1, slideShadows: false }}`; carregar via `lazy()` se ficar abaixo da dobra. `slideShadows: false` é mais barato no mobile.
- **Mobile**: limitar a 3 cards renderizados com 3D (os demais `visibility: hidden`); arraste nativo de Swiper/Embla é mais "certo" no toque que o drag do Framer em listas longas.
- **Reduced motion**: sem rotação 3D, transição por fade/slide curto; Swiper permite `speed: 0`; no CSS-only envolver em `@media (prefers-reduced-motion: no-preference)`.

### Gaps
- Tamanho tree-shaken de Swiper core + EffectCoverflow não medido; licença MIT de Swiper/Embla não reconfirmada nesta sessão.

## 5. Título que revela de desfocado+cinza para nítido+preto; tipografia cinética/variável

### Takeaway
Usar **CSS scroll-driven (`animation-timeline: view()`) como melhoria progressiva** dentro de `@supports` + `@media (prefers-reduced-motion: no-preference)`, com fallback em Framer `useScroll` (padrão que o App.tsx já usa). Animar blur em textos grandes é caro: limitar a ≤8px e a uma faixa curta da rolagem; no mobile, preferir só cor/opacity.

### Cited Findings
- Suporte de `view()` (ver tabela no item 4) — [caniuse](https://caniuse.com/mdn-css_properties_animation-timeline_view); visão geral do recurso — [web-features: scroll-driven animations](https://web-platform-dx.github.io/web-features-explorer/features/scroll-driven-animations); guia — [MDN CSS scroll-driven animations](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll-driven_animations) (não reaberto)
- Animações 3D de texto ligadas à rolagem com CSS + ScrollTrigger — [Codrops nov/2025](https://tympanus.net/codrops/2025/11/04/creating-3d-scroll-driven-text-animations-with-css-and-gsap/)
- SplitText (GSAP) foi reescrito em 2025 (14 novos recursos) e agora é grátis; pode rodar sem o core — [Webflow: SplitText rewrite](https://webflow.com/blog/gsap-splittext-rewrite); [GSAP 3.13](https://gsap.com/blog/3-13/)
- Ardot: títulos entram cinza-claro desfocados e ficam pretos/nítidos com a rolagem; fonte Inter variável 100–900 — [desconstrução local](./ardot_tencent_desconstrucao.md)

### Inferences
- **CSS**: `@supports (animation-timeline: view()) { @media (prefers-reduced-motion: no-preference) { .reveal { animation: reveal linear both; animation-timeline: view(); animation-range: entry 10% cover 45%; } } } @keyframes reveal { from { filter: blur(8px); color: #b8b8b8; opacity:.4 } to { filter: blur(0); color: #0a0a0a; opacity:1 } }`. Roda fora da thread principal (quando só envolve propriedades compostas; `filter`/`color` ainda repintam).
- **Fallback Framer**: `useScroll({ target: ref, offset: ["start 0.9", "start 0.45"] })` → `filter: useTransform(p, [0,1], ["blur(8px)", "blur(0px)"])`, `color: useTransform(p, [0,1], ["#b8b8b8", "#0a0a0a"])`. Detectar `CSS.supports("animation-timeline: view()")` para não duplicar.
- Por palavra (efeito mais rico): dividir em `<span>` por palavra (não por letra, para não explodir o DOM), cada uma com faixa defasada — o App.tsx já faz por caractere com opacity; trocar para palavra reduz nós.
- **Tipo variável**: animar `font-variation-settings: "wght"` muda a largura do texto → reflow a cada frame e risco de CLS; usar apenas em palavras isoladas com largura reservada (`display:inline-block; min-width`) ou animar `transform`/`opacity` em vez de peso. Inter já é variável no Ardot; para o portfolio, uma fonte variável com eixo `wght` carregada com `font-display: swap`.
- **Reduced motion**: texto já nítido e preto, sem animação.

### Gaps
- Status exato do Firefox estável em 11/2026 (caniuse diz 159) não confirmado nas notas de versão da Mozilla.
- Não medi custo de `filter: blur` em `animation-timeline` no Safari 26.

## 6. Texturas: grão, tinta spray, halftone, pontos, papel quadriculado; acentos manuscritos

### Takeaway
Pontos e quadriculado: **gradientes CSS puros** (0 bytes). Grão: **tile pequeno pré-renderizado** (PNG/AVIF 128–256 px) em vez de `feTurbulence` ao vivo em tela cheia. Borda spray do logo: **assar na imagem/SVG** em vez de filtro em tempo real. Manuscrito: Google Fonts com subset `text=` só para a frase.

### Cited Findings
- `feTurbulence` gera ruído Perlin (`baseFrequency`, `numOctaves`, `stitchTiles`) — [MDN feTurbulence](https://developer.mozilla.org/en-US/docs/Web/SVG/Element/feTurbulence) (não reaberto); técnica de gradiente granulado com SVG noise — [CSS-Tricks Grainy Gradients](https://css-tricks.com/grainy-gradients/) (2021, não reaberto)
- Google Fonts aceita parâmetro `text=` para baixar só os glifos usados — [Google Fonts: optimizing requests](https://developers.google.com/fonts/docs/getting_started#optimizing_your_font_requests) (não reaberto)
- Ardot: papel quadriculado no hero, halftone em gradiente menta, logo com borda de tinta spray, assinatura manuscrita verde "Your eyes, your rules" — [desconstrução local](./ardot_tencent_desconstrucao.md)

### Inferences
- **Dot grid**: `background-image: radial-gradient(circle, rgb(0 0 0 / .14) 1px, transparent 1.6px); background-size: 18px 18px;`. **Quadriculado**: `linear-gradient(to right, rgb(0 0 0/.06) 1px, transparent 1px), linear-gradient(to bottom, rgb(0 0 0/.06) 1px, transparent 1px); background-size: 32px 32px;` (Tailwind: classes utilitárias em `@layer utilities`).
- **Halftone**: dots radiais + `mask-image: linear-gradient(...)` (ou `radial-gradient`) para o tamanho aparente dos pontos degradar; alternativa: SVG `<pattern>` com círculos de raio variável assado num AVIF.
- **Grão**: gerar no build um tile 256×256 (SVG `feTurbulence baseFrequency=".8" numOctaves="3" stitchTiles="stitch"` + `feColorMatrix` para alpha) e exportar PNG/AVIF (~5–15 KB, estimativa); aplicar como `::after` com `opacity:.08–.15` **dentro das seções** (não como overlay `fixed` de tela inteira com `mix-blend-mode`, que força composição extra a cada rolagem no mobile).
- **Spray/tinta no logo**: no Figma/Illustrator ou com SVG `feTurbulence` + `feDisplacementMap` aplicado **uma vez** e exportado; servir SVG/AVIF final.
- **Fontes manuscritas com latim/português (não verificado glifo a glifo)**: Caveat (variável, OFL, latin-ext), Kalam, Permanent Marker (marcador grosso), Nothing You Could Do, Reenie Beanie, Gochi Hand. Acentos PT (ã, ç, é, ô) ficam no Latin-1, normalmente cobertos; testar a frase real. Carregar com `display=swap&text=Feito%20em%20Bel%C3%A9m` para ~2–5 KB.
- **Reduced motion**: texturas são estáticas — não precisam mudar; se o grão "dançar" (animação de `background-position`), desligar.

### Gaps
- Pesos reais dos tiles de grão e cobertura de glifos de cada fonte não medidos.

## 7. Adesivos recortados que vazam das bordas dos cards, com parallax/tilt; pipeline de produção com IA

### Takeaway
Produzir os adesivos **offline** (geração/foto → remoção de fundo BiRefNet via rembg, MIT → contorno branco por dilatação do alpha → AVIF/WebP com alpha), e no site posicioná-los `absolute` com offsets negativos em cards `overflow: visible`, com parallax por `useScroll` e tilt só em ponteiro fino.

### Cited Findings
- rembg é MIT e inclui modelos BiRefNet (general, lite, portrait, DIS) — [github danielgatis/rembg](https://github.com/danielgatis/rembg)
- BiRefNet: licença MIT no Hugging Face — [BiRefNet README](https://huggingface.co/not-lain/BiRefNet/raw/main/README.md); uso comercial permitido no fal.ai — [fal.ai BiRefNet](https://fal.ai/models/fal-ai/birefnet)
- BRIA RMBG-2.0 (baseado em BiRefNet) é **CC BY-NC 4.0, não comercial** — [Hugging Face briaai/rmbg-2.0](https://huggingface.co/briaai/rmbg-2.0)
- Relato (individual) de que o modelo padrão do rembg reduz e reamplia, gerando bordas "borradas"; BiRefNet em alta resolução se sai melhor — [blog ice-ice-bear, abr/2026](https://ice-ice-bear.github.io/posts/2026-04-15-birefnet/)
- Ardot: gato, pégaso, lâmpada 3D, patinhas, rabisco vazando dos cards; ícones em traço vazando do topo — [desconstrução local](./ardot_tencent_desconstrucao.md)

### Inferences
- **Pipeline**: (1) gerar ilustração ("die-cut sticker, thick white border, flat studio background", estilo 2.5D/clay ou arte clássica remixada com elementos do Pará) ou usar foto real do cliente; (2) `rembg i -m birefnet-general in.png out.png` (evitar RMBG-2.0 em trabalho comercial); (3) contorno branco dilatando o alpha (ImageMagick, receita a testar): `magick out.png \( +clone -alpha extract -morphology Dilate Disk:14 -background white -alpha shape \) +swap -compose over -composite sticker.png`; sombra suave opcional assada; (4) exportar AVIF/WebP com alpha 2× do tamanho exibido (sharp/squoosh), `width/height` explícitos.
- Evitar contorno via CSS `filter: drop-shadow` em cadeia (8 sombras = caro, repinta) — assar no arquivo.
- **No layout**: card `relative overflow-visible rounded-[40px]`; adesivo `absolute -top-10 -right-6 w-36 pointer-events-none select-none` com `alt=""` se decorativo; z-index acima do card vizinho. Parallax: `y = useTransform(scrollYProgress, [0,1], [24,-24])` e leve `rotate`. Tilt: `onPointerMove` → `rotateX/rotateY` via `useSpring` (±8°), só com `matchMedia("(hover: hover) and (pointer: fine)")`.
- **Mobile**: sem tilt (não pedir DeviceOrientation, que no iOS exige permissão); parallax ≤16px; adesivos menores para não cobrir texto.
- **Reduced motion**: adesivos fixos, sem parallax/tilt.

### Gaps
- Comando ImageMagick não testado aqui; ferramentas comerciais (Photoroom, Adobe Express) não comparadas nesta sessão.

## 8. Seções arredondadas que deslizam umas sobre as outras (sticky stacking) e bento saturado

### Takeaway
Puro CSS: cada seção `sticky top-0` com cantos 40–60px e z-index crescente; o "afundar" da anterior (scale/brightness) com `useScroll` — padrão que o App.tsx já tem nos cards com `targetScale`. Bento com CSS Grid + Tailwind, sem biblioteca.

### Cited Findings
- Ardot: seção com cantos muito arredondados "sobe" sobre a anterior; bento azul-royal/verde-limão/verde-escuro sobre grade de linhas; linha curva verde ligando cards — [desconstrução local](./ardot_tencent_desconstrucao.md)
- ScrollTrigger pin com `pinSpacing: false` é a alternativa GSAP para empilhar — [Docs ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/)

### Inferences
- **Receita**: `<section className="sticky top-0 min-h-[100svh] rounded-t-[48px] -mt-12 shadow-[0_-20px_60px_rgb(0_0_0/.12)]" style={{ zIndex: i }}>`. Para a seção anterior "recuar": `useScroll({ target: nextRef, offset: ["start end", "start start"] })` → `scale [1, .94]`, `filter: brightness(1 → .85)` (ou um overlay preto com opacity, mais barato que filter).
- Seções mais altas que a tela: sticky com `top: calc(100svh - altura)` ou só a última faixa sticky, para o usuário conseguir ler o conteúdo inteiro antes de ser coberto.
- **Linha curva entre cards**: SVG `<path>` com `pathLength` animado por `useScroll` (`motion.path style={{ pathLength }}`).
- **Bento**: `grid grid-cols-2 md:grid-cols-6 auto-rows-[180px] gap-4`, spans `md:col-span-4 md:row-span-2`; cores saturadas com texto em contraste AA; no mobile 1–2 colunas.
- **Reduced motion**: manter o empilhamento (é layout, não animação), remover scale/brightness.

### Gaps
- Nenhuma fonte externa específica consultada para sticky stacking em iOS 26 (comportamento de sticky é estável, mas não verificado nesta sessão).

## 9. Momento WebGL opcional (partículas/shader): ogl vs three; lazy-load e pausa fora da tela

### Takeaway
Se houver um momento WebGL, use **ogl** (34 KB gz pacote inteiro, bem menos tree-shaken) para um shader full-screen ou partículas; three/R3F (~186 KB + ~58 KB gz) só se precisar de cena 3D rica. Sempre via `import()` dinâmico disparado por IntersectionObserver, com DPR limitado, pausa fora da tela e imagem estática para reduced-motion/low-end.

### Cited Findings
- Tamanhos: ogl 34.177 B gz; three 185.679 B gz; R3F 57.672 B gz — [bundlephobia ogl](https://bundlephobia.com/api/size?package=ogl), [three](https://bundlephobia.com/api/size?package=three), [R3F](https://bundlephobia.com/api/size?package=@react-three/fiber)
- Discussão de performance Lenis + GSAP + R3F no mobile — [Lenis discussion #431](https://github.com/darkroomengineering/lenis/discussions/431); dicas de 55–60 fps no mobile com three — [three.js forum 78206](https://discourse.threejs.org/t/how-to-achieve-three-js-55-60-fps-on-mobile-with-great-smooth-experience/78206)
- O próprio Ardot não usa canvas no hero (escolheu DOM 3D) — [desconstrução local](./ardot_tencent_desconstrucao.md)
- `React.lazy` + `Suspense` para code splitting — [react.dev lazy](https://react.dev/reference/react/lazy) (não reaberto)

### Inferences
- **Receita ogl**: `Renderer({ dpr: Math.min(devicePixelRatio, 1.5), alpha: true, antialias: false })`, `Triangle` + `Program` (fragment shader de ruído/gradiente) + `Mesh`; loop `requestAnimationFrame` que só roda quando `inView && !document.hidden`; `ResizeObserver` para tamanho; no unmount `gl.getExtension("WEBGL_lose_context")?.loseContext()`.
- **R3F**: `<Canvas frameloop="demand" dpr={[1, 1.5]}>` e invalidar só quando visível; drei `PerformanceMonitor` para baixar DPR (não verificado).
- **Gate de dispositivo**: não montar se `prefers-reduced-motion: reduce`, `navigator.connection?.saveData`, `deviceMemory < 4` ou `hardwareConcurrency <= 4` (heurística); mostrar AVIF estático com o mesmo visual.
- **Reduced motion**: renderizar 1 frame (ou a imagem estática) e parar.

### Gaps
- Não medi bundle real tree-shaken de um shader simples em ogl vs three.

## Transversal A — Smooth scroll (Lenis) com ScrollTrigger e iOS

### Takeaway
Para este portfolio, **não usar Lenis** (ou só no desktop): o ganho é só na roda do mouse, no toque o iOS já tem rolagem nativa melhor, e `syncTouch` é fonte comum de bugs. Se usar, ligar a ScrollTrigger pelo ticker e desligar em reduced-motion.

### Cited Findings
- Lenis 5,5 KB gz — [bundlephobia lenis](https://bundlephobia.com/api/size?package=lenis)
- Integração oficial: `lenis.on('scroll', ScrollTrigger.update)` + `gsap.ticker.add(t => lenis.raf(t*1000))`; `syncTouch` imita a rolagem de toque mas "pode ser instável no iOS<16"; Safari limitado a 60 fps — [Lenis README](https://raw.githubusercontent.com/darkroomengineering/lenis/main/README.md); [README 1.3.23](https://cdn.jsdelivr.net/npm/lenis@1.3.23/README.md)
- Relato: `syncTouch` mata a inércia só no iOS Safari — [three.js forum 78206](https://discourse.threejs.org/t/how-to-achieve-three-js-55-60-fps-on-mobile-with-great-smooth-experience/78206); jank no iPhone com pin, usando `syncTouch` desligado — [fórum GSAP 45355](https://gsap.com/community/forums/topic/45355-iphone-scroll-performance-issues-%E2%80%93-pinned-scrolltrigger-motionpath-heavy-images/)

### Inferences
- Lenis rola a janela de verdade, então `useScroll` do Framer continua funcionando com ele. Contras: interfere em âncoras, `position: sticky` ok, mas scroll "atrasado" incomoda parte dos usuários e conflita com reduced-motion — inicializar só se `matchMedia("(prefers-reduced-motion: no-preference) and (pointer: fine)")`.

### Gaps
- Sem dados de INP/jank comparando Lenis ligado vs desligado.

## Transversal B — Orçamento de performance (LCP, INP, CLS), lazy-load no Vite e teste em Android low-end

### Takeaway
Metas p75: LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1. O hero 3D não pode ser o LCP nem bloquear: título + imagem estática do anel carregam primeiro; o anel interativo, carrosséis e WebGL entram por `import()` dinâmico. Testar em Android real via `chrome://inspect` e DevTools com CPU 4–6×.

### Cited Findings
- Limiares "bom" dos Core Web Vitals: LCP 2,5 s, INP 200 ms, CLS 0,1 no percentil 75 — [web.dev Web Vitals](https://web.dev/articles/vitals) (não reaberto nesta sessão)
- Vite faz code splitting automático em `import()` dinâmico — [Vite features: dynamic import](https://vite.dev/guide/features.html#dynamic-import) (não reaberto)
- Depuração remota em Android — [Chrome DevTools remote debugging](https://developer.chrome.com/docs/devtools/remote-debugging) (não reaberto)
- Recalcular ScrollTrigger custa fps no mobile (relato comunitário) — [Lenis README / troubleshooting](https://cdn.jsdelivr.net/npm/lenis@1.3.18/README.md)
- O dev server do projeto ouve em `0.0.0.0` (abre no celular pelo IP da rede) — AGENTS.md do projeto

### Inferences
- **Orçamento sugerido**: JS inicial ≤ ~150 KB gz (React + Framer + App); cada efeito pesado em chunk próprio ≤ 30 KB gz; imagens do hero ≤ 150 KB no total (AVIF); vídeos só após interação/visibilidade (`preload="none"`); fontes ≤ 2 arquivos.
- **LCP**: o título do hero ou a imagem estática do anel (`fetchpriority="high"`, dimensões fixas) é o LCP; o anel interativo substitui a imagem depois (`crossfade`), sem mudar o layout (CLS 0).
- **INP**: nada de `setState` em `pointermove/scroll` (motion values, como o AGENTS.md já exige); handlers de arraste leves; evitar montar centenas de spans.
- **Vite**: `const Ring = lazy(() => import("./effects/OrbitRing"))` dentro de `<Suspense fallback={<img src="/visuals/ring-static.avif" />}>`; pré-carregar em idle: `requestIdleCallback(() => import("./effects/OrbitRing"))`; montar efeitos abaixo da dobra só quando `useInView(ref, { margin: "400px" })`. `build.rollupOptions.output.manualChunks` para isolar `gsap`/`swiper`/`ogl`. Analisar com `rollup-plugin-visualizer` (não verificado). `MotionConfig reducedMotion="user"` na raiz faz o Framer respeitar a preferência do sistema automaticamente para transforms (não verificado nesta sessão — [motion.dev MotionConfig](https://motion.dev/docs/react-motion-config)).
- **Teste low-end Android**: celular Android barato real (2–4 GB RAM) via USB + `chrome://inspect` (Performance panel, FPS meter, "Rendering → Paint flashing/Layer borders"); DevTools CPU throttling 4×/6×; Lighthouse mobile; PageSpeed Insights/CrUX após o deploy na Vercel; iPhone com Safari Web Inspector e **Low Power Mode ligado** (pega autoplay bloqueado e 60 fps cap); testar com "reduzir movimento" ligado no iOS e Android.

### Gaps
- Limiares de Web Vitals e docs do Vite/React citados de memória (URLs reais, conteúdo não reaberto nesta sessão).
- Não verifiquei se o Lighthouse atual ainda usa throttling 4× de CPU como padrão mobile.
