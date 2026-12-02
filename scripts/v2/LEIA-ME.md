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
