# Chinese AI product websites as design references (state on 2026-11-24)

Method note: every site below was fetched live on 2026-11-24. Raw HTML came from curl with a desktop UA. JS-rendered pages were opened in a real browser pane, where I ran DOM checks (canvas/video counts, `window` globals such as THREE/gsap/UnicornStudio, video `src`) and took screenshots. "Observed" means I saw it in the DOM or a screenshot. "Inferred" is marked. Scroll-triggered behavior was NOT recorded (no screen recording), so motion is described from DOM and asset evidence plus the first viewport. Version numbers on the pages (Kimi K3.1 Pro, DeepSeek V4.1, MiniMax H3, Kling 4.0, GLM-5.4, Step 5) are what the sites showed on that date.

## 1. Hero concept and key motion effect, site by site

### Takeaway
Chinese AI homepages have split into three hero archetypes. (a) **"The product IS the homepage"**: a centered prompt box plus capability chips (Kimi, Qwen, Manus, DeepSeek's minimal variant, Hailuo, Doubao). (b) **Full-bleed AI-generated video as the hero**, captioned with the prompt that made it (Kling, Jimeng, MiniMax). (c) **Corporate/B2B hero with big numbers** (Volcengine/Doubao, SenseTime, Zhipu). Signature motion is usually AI output itself, a looping generated video. Only a few brand sites (Moonshot, DeepSeek) use generative WebGL/canvas art.

### Cited findings (site by site)

**Moonshot AI (company site of Kimi): https://www.moonshot.cn/**
- Dark, black hero. The wordmark "Moonshot AI" repeats as a blurred, distorted, glowing text band. A tagline sits under it: 寻求将能源转化为智能的最优解 ("seeking the optimal way to turn energy into intelligence"). Under that is a chat-style input box ("问点什么…"). Then come CTAs 体验 Kimi / 体验 API, a research timeline (K3.1 Pro 2026-10-24, K3 2026-07-16, PerceptionBench) and a K3.1 Pro spec block: "3 万亿级参数，100 万 token 上下文" (trillion-scale parameters, 1M-token context) — [moonshot.cn](https://www.moonshot.cn/) (screenshot + HTML).
- Key effect: a **Unicorn Studio WebGL scene**. `window.UnicornStudio` is present, and there are four `<canvas>` elements. The inlined scene JSON holds GLSL ES 3.0 shaders and effect layers typed `godrays`, `fbm` (fractal noise), `voronoi`, `liquify`, `ripple`, `chromab` (chromatic aberration), `beam`, `diffuse`, `replicate` and `gradient`, plus a `text` layer. It also has `mouseMomentum` and `mouseSpring` parameters, which point to a cursor-reactive distortion — [moonshot.cn HTML](https://www.moonshot.cn/).
- A "Doodle" section (一念之间，万象 Kimi) shows date-themed brand moments, Google-Doodle style: Linux 35th anniversary, K3 launch, Turing's birthday. They play as background `<video>` elements (class `_bgVideo`, muted, playsinline) — [moonshot.cn](https://www.moonshot.cn/).

**Kimi (product): https://www.kimi.com/**
- No marketing landing page at all. The homepage is the app: KIMI logo, the prompt "尽管问，或做个 Agent 任务…" ("ask anything, or run an Agent task"), and chips for PPT, 3D Make, 深度研究 (deep research), 文档, 构建应用 (build app), 表格 (sheets) and 设计. No canvas, no video. The `<title>` carries the launch message: "K3.1 Pro 上线，编程与智能体任务全面升级" — [kimi.com](https://www.kimi.com/) (browser DOM + screenshot).
- A separate showcase gallery exists at [kimi.com/zh-cn/showcases/](https://www.kimi.com/zh-cn/showcases/). It showed up in search results; I did not open it.

**DeepSeek: https://www.deepseek.com/**
- An extremely minimal hero: tagline 探索未至之境 / "Into the Unknown", a pale grey-white gradient, and three CTA cards (Chat with DeepSeek, API Platform, Harness Desktop). Above them is a text release-note banner (V4.1-Flash-1017). The footer is mostly a list of research papers (V4.1, V4, V3.2, R1…) — [deepseek.com](https://www.deepseek.com/).
- Motion: two full-viewport canvases, one with class `ds-flow-field-canvas` (a **flow-field particle canvas**, very subtle and low-contrast). The site runs on Next.js. The string "lenis" appears in the HTML, so smooth scroll is possible, but it was not confirmed active — [deepseek.com DOM](https://www.deepseek.com/).

**Volcengine / Doubao LLM product page: https://www.volcengine.com/product/doubao**
- Light B2B hero. A purple-blue gradient headline 豆包大模型 sits over three value props: 更强模型 / 更低价格 / 更易落地 (stronger model, lower price, easier to deploy). Two **giant numbers** lead: **180万亿 日均tokens使用量** (180 trillion tokens per day) and **0.15元起 百万输入tokens** (from ¥0.15 per million input tokens). CTAs are 开启AI新体验 / 控制台 / 官方文档. On the right, a dark card for "Seed-Evolving" shows a glowing particle-swirl image — [volcengine.com/product/doubao](https://www.volcengine.com/product/doubao).
- Motion: 2 Lottie elements and Rive references. No canvas or video was detected in the first load. Most motion is in carousels and tabs — [same](https://www.volcengine.com/product/doubao).

**Doubao (consumer): https://www.doubao.com/** redirects to `/chat` (app-first). Its og:description promotes "Seedance 2.0 视频生成模型现已全面接入豆包". The HTML references Lottie (6), Rive (32) and canvas (290 string hits, which reflects a heavy app bundle) — [doubao.com](https://www.doubao.com/chat/).

**Qwen: https://qwen.ai/ (redirects to /home; auto-localized to PT-BR for me)**
- Hero: "Pergunte ao Qwen, Saiba Mais" with a big input and chips: Pesquisar, Desenvolvimento Web, Artefatos, Pesquisa Aprofundada, Geração de Imagens, Geração de Vídeo. Below are product cards (Qwen app / API / Download) and feature cards that each have an "Experimente agora" button. The copy makes outcome claims: "tarefas que costumavam levar horas agora podem ser concluídas em apenas alguns minutos" (tasks that used to take hours now take minutes) — [qwen.ai](https://qwen.ai/).
- The Chinese consumer portal tongyi.aliyun.com redirected to qianwen.aliyun.com. On this date it was a **Double 11 (双11) promo landing page**, with mp4 videos, Rive and APNG assets and price hooks ("Token Plan 低至5折", "千问办公 29.9 元") — [tongyi.aliyun.com](https://tongyi.aliyun.com/). Separately, [qianwen.com](https://www.qianwen.com/) is the Alibaba assistant portal.

**MiniMax: https://www.minimaxi.com/ (redirects to minimax.cn; global site at https://www.minimax.io/)**
- Hero: a **full-bleed carousel of AI-generated video**, here purple surreal cloud imagery. Oversized display type ("MiniMax H3 image") and an inset video player sit on top. Each slide carries a product claim ("重新定义 Agent 的性能与成本", "今天有什么任务？一起搞定！") with CTAs API 接入 / 立即体验 / 了解更多 — [minimaxi.com](https://www.minimaxi.com/) (screenshot).
- Technique observed: each slide has **paired `-preview.mp4` and `-hq.mp4` files**, for example `minimax-home-hero-h3-image-20261109-preview.mp4` and `…-hq.mp4`, all `loop`. That is progressive loading: a light preview first, then the high-quality file. Swiper runs the carousel — [minimaxi.com DOM](https://www.minimaxi.com/).

**Hailuo (MiniMax video app): https://hailuoai.com/**
- App-as-homepage. The hero headline "H3 正式上线 让灵感跃然成片" ("H3 is live — let inspiration leap into film") is split **character by character** into separate DOM nodes, which typically means a per-letter reveal (inferred). Below it are a prompt box with "全能参考" (omni-reference) upload and a masonry **community feed of generated videos** with like counts (e.g. 1.1万). The feed has category tabs, including **广告电商 (ads/e-commerce)**, 风格转绘 (style transfer) and 变身写真 (portrait transform). The HTML has 146 `.mp4` and 198 `.webp` references — [hailuoai.com](https://hailuoai.com/).

**Kling AI: https://kling.ai/ (klingai.com redirects there)**
- Hero: a **full-bleed generated video** (a grand piano on a ship deck in a misty storm). It is captioned with its own prompt, "A pianist plays on a ship amid towering waves.", under the line "You call the shots" and a "Create Now" CTA. **34 `<video>` elements** load on the homepage (e.g. `kling-homepage-aio/hero-v4-banner-1-en.mp4`). No canvas or WebGL was found — [kling.ai](https://kling.ai/) (DOM + screenshot).
- Sections: Kling 4.0 (audio-visual), Kling Image 4.0 (headline claims "Native 8K", "Exceptional Text Rendering", "Coherent Image Sets"), **Canvas** (an agent plus a node editor: "Brainstorm with your Agent, write scripts… storyboards… like a director"), **MCP / CLI** ("Let Your Agent Power Kling… Efficient Batch Generation"), case studies, industry solutions and creator testimonials — [kling.ai](https://kling.ai/).

**Jimeng (即梦, ByteDance/Jianying): https://jimeng.jianying.com/**
- Hero: a full-bleed underwater **jellyfish video** with the logotype 即刻造梦 and the CTA 前往即梦. A caption names the prompt and its origin: "水母在海底遨游 | 即梦成片 | 此视频内容由 即梦AI 生成" ("jellyfish swimming in the deep sea | made with Jimeng | this video was generated by Jimeng AI"). There are 9 looping `<video>` elements, from `growth/jimeng/landing_page/static/media/1.video.mp4` up. The page uses Swiper and 3 canvases — [jimeng.jianying.com](https://jimeng.jianying.com/) (DOM + screenshot).
- Structure: numbered features 01/02/03 (首帧到尾帧 first-to-last-frame control, 中文创作 Chinese prompts, 文/图生图片). Then a **gallery of prompt → output pairs**, each tagged "即梦成片": "3D游戏人物风格，戴夸张耳饰的民族风少女", "电影质感，盔甲勇士在火光下奔赴战场", and so on. Next come an 智能画布 (smart canvas) section and **pricing on the landing page itself**: plans with first-quarter discounts (e.g. ¥113/quarter "首季6.1折") and a per-second unit price ("低至￥0.16/秒") — [jimeng.jianying.com](https://jimeng.jianying.com/).

**Zhipu / Z.ai: https://www.zhipuai.cn/ (zh) and https://z.ai/ (chat)**
- Hero: a **chat-greeting simulation**, "你好 我是 ZCode" ("Hi, I'm ZCode"). Chips list capabilities (头脑风暴 brainstorming, 逻辑推理 reasoning, 信息问答 Q&A, 内容创作 content, 创意开发 creative dev). The tagline is "简单、迅捷、氛围十足！" ("simple, fast, full of vibe!"). Then come the GLM model stack (GLM-5.4: "智能水平达到2-3T级模型"), AutoGLM agent, MaaS API cards, "精选智能体应用" (featured agent apps such as translation and GLM PPT/poster), 原生产品 (native products) as a carousel, 商业生态 (business ecosystem: "帮助行业合作伙伴与各城市做出成功的大模型应用"), and news. The header CTA is **合作咨询** (partnership inquiry) — [zhipuai.cn](https://www.zhipuai.cn/zh).
- Assets: 18 `.mp4` and 143 `.webp` references; Next.js — [same](https://www.zhipuai.cn/zh). [bigmodel.cn](https://bigmodel.cn/) is the developer platform, a JS SPA I did not render.

**Manus: https://manus.im/ (auto-localized to PT-BR: "Manus: Mão Na Massa com IA")**
- Hero: a small **video thumbnail** "Introducing Manus 2.0" with a play button, set above the question "O que posso fazer por você?" ("What can I do for you?"). Below are a task input ("Atribua uma tarefa ou pergunte qualquer coisa") and chips: Criar slides, Criar site, Criar jogos, Vídeo (Novo), Design (Novo). The brand line is "Less structure, more intelligence." A Black Friday countdown banner (up to 33% off) runs across the top — [manus.im](https://manus.im/) (DOM + screenshot).
- Rive animations are referenced and the site runs on Next.js. The footer carries comparison pages (VS ChatGPT / VS Lovable / VS Replit), a "Playbook" use-case gallery, "Wide Research" and Fellows — [manus.im](https://manus.im/).

**StepFun (阶跃星辰): https://www.stepfun.com/**
- An editorial hero: the **serif** headline "Scale up for everyone", with "everyone" in blue, and the subline 智能阶跃，十倍每个人的可能. Next to it is a **collage of archival/scientific imagery cards** (botanical plates, butterflies, specimen sheets) wrapped in a **design-tool selection box with corner handles**, like an object selected in Figma — [stepfun.com](https://www.stepfun.com/) (screenshot).
- The demo is a **code snippet**: a `curl https://api.stepfun.com/v1/chat/completions …` block with a copy button under "构建下一个AI应用 / Step API 稳定 · 高性能 · 易集成". Open-weights links point to Hugging Face and GitHub. No canvas or video was detected — [stepfun.com](https://www.stepfun.com/).

**SenseTime: https://www.sensetime.com/en/**
- A classic corporate hero: "SenseNova Foundation Model Series — Multimodal Integration, Superior Performance — Pioneering the Era of Unified Model Understanding and Generation" with a "Try It Now" button. Next is a numbered product matrix (01 foundation models & apps, 02 SenseCore AI infra, 03 SenseFoundry Vision AI, 04 more), listing products such as "SenseAvatar Omnichannel Digital Human Marketing Solution" — [sensetime.com](https://www.sensetime.com/en/).

**Baidu Wenxin: https://yiyan.baidu.com/** redirects to wenxin.baidu.com ("百度文心助手 - 办公学习一站解决"). The HTML references Lottie and webm — [yiyan.baidu.com](https://yiyan.baidu.com/).
**Tencent Yuanbao / Hunyuan: https://yuanbao.tencent.com/, https://hunyuan.tencent.com/** are JS SPAs (Next.js and Vite respectively; Hunyuan references a `.webm`). I did not render them visually.

### Inferences
- Consumer AI brands (Kimi, Qwen, Manus, Hailuo, Doubao) have mostly **dropped the marketing landing page**. Their message is "try it now, here is the box", with zero friction. Company or brand sites (moonshot.cn, minimax, zhipuai, stepfun) carry the storytelling.
- The richest visual sites are **video/image generators** (Kling, Jimeng, MiniMax, Hailuo). Their output is their marketing.

### Gaps
- Scroll-linked animations (pinning, parallax, scrubbed video) were not recorded, so I can't confirm GSAP/ScrollTrigger use. No `window.gsap` global was found on any page I rendered, but a bundled GSAP would not expose one.
- Tencent Yuanbao/Hunyuan, Baidu Wenxin, bigmodel.cn and Doubao's landing visuals were not screenshotted.
- Genspark (www.genspark.ai) returned a Cloudflare 403 "Just a moment…" page and could not be inspected.

## 2. How they make abstract AI tangible

### Takeaway
The dominant devices, in order of frequency, are: (1) a **live prompt box with task chips** that are the real product; (2) **generated media with the prompt shown as a caption**, as proof by example; (3) **agent/workflow visualization** (node canvas, task-type chips, a "what can I do for you?" framing); (4) **code snippets** for developers. Before/after comparisons are rare on homepages.

### Cited findings
- Prompt box as demo: Kimi ("尽管问，或做个 Agent 任务…" plus PPT/3D Make/深度研究/构建应用 chips) — [kimi.com](https://www.kimi.com/); Qwen (chips for search, web dev, artifacts, deep research, image, video) — [qwen.ai](https://qwen.ai/); Manus ("What can I do for you?" plus create slides/site/games/video/design) — [manus.im](https://manus.im/); Moonshot (an input box inside the brand hero) — [moonshot.cn](https://www.moonshot.cn/).
- Simulated chat greeting: Zhipu's "你好 我是 ZCode" plus capability chips — [zhipuai.cn](https://www.zhipuai.cn/zh).
- Prompt-captioned output: Kling hero ("A pianist plays on a ship amid towering waves.") — [kling.ai](https://kling.ai/); Jimeng hero ("水母在海底遨游 … 此视频内容由 即梦AI 生成") plus a gallery of prompt/output pairs — [jimeng.jianying.com](https://jimeng.jianying.com/). Kling's page also embeds long, structured prompts in its examples (one prompt contains a menu with prices, e.g. "Milk …… $1.80 Rounded card at bottom center"). That shows the *recipe* and not just the result — [kling.ai](https://kling.ai/).
- Community feed as social proof: Hailuo's masonry feed of user generations with like counts and use-case tabs (广告电商, 风格转绘…) — [hailuoai.com](https://hailuoai.com/).
- Agent workflow: Kling "Canvas — Create With Agent / Flexible Node Editing" (agent writes scripts → storyboards → posters/e-commerce assets "all generated in parallel") and "MCP / CLI … Efficient Batch Generation" — [kling.ai](https://kling.ai/). Volcengine: "一行命令，让 Agent 驱动方舟" (one command lets an Agent drive the Ark platform) — [volcengine.com/product/doubao](https://www.volcengine.com/product/doubao). Zhipu AutoGLM: "具备自主规划、推理与执行能力的智能体模型" (an agent model that plans, reasons and executes on its own) — [zhipuai.cn](https://www.zhipuai.cn/zh).
- Capability cards with concrete tasks: Volcengine scenario cards such as "基于图片构建3D城市并迭代" (build and iterate a 3D city from an image), "30秒超长叙事" (30-second long-form narrative video), "通过多图融合创作一幅图像" (compose one image from several), "听得清，还看得懂" (hears clearly, understands what it sees), each with 立即体验 — [volcengine.com/product/doubao](https://www.volcengine.com/product/doubao).
- Code as demo: StepFun's copyable curl call — [stepfun.com](https://www.stepfun.com/).
- Brand-moment videos: Moonshot's "Doodles" (Turing's birthday, Linux 35) humanize the model — [moonshot.cn](https://www.moonshot.cn/).

### Inferences
- "Prompt caption plus output" is the cheapest, strongest proof device. A solo specialist can copy it directly: show the client's product photo, the prompt or brief, and the generated ad or Reel.
- Chip rows read as "a menu of jobs the AI does". For a services portfolio they map well to services: "Criar Reels de anúncio", "Automatizar WhatsApp", "Landing page em 48h" (inferred adaptation).

### Gaps
- I did not find a homepage with a true before/after slider. Kling's e-commerce solution copy implies product image → on-model video, but no slider was observed.
- Streaming/typewriter text in heroes was not verified. Zhipu's "你好 我是 ZCode" is likely typed in (inferred from the chat framing, not observed).

## 3. How they show use cases, customer cases and quantified results

### Takeaway
B2B and platform sites lead with **scale metrics** (tokens per day, users, countries, price per million tokens) and **logo/partner case cards with one hard number**. Creative tools lead with **cultural proof**: awards (Cannes Lions), view counts, Hollywood or brand names. Industry-solution tabs (行业/场景) are standard.

### Cited findings
- Volcengine Doubao: hero metrics "180万亿 日均tokens使用量" and "0.15元起/百万输入tokens". The scenario tabs are 社交娱乐 / 硬件助手 / 学习教育 / 客服与销售 / AI搜索 / **营销提效** (marketing efficiency). Each tab lists "相关模型及产品" and a **立即咨询** (consult now) CTA. The "落地实践" (deployments) section has logo tabs (豆包爱学, 飞书, 即梦, 抖音, TRAE…). The case cards include "豆包助力联道DMP，打破传统广告投放壁垒，**提升投放效率 60%**" (Doubao helped Liandao DMP break traditional ad-delivery barriers, raising efficiency 60%), "浙江大学携火山引擎 **7天**构建'浙大先生'大模型应用体系" (Zhejiang University built its 'Mr. Zheda' LLM app system with Volcengine in 7 days), and China Merchants Bank and Huatai Securities partnerships — [volcengine.com/product/doubao](https://www.volcengine.com/product/doubao).
- MiniMax: a stats strip reading "230+ 服务国家及地区 / 300M+ 全球个人用户 / 2M+ 企业客户及开发者 / 100+ 企业服务覆盖国家及地区" (countries served, global users, enterprise customers and developers, countries with enterprise service). Research cards also quote ecosystem numbers: "1472 个模型，1.48 亿次下载" (1,472 models, 148 million downloads) and "4K 图像生成进入 10 秒时代" (4K image generation in 10 seconds) — [minimaxi.com](https://www.minimaxi.com/); the English meta reads "over 300 million users" — [minimax.io](https://www.minimax.io/).
- Kling case studies, each with one number or award: The RealReal ad (Silver + Bronze, Cannes Lions 2026), Purga Films (Bronze, Cannes Lions 2026), the Longchamp brand film, "Paper Phone" ("over 100 million views"), Amazon Prime "House of David" ("over 44 million views"), ODYSSEUS feature ("All 135 minutes… generated entirely with Kling AI"), Warner Music virtual idol MV (11.2M views), TNT "I Like U Like" (1.32 billion likes), Xania Monet (first AI song in the Billboard Top 30). Industry solutions are **E-Commerce Fashion Showcase, Beverage Advertising, 3C Advertising**, smart cockpit, mobile, TV and smartwatch. Creator testimonials come with name, bio and quote — [kling.ai](https://kling.ai/).
- SenseTime: third-party-validated metrics, e.g. "led China's Vision AI market share for 10 consecutive years" (IDC) and "ModelStudio … 11.3% market share" (IDC) — [sensetime.com](https://www.sensetime.com/en/).
- Zhipu: "商业生态 — 帮助行业合作伙伴与各城市做出成功的大模型应用" plus news of partnerships (Intel AI PC) and an HK listing (02513.HK) — [zhipuai.cn](https://www.zhipuai.cn/zh).
- Qwen: an outcome claim with no number ("tarefas que costumavam levar horas… minutos") — [qwen.ai](https://qwen.ai/).
- Jimeng shows price transparency instead of cases: per-second cost and plan tiers on the landing page — [jimeng.jianying.com](https://jimeng.jianying.com/).

### Inferences
- The Chinese B2B pattern is **one headline metric per case card** (效率 +60%, 7 天上线), filed under an industry tab with a "consult now" button. That is directly transferable to a Brazilian freelancer: "Loja X: +38% de mensagens no WhatsApp em 30 dias" (with real numbers only).
- Creative tools borrow **authority** (Cannes, Amazon, Warner, Billboard) instead of ROI. A solo specialist can borrow it through client logos, Meta Ads results or platform badges.

### Gaps
- Dedicated solution pages (e.g. Volcengine 行业解决方案 or 客户案例 hubs) were not opened, so case-page templates were not analyzed.

## 4. Visible technical approaches

### Takeaway
**Video (mp4 loops) is by far the main "wow" technology.** WebGL appears mainly through no-code shader tools (Unicorn Studio on Moonshot) or custom canvases (DeepSeek's flow field). Lottie and Rive handle UI micro-animations. Swiper runs carousels. Next.js and Vite are the common stacks. No Three.js global was found on any rendered page.

### Cited findings
- Unicorn Studio (WebGL, GLSL ES 3.0 shaders; godrays/fbm/voronoi/liquify/chromab/ripple; mouse-reactive) on [moonshot.cn](https://www.moonshot.cn/).
- A flow-field canvas (`ds-flow-field-canvas`) on [deepseek.com](https://www.deepseek.com/); Next.js.
- Progressive video (`-preview.mp4` → `-hq.mp4`, looping) plus Swiper on [minimaxi.com](https://www.minimaxi.com/).
- Heavy video: 34 `<video>` elements on [kling.ai](https://kling.ai/); 9 looping videos plus Swiper on [jimeng.jianying.com](https://jimeng.jianying.com/); 146 mp4 references on [hailuoai.com](https://hailuoai.com/).
- Lottie plus Rive on [volcengine.com/product/doubao](https://www.volcengine.com/product/doubao) and [doubao.com](https://www.doubao.com/chat/); Rive on [manus.im](https://manus.im/) and [qwen.ai](https://qwen.ai/); Lottie plus webm on [yiyan.baidu.com](https://yiyan.baidu.com/); Rive plus APNG plus mp4 on [tongyi.aliyun.com](https://tongyi.aliyun.com/).
- A per-character split headline (typical of a staggered text reveal) on [hailuoai.com](https://hailuoai.com/).
- Auto-localization to the visitor's language (PT-BR) on [manus.im](https://manus.im/) and [qwen.ai](https://qwen.ai/).

### Inferences
- The string "three" appeared in the Kling app, Hailuo and Qwen bundles (1–2 hits). That is weak evidence, possibly a word in copy, and not confirmed Three.js use.
- For a Vite + React + Framer Motion portfolio, the reproducible stack is: looping muted `<video>` with a poster image and a light preview file; a CSS/canvas or Unicorn Studio shader background; Framer Motion for staggered text and chips. Three.js is not needed to match these sites (inference).

### Gaps
- GSAP/ScrollTrigger and Lenis could not be confirmed. Bundled libraries don't expose globals.

## 5. Design-community commentary (uisdc, zcool, zhihu)

### Takeaway
I found **no substantive design critique** of these official sites on uisdc, zcool, zhihu or woshipm. Chinese commentary focuses on product capability, not web design.

### Cited findings
- The search "AI大模型 官网设计 分析 Kimi DeepSeek 豆包" returned capability comparisons, not web-design analyses. Example: woshipm's 《深度剖析字节豆包：加更版》 (2025-06-12) compares Doubao, DeepSeek, Yuanbao and Kimi features only — [woshipm.com](https://www.woshipm.com/operate/6229416.html).
- Searches aimed at zcool and uisdc surfaced zcool's AI video contests and design Agent, not AI-website critiques — [digitaling.com](https://www.digitaling.com/articles/1538151.html). A general AI-UX framework (Ant Design X "RICH": Role, Intention, Conversation, Hybrid UI) is the closest Chinese design-community reference for AI interfaces — [x.ant.design](https://x.ant.design/index-cn).

### Gaps
- No uisdc, zcool or zhihu article evaluating 官网 hero or motion design was found. A report writer should not claim community praise or critique for specific sites.

## 6. Synthesis: which patterns best convey "AI power" for a solo AI + marketing + apps specialist (Brazil)

### Takeaway
The most persuasive and transferable patterns are **proof-by-output** and **one-number cases**, not abstract tech visuals. Combine (1) a hero with a looping video of real client work, (2) "prompt/brief → output" captions, (3) task chips that work as a service menu, (4) case cards with one metric each, grouped by segment, and (5) a single brand-moment effect (shader or flow field) used sparingly.

### Cited findings (pattern → source)
- Full-bleed generated video with a prompt caption → [kling.ai](https://kling.ai/), [jimeng.jianying.com](https://jimeng.jianying.com/).
- Prompt box plus chips as the hero → [kimi.com](https://www.kimi.com/), [manus.im](https://manus.im/), [qwen.ai](https://qwen.ai/).
- Big-number hero (scale plus price) → [volcengine.com/product/doubao](https://www.volcengine.com/product/doubao).
- Industry tabs, each with one metric per case card and a "consult" CTA → [volcengine.com/product/doubao](https://www.volcengine.com/product/doubao), [kling.ai](https://kling.ai/) (E-commerce/Beverage/3C advertising).
- A dark hero with a cursor-reactive shader wordmark → [moonshot.cn](https://www.moonshot.cn/); a quiet particle flow field → [deepseek.com](https://www.deepseek.com/).
- An editorial serif plus a "selected object" collage (a design-tool metaphor) → [stepfun.com](https://www.stepfun.com/).
- Agent/workflow visualization (node canvas, batch generation) → [kling.ai](https://kling.ai/).
- Price transparency on the landing page → [jimeng.jianying.com](https://jimeng.jianying.com/).
- A community/gallery feed with use-case tabs (广告电商…) → [hailuoai.com](https://hailuoai.com/).

### Inferences (adaptation ideas, not sourced facts)
- **Hero**: a muted looping Reel or ad the specialist actually made for a local store, captioned like Jimeng/Kling: "Briefing: 'vitrine de Natal da loja X' → gerado com IA em 2h". Load a light preview first, then HQ, as MiniMax does. Keep the existing Framer Motion and reduced-motion rules (the repo already uses motion values).
- **Chip row as service menu**: like Manus or Kimi, e.g. "Reels para Meta Ads · Atendimento IA no WhatsApp · App/landing em dias · Automação de CRM". Each chip scrolls to or expands a mini case.
- **"Fake-live" demo**: a simulated chat or agent run (typed brief → steps ticking: "analisando fotos da loja", "gerando roteiro", "renderizando 9:16" → final video). This borrows Zhipu's chat greeting and Kling's agent canvas. It is cheap to build with Framer Motion and makes the abstract tangible without paid API calls.
- **Case cards, one number each**, grouped by segment (Varejo / Restaurantes / Clínicas), plus a "Falar no WhatsApp" CTA. This mirrors Volcengine's 立即咨询. Use only real, verifiable numbers.
- **One signature effect**, not five: a subtle shader or flow-field behind the name, like Moonshot or DeepSeek. Video plus typography carry the rest. Chinese sites show that heavy WebGL is optional; video is what sells.
- **Transparency**: Jimeng puts pricing on the landing page. A "a partir de R$…" pacote block could lower friction for small Brazilian businesses (inferred).

### Gaps
- Conversion impact of these patterns is not measured in any source. The recommendations above are design inferences.
