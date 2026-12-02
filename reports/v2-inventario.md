# v2 — Inventário, curadoria e procedência dos assets (02/12/2026)

Leitura feita em `~/Documents` em modo somente leitura. Nada foi editado nos projetos dos clientes
(exceção registrada no fim: um cache do Vite criado e apagado na Peixaria).
Tudo o que entrou no site está em `public/v2/`, com a origem exata abaixo.

## 1. O que existe, por capítulo

| Capítulo | Material encontrado (caminho · peso) | Situação |
|---|---|---|
| 01 Peixaria | Números em `research_notes/.../projetos_reais_inventario.md`. Painel do sistema **só com login** (rotas `/admin-dashboard`, `/caixa`, `/mesas`…); `dist/` local sem `.env` abre vazio. Telas públicas: `/login`, `/acompanhar`, `/cardapio-digital` (sem dados no `dist/`). Cardápio redesenhado `peixariatemperoecia/cardapio/2026-11-redesign/web/fa.jpg` (2000×1342, ~1,1 MB) e vídeo `apresentacao/Peixaria-Tempero-e-Cia_Cardapio-Novo_1080x1920.mp4` (30 s). | Painel real **não capturável** sem senha → o painel do capítulo 01 continua ilustrativo e rotulado; as provas capturáveis foram para os capítulos 03 e 04. |
| 02 Sites | Villa Cosméticos `video/shots/` 18 PNG (0,15–4,1 MB; longas 2880×5400 e 1290×15600). SK Store `research/shots/` 33 PNG (360/390/768/1024/1440/1920, longas até 7 MB). Brasilmar: landing pública em `https://brasilmar.vercel.app` (capturada). Araújo `.tooling/shots-fixed/` 39 PNG. | Villa, SK e Brasilmar usados. **Araújo: prévia privada — nenhuma captura publicada.** |
| 03 Sistemas e apps | Nenhuma captura pronta em Peixaria, Brasilmar, De'la Cruz, Villa Barbearia. Capturadas por mim (Playwright + Chrome, 390 e 1440 px, 2×): Peixaria `dist/` local (`/login`, `/acompanhar`), Brasilmar no ar (`/shop` → tela de entrar), De'la Cruz no ar `www.delacruzbarbearia.com.br` (`/`), Villa Barbearia `dist/` local (`/`). `/booking` e `/products` da De'la Cruz abrem vazios para visitante (descartadas). | Só telas públicas. Telas internas exigem login (não entrei com senha de cliente). |
| 04 Reels | `reels-lojas-locais/entregas/` 157 MP4, 3,2 GB (araujo-joias, casa-gentil, coisas-di-crianca, donatello, ice-pop, sk-store, top-cell). Brutos `midias-*` 6,7 GB ignorados. | 12 escolhidos (tabela 2). |
| 05 Números | Só os da seção 3 do briefing. | Usados com fonte e data. |
| 06 Magic Food | `magic-food-studio/public/screenshots/` (3 JPG, 55–120 KB), `public/landing/hero/` (burger antes/depois + vídeo 8 s), `public/landing/scenarios/` (7 pares antes/depois), `public/dashboard/comercial-magico-preview.mp4` (11 s), `public/dashboard/agent-preview.mp4` (mascote, 8 s), `public/brand/` (mascotes). **Nenhuma captura da conversa do agente** (app com login). | Agente mostrado pelo número real + mascote, sem conversa inventada. |
| 07 Pessoais | `arte/adesivos/` (folha-kit.png 1,25 MB, teste-estilo.png, `gerar.py`, `processar.py`, 16 prompts). `reels-lojas-locais/reels-estudio/` (Remotion 4 + R3F + ElevenLabs; scripts Seedance/Seedream). `top-cell/codigo-video/Showroom3D.tsx`. | Usados. |
| 09 Stack | `package.json` e código: Remotion, three/@react-three/fiber, @elevenlabs/elevenlabs-js (reels-estudio); Seedance/Seedream (`scripts/mundo/`); Gemini/Nano Banana e gpt-image (funções do Magic Food); Supabase (Peixaria, Brasilmar, De'la Cruz, Villa Barbearia, Magic Food, Villa Cosméticos); Cloudflare Workers/wrangler (Villa Cosméticos, SK, Araújo); Vercel; Playwright; Python (pipeline de adesivos); ffmpeg. | Faixa feita só com isso. |
| Sobre | Um retrato (`public/visuals/francisco-divino.jpg/.avif`). Instagram atrás de login (não raspado). Nos brutos não achei frame em que ele apareça (os personagens dos Reels da SK são o dono da loja). `fotos-instagram/` criada e vazia. | Retrato com 3 tratamentos. |

## 2. Curadoria dos Reels (12 de 157)

Critério: um por campanha, trecho com movimento e produto/resultado, sem abertura de logo.
Todos: 540×960, H.264 CRF 28, sem áudio, 30 fps, `+faststart`, pôster WebP ≤ 60 KB.

| Arquivo em `public/v2/reels/` | Origem (`entregas/…`) | Trecho | Peso | Categoria |
|---|---|---|---|---|
| reel-ice-pop-comercial | ice-pop/IcePop_Comercial_v1_1080x1920.mp4 | 6–13 s | 398 KB | Comida e produto |
| reel-peixaria-cardapio-novo | ~/Documents/peixariatemperoecia/cardapio/2026-11-redesign/apresentacao/Peixaria-Tempero-e-Cia_Cardapio-Novo_1080x1920.mp4 | 2–9 s | 411 KB | Comida e produto |
| reel-top-cell-black | top-cell/v3-black/TopCell_Black_Reels_34s_1080x1920.mp4 | 0,3–6,8 s | 682 KB | Comida e produto |
| reel-coisas-di-crianca-natal | coisas-di-crianca/Coisas-di-Crianca_Natal_Reels_15s_1080x1920.mp4 | 3–10 s | 530 KB | Comida e produto |
| reel-sk-store-mundo-aberto | sk-store/mundo-aberto/SK-Mundo-Aberto_FINAL_15s_musica-trailer_PORTFOLIO.mp4 | 2,5–9,5 s | 358 KB | Game e cinema com IA |
| reel-sk-store-missao-resgate | sk-store/SK-Store_Missao-Resgate_FINAL.mp4 | 3–10 s | 629 KB | Game e cinema com IA |
| reel-araujo-joias-formatura-ia | araujo-joias/formatura-ia/araujo-formatura-final-1080.mp4 | 14–21 s | 511 KB | Game e cinema com IA |
| reel-coisas-di-crianca-natal-encantado | coisas-di-crianca/natal-encantado/…_Reels_38s_1080x1920.mp4 | 6–13 s | 592 KB | 3D e animação |
| reel-top-cell-assistencia | top-cell/TopCell_Assistencia-Acessorios_Reels_35s_1080x1920.mp4 | 0,3–7,3 s | 480 KB | 3D e animação |
| reel-araujo-joias-historia-2-5d | araujo-joias/historia-2-5d/Araujo-Joias_Historia-Veia_previa1_sem-som_540p.mp4 | 4–11 s | 506 KB | 3D e animação |
| reel-sk-store-tutorial-site | sk-store/tutorial-site/SK-Store_Tutorial-do-site_v2_59s_1080x1920.mp4 | 14–21 s | 343 KB | Tutorial e loja |
| reel-top-cell-pecas | top-cell/v2-pecas/TopCell_Assistencia-Pecas_Reels_24s_1080x1920.mp4 | 10–17 s | 564 KB | Tutorial e loja |

Fora da curadoria e por quê:
- **Coisas di Criança Black Week** (filmado na loja com a dona): 6 s a CRF 28 ficou em 870–925 KB em três trechos diferentes. Regra: cortar, não subir bitrate — mesmo no mínimo de 6 s não coube. Trocado pelo Top Cell Peças.
- **Araújo Joias "Lançamento do site" (7 prévias) e "Tutorial do site"**: mostram o site novo, que ainda é prévia privada (regra 5).
- **Casa Gentil** e **Donatello**: existem entregas, mas não estão entre os 11 clientes do briefing; não publiquei sem saber se foram aprovadas (Donatello não tem MP4 final em `entregas/`).
- Prévias, testes e animatics: não são peças finais.

## 3. Imagens (todas WebP ≤ 200 KB)

| Arquivo `public/v2/` | Origem | px | KB |
|---|---|---|---|
| site-villa-desktop | villa-cosmeticos/video/shots/desktop-home-longa.png | 1280×2400 | 150 |
| site-villa-celular | villa-cosmeticos/video/shots/home-longa.png (topo) | 600×4200 | 163 |
| site-villa-produto | villa-cosmeticos/video/shots/produto.png | 600×1300 | 45 |
| site-villa-checkout | villa-cosmeticos/video/shots/checkout-pagamento.png | 600×1300 | 26 |
| site-sk-desktop | sk-store/research/shots/pc-1440-full.png (topo) | 1280×3600 | 159 |
| site-sk-celular | sk-store/research/shots/mob-390-full.png (topo) | 390×3400 | 90 |
| site-sk-categorias | sk-store/research/shots/mob-sec-categorias.png | 390×844 | 17 |
| site-sk-atacado | sk-store/research/shots/pc-sec-atacado.png | 1280×800 | 41 |
| site-brasilmar-desktop | captura de https://brasilmar.vercel.app/ em 02/12/2026, 1440 px | 1280×3600 | 159 |
| site-brasilmar-celular | idem, 390 px | 600×4200 | 128 |
| sis-peixaria-acesso | captura de `peixariatemperoecia/dist` servido em localhost, `/login`, 1440 px | 1280×800 | 13 |
| sis-peixaria-acompanhar | idem, `/acompanhar`, 390 px | 600×1298 | 20 |
| sis-peixaria-cardapio-mesa | peixariatemperoecia/cardapio/2026-11-redesign/web/fa.jpg | 1400×939 | 168 |
| sis-brasilmar-entrar | captura de https://brasilmar.vercel.app/shop (redireciona para entrar), 390 px | 600×1298 | 19 |
| sis-delacruz-inicio | captura de https://www.delacruzbarbearia.com.br/, 390 px | 600×1298 | 24 |
| sis-delacruz-desktop | idem, 1440 px | 1280×800 | 19 |
| sis-villab-inicio | captura de `villa-barbearia/dist` servido em localhost, `/`, 390 px | 600×1409 | 35 |
| sis-villab-desktop | idem, 1440 px | 1280×880 | 34 |
| mf-inicio-celular / mf-criar-foto-celular / mf-inicio-computador | magic-food-studio/public/screenshots/*.jpg | 600 / 1280 | 46 / 19 / 33 |
| mf-burger-antes / -depois | magic-food-studio/public/landing/hero/burger-before.webp / burger-after.webp | 600×600 | 44 / 25 |
| mf-cenario-{1,3,5}-antes / -depois | magic-food-studio/public/landing/scenarios/cenario-N-*.webp | 600 | 18–39 |
| mf-mascote-conversa | magic-food-studio/public/brand/mascote-conversa.webp | 360 | 9 |
| mf-comercial-pizza.mp4/.webp | magic-food-studio/public/dashboard/comercial-magico-preview.mp4 (0–8 s, 720 px, sem áudio) | 720×404 | 458 / 19 |
| mf-foto-vira-video.mp4/.webp | magic-food-studio/public/landing/hero/burger-video.mp4 (recorte quadrado, 600 px) | 600×600 | 281 / 26 |
| mf-mascote-agente.mp4/.webp | magic-food-studio/public/dashboard/agent-preview.mp4 (480 px) | 480 | 82 / 5 |
| pessoal-folha-adesivos | arte/adesivos/folha-kit.png | 1400×1525 | 137 |
| pessoal-teste-estilo | arte/adesivos/teste-estilo.png | 800×413 | 19 |
| sobre-retrato-adesivo | public/visuals/francisco-divino.jpg → recorte com `~/.local/bin/recortar_fundo` (Vision) + borda branca | 560×725 | 29 |
| sobre-retrato-duotone | public/visuals/francisco-divino.jpg → recorte do rosto, duotone tinta/urucum | 600×600 | 30 |

Reaproveitados da v1 (já versionados): `public/visuals/adesivos-3d/*.webp` (kit gerado por `arte/adesivos`),
`public/visuals/adesivos/peixaria-*.webp`, `public/visuals/casos/icepop-*.webp`, `public/visuals/brands/*.png`,
`public/visuals/francisco-divino.{avif,jpg}`, `public/visuals/textura-grao.png`.

Peso total de `public/v2/`: 9,6 MB (vídeos 6,3 MB, nenhum baixa antes de entrar na tela).

## 4. Pendências de autorização / material

- `TODO(autorizacao-araujo)`: nenhuma captura do site novo da Araújo foi publicada. O capítulo de sites mostra só um cartão "em prévia privada".
- `fotos-instagram/` está vazia esperando as fotos do perfil. O bloco "Sobre" lê uma lista e cresce até 5 fotos sem mudar o layout.
- Painel interno da Peixaria, Brasilmar, De'la Cruz e Villa Barbearia: para capturar telas internas, é preciso uma conta de demonstração (eu não entro com senha de cliente).

## 5. Registro de escrita fora do portfolio

Para tentar capturar o cardápio da Peixaria, rodei o Vite numa cópia do projeto no scratchpad com
`node_modules` ligado por link simbólico; o Vite criou `peixariatemperoecia/node_modules/.vite/deps`
(cache de pré-bundle). Apaguei a pasta logo depois; `node_modules/.vite/vitest` (de 16/11) ficou como estava.
A captura não foi usada (a API respondeu 400).
