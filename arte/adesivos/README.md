# Kit de adesivos 3D do anel

Estilo único para todos os adesivos (bonequinho colecionável 3D, paleta Feira Remix), gerado com o `image_gen` do Codex pela cota do plano ChatGPT.

- `estilo.txt`: bloco de estilo comum (luz, câmera, paleta, proibições e fundo magenta para recorte). Mudou aqui, muda o kit inteiro.
- `prompts/<slug>.txt`: só o objeto de cada adesivo.
- `python3 gerar.py [slug,slug|todos] [paralelo]`: gera `out/<slug>.png` (pula o que já existe; apague para refazer).
- `python3 processar.py [slug,slug|todos]`: recorta o magenta, põe a borda branca e salva `public/visuals/adesivos-3d/<slug>.webp` (360 px), com prévia em `work/`.

Regras que evitam defeito no recorte: nada translúcido (vapor, vidro, líquido) e nada magenta/rosa no objeto.
