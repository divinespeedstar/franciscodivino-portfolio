# Pipeline de assets da v2

Procedência de cada arquivo em `reports/v2-inventario.md`. Nada aqui escreve nos projetos dos clientes.

1. **Capturas** (sistemas e sites sem captura pronta): sirva o `dist/` com
   `node scripts/v2/serve.mjs <pasta-dist> <porta>` ou use a URL pública, e rode
   `node scripts/v2/shoot.cjs scripts/v2/capturas '<json com name,url,w,h,full,wait>'`
   (Playwright do `~/Documents/brasilmar/node_modules`, Chrome instalado, 2×).
2. **Imagens**: `python3 scripts/v2/preparar_imagens.py scripts/v2/capturas` → WebP ≤ 200 KB em `public/v2/`.
3. **Reels**: `zsh scripts/v2/reels.sh` lê `reels-curadoria.txt` (saída|origem|início) e grava
   540×960, H.264 CRF 28, sem áudio, 7 s (cai para 6,5 e 6 s se passar de 700 KB) + pôster WebP.
   Se nem 6 s couber, o Reels sai da curadoria (não se sobe o bitrate).
4. **Retrato** (`sobre-retrato-*.webp`): recorte com `~/.local/bin/recortar_fundo public/visuals/francisco-divino.jpg <saida.png>`
   + borda branca de 14 px (PIL, MaxFilter 29) → 560 px; duotone = recorte do rosto (150,190)–(870,910) do JPG,
   `ImageOps.colorize(black="#111111", white="#FF5224")` → 600 px.
5. **Vídeos do Magic Food** (`mf-*.mp4`): ffmpeg, sem áudio, CRF 28 —
   `comercial-magico-preview.mp4` (0–8 s, 720 px), `landing/hero/burger-video.mp4` (crop 720×720 → 600 px, 24 fps),
   `dashboard/agent-preview.mp4` (480 px).
