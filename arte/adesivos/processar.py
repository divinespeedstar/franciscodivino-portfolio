"""Transforma out/<slug>.png (objeto sobre magenta #FF00FF) em adesivo pronto para o site.

1. Recorta o fundo magenta: só o magenta ligado à borda da imagem vira transparente,
   então roxos e reflexos dentro do objeto ficam intactos.
2. Tira o "vazamento" de magenta das bordas semitransparentes.
3. Corta nas bordas do objeto e põe a borda branca de adesivo (mesma espessura em todos).
4. Salva quadrado em public/visuals/adesivos-3d/<slug>.webp (TAM px) e uma prévia em work/.

Uso: python3 processar.py [slug,slug|todos]
"""
import pathlib
import sys

import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage

W = pathlib.Path(__file__).resolve().parent
DESTINO = W.parent.parent / "public/visuals/adesivos-3d"
TAM = 360          # lado do .webp final (o anel mostra no máximo ~132px, então cobre telas 2,5x)
BORDA = 0.045      # espessura da borda branca, em fração do maior lado do objeto
MAGENTA = np.array([255.0, 0.0, 255.0])


def recortar(rgb: np.ndarray) -> np.ndarray:
    """Devolve alpha 0..1. "Magentice" = quanto R e B superam G."""
    r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
    m = np.minimum(r, b) - g
    # Fundo: pixels bem magenta ligados à borda.
    candidato = m > 120
    rotulos, _ = ndimage.label(candidato)
    borda = np.unique(np.concatenate([rotulos[0], rotulos[-1], rotulos[:, 0], rotulos[:, -1]]))
    fundo = np.isin(rotulos, borda[borda > 0])
    # Buracos fechados (argola da tesoura, miolo da aliança): magenta puro e com área
    # razoável também é fundo, já que o prompt proíbe magenta no objeto. A borda branca
    # depois preenche esses buracos, como num adesivo recortado de verdade.
    puro, n = ndimage.label(m > 200)
    if n:
        areas = ndimage.sum(np.ones_like(m), puro, index=np.arange(1, n + 1))
        grandes = np.arange(1, n + 1)[areas > 25]
        fundo |= np.isin(puro, grandes)
    # Alpha suave só perto do fundo (faixa de 3px), para não furar o objeto.
    perto = ndimage.binary_dilation(fundo, iterations=3)
    suave = np.clip((215.0 - m) / (215.0 - 60.0), 0.0, 1.0)
    alpha = np.where(fundo, 0.0, np.where(perto, suave, 1.0))
    return alpha


def desvazar(rgb: np.ndarray, alpha: np.ndarray) -> np.ndarray:
    """Desfaz a mistura com o magenta: cor = (C - (1-a)·M) / a."""
    a = np.clip(alpha, 1e-3, 1.0)[..., None]
    limpo = (rgb - (1.0 - a) * MAGENTA) / a
    limpo = np.clip(limpo, 0, 255)
    # Segurança extra: na faixa da borda, R e B não passam muito de G + 40 se ainda parecer magenta.
    resto = (np.minimum(limpo[..., 0], limpo[..., 2]) - limpo[..., 1]) > 90
    borda = (alpha < 0.98) & resto
    teto = limpo[..., 1:2] + 40
    limpo[borda, 0] = np.minimum(limpo[borda, 0], teto[borda, 0])
    limpo[borda, 2] = np.minimum(limpo[borda, 2], teto[borda, 0])
    return limpo


def adesivo(caminho: pathlib.Path) -> Image.Image:
    img = Image.open(caminho).convert("RGB")
    rgb = np.asarray(img, dtype=np.float64)
    alpha = recortar(rgb)
    cor = desvazar(rgb, alpha)

    ys, xs = np.nonzero(alpha > 0.05)
    y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
    lado = max(y1 - y0, x1 - x0)
    esp = int(round(lado * BORDA))
    pad = esp * 2 + 4
    h, w = y1 - y0 + 2 * pad, x1 - x0 + 2 * pad

    obj_a = np.zeros((h, w))
    obj_c = np.zeros((h, w, 3))
    obj_a[pad:-pad, pad:-pad] = alpha[y0:y1, x0:x1]
    obj_c[pad:-pad, pad:-pad] = cor[y0:y1, x0:x1]

    # Borda branca: dilata a silhueta com um disco e suaviza o contorno.
    solido = obj_a > 0.5
    solido = ndimage.binary_fill_holes(solido)
    dist = ndimage.distance_transform_edt(~solido)
    borda_a = np.clip(esp + 0.5 - dist, 0.0, 1.0)
    borda_a = np.maximum(borda_a, obj_a)

    # Composição: objeto por cima do branco.
    branco = np.full((h, w, 3), 255.0)
    final_c = obj_c * obj_a[..., None] + branco * (1.0 - obj_a[..., None])
    rgba = np.dstack([final_c, borda_a * 255.0]).astype(np.uint8)
    peca = Image.fromarray(rgba)

    # Quadrado centralizado, com folga para a sombra do CSS.
    q = max(h, w)
    tela = Image.new("RGBA", (q, q), (0, 0, 0, 0))
    tela.paste(peca, ((q - w) // 2, (q - h) // 2))
    return tela.resize((TAM, TAM), Image.LANCZOS)


def previa(peca: Image.Image, destino: pathlib.Path) -> None:
    """Adesivo sobre o papel quadriculado do site, em 2x, para conferir o recorte."""
    fundo = Image.new("RGB", (TAM, TAM), (245, 242, 234))
    px = fundo.load()
    for y in range(TAM):
        for x in range(TAM):
            if x % 44 == 0 or y % 44 == 0:
                px[x, y] = (228, 223, 211)
    fundo.paste(peca, (0, 0), peca)
    fundo.resize((TAM * 2, TAM * 2), Image.NEAREST).save(destino)


def main() -> None:
    sel = sys.argv[1] if len(sys.argv) > 1 else "todos"
    nomes = sorted(p.stem for p in (W / "out").glob("*.png")) if sel == "todos" else sel.split(",")
    DESTINO.mkdir(parents=True, exist_ok=True)
    for n in nomes:
        peca = adesivo(W / "out" / f"{n}.png")
        peca.save(DESTINO / f"{n}.webp", "WEBP", quality=88, method=6)
        previa(peca, W / "work" / f"{n}.previa.png")
        kb = (DESTINO / f"{n}.webp").stat().st_size / 1024
        print(f"{n}: {kb:.0f} KB")


if __name__ == "__main__":
    main()
