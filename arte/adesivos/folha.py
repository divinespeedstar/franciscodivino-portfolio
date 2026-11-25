"""Monta folha-kit.png: todos os adesivos de public/visuals/adesivos-3d sobre o papel quadriculado."""
import pathlib

from PIL import Image, ImageDraw, ImageFilter

W = pathlib.Path(__file__).resolve().parent
ORIGEM = W.parent.parent / "public/visuals/adesivos-3d"
S, PAD, COLS = 300, 28, 4

pecas = sorted(ORIGEM.glob("*.webp"))
linhas = (len(pecas) + COLS - 1) // COLS
largura, altura = COLS * S + (COLS + 1) * PAD, linhas * (S + 30) + (linhas + 1) * PAD
fundo = Image.new("RGB", (largura, altura), (245, 242, 234))
d = ImageDraw.Draw(fundo)
for x in range(0, largura, 44):
    d.line([(x, 0), (x, altura)], fill=(228, 223, 211))
for y in range(0, altura, 44):
    d.line([(0, y), (largura, y)], fill=(228, 223, 211))

for i, p in enumerate(pecas):
    im = Image.open(p).convert("RGBA").resize((S, S), Image.LANCZOS)
    sombra = Image.new("RGBA", im.size, (17, 17, 17, 0))
    sombra.putalpha(im.split()[3].point(lambda v: int(v * 0.18)))
    sombra = sombra.filter(ImageFilter.GaussianBlur(8))
    x = PAD + (i % COLS) * (S + PAD)
    y = PAD + (i // COLS) * (S + 30 + PAD)
    fundo.paste(sombra, (x, y + 10), sombra)
    fundo.paste(im, (x, y), im)
    d.text((x + S / 2, y + S + 8), p.stem, fill=(17, 17, 17), anchor="mt")

fundo.save(W / "folha-kit.png")
print(f"{len(pecas)} adesivos -> folha-kit.png")
