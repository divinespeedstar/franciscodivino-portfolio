import { useAnimationFrame } from "framer-motion";
import { RefObject, useEffect, useRef } from "react";
import { stickers } from "./conteudo";

type Props = {
  /** Palco quadrado da foto: o anel se mede por ele. */
  stage: RefObject<HTMLElement>;
  /** false = "reduzir movimento": anel parado, desenhado uma vez. */
  animado: boolean;
};

const TAU = Math.PI * 2;

/**
 * Anel de adesivos de clientes em volta da foto (2.5D, inspirado na Ardot).
 * Frente embaixo (maior, por cima da foto), fundo em cima (menor, atrás).
 * Um único requestAnimationFrame escreve o transform direto no DOM: nenhum
 * estado do React por quadro, e a largura do palco fica num ref atualizado
 * pelo ResizeObserver (regra do projeto: nada de setState em resize/scroll).
 */
export function OrbitRing({ stage, animado }: Props) {
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const state = useRef({ angle: 0.6, width: 0, visible: true });

  const layout = () => {
    const s = state.current;
    const W = s.width;
    if (!W) return;
    const count = stickers.length;
    const cx = W / 2;
    const cy = W * 0.47;
    const rx = W * 0.47;
    const ry = W * 0.2;
    const size = Math.round(W * 0.17);

    for (let index = 0; index < count; index += 1) {
      const el = itemRefs.current[index];
      if (!el) continue;
      const theta = s.angle + (index / count) * TAU;
      const depth = Math.cos(theta); // 1 = frente (embaixo), -1 = fundo (em cima)
      const x = cx + rx * Math.sin(theta) - size / 2;
      const y = cy + ry * depth - size / 2;
      const scale = 0.62 + 0.42 * ((depth + 1) / 2);
      el.style.width = `${size}px`;
      el.style.height = `${size}px`;
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)}) rotate(${(Math.sin(theta) * 10).toFixed(1)}deg)`;
      // Foto fica em z-20: frente passa por cima, fundo fica atrás.
      el.style.zIndex = depth > 0 ? String(30 + Math.round(depth * 5)) : String(10 + Math.round((depth + 1) * 4));
      el.style.opacity = "1";
      const bucket = depth < -0.5 ? "far" : depth < -0.05 ? "mid" : "near";
      if (el.dataset.depth !== bucket) el.dataset.depth = bucket;
    }
  };

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const s = state.current;
    const ro = new ResizeObserver(([entry]) => {
      s.width = entry.contentRect.width;
      layout();
    });
    ro.observe(el);
    const io = new IntersectionObserver(([entry]) => {
      s.visible = entry.isIntersecting;
    });
    io.observe(el);
    s.width = el.getBoundingClientRect().width;
    layout();
    return () => {
      ro.disconnect();
      io.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage]);

  // Os adesivos do anel só baixam depois do "load": assim não disputam banda
  // com a fonte do nome e a foto, que são o que a pessoa vê primeiro.
  useEffect(() => {
    const carregar = () =>
      itemRefs.current.forEach((item) => {
        const img = item?.querySelector("img");
        if (img?.dataset.src && !img.getAttribute("src")) img.setAttribute("src", img.dataset.src);
      });
    if (document.readyState === "complete") {
      carregar();
      return;
    }
    window.addEventListener("load", carregar, { once: true });
    return () => window.removeEventListener("load", carregar);
  }, []);

  useAnimationFrame((_, delta) => {
    const s = state.current;
    if (!animado || !s.visible || document.hidden) return;
    s.angle += 0.14 * (Math.min(delta, 50) / 1000);
    layout();
  });

  return (
    <>
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {stickers.map((sticker, index) => (
          <div
            key={sticker.src}
            ref={(element) => {
              itemRefs.current[index] = element;
            }}
            className="adesivo"
            data-depth="near"
            style={{ opacity: 0 }}
          >
            <img
              data-src={sticker.src}
              alt=""
              width={180}
              height={180}
              decoding="async"
              draggable={false}
            />
          </div>
        ))}
      </div>
      <ul className="sr-only">
        {stickers.map((sticker) => (
          <li key={sticker.src}>{sticker.label}</li>
        ))}
      </ul>
    </>
  );
}
