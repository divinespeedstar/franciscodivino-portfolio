import { MotionValue, useAnimationFrame, useReducedMotion } from "framer-motion";
import { RefObject, useEffect, useMemo, useRef } from "react";
import { stickers } from "./data";

type Props = {
  /** 0 no topo, 1 quando o anel termina de ser sugado para dentro do painel. */
  progress: MotionValue<number>;
  /** Área que aceita arrastar para girar o anel. */
  dragArea: RefObject<HTMLElement>;
};

const TAU = Math.PI * 2;
const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

/**
 * Anel orbital de adesivos em 2.5D, inspirado no hero da Ardot (Tencent).
 * Cada adesivo segue um círculo inclinado: frente embaixo (maior, nítido, por
 * cima do título) e fundo em cima (menor, desfocado, atrás do título).
 * Tudo roda num único requestAnimationFrame que escreve o transform direto no
 * DOM, sem estado do React por quadro (regra do projeto).
 */
export function OrbitRing({ progress, dragArea }: Props) {
  const reduceMotion = useReducedMotion();
  const wrapRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const state = useRef({
    angle: 0.35,
    velocity: 0,
    dragging: false,
    lastX: 0,
    pointerShift: 0,
    pointerShiftTarget: 0,
    width: typeof window === "undefined" ? 1440 : window.innerWidth,
    height: typeof window === "undefined" ? 900 : window.innerHeight,
    visible: true,
  });

  // No celular o anel fica com menos peças para não pesar nem poluir.
  const items = useMemo(() => {
    const mobile = typeof window !== "undefined" && window.innerWidth < 640;
    return mobile ? stickers.filter((_, index) => index % 3 !== 2) : stickers;
  }, []);

  const layout = () => {
    const s = state.current;
    const { width, height } = s;
    const mobile = width < 640;
    const p = reduceMotion ? 0 : Math.min(1, Math.max(0, progress.get()));
    const count = items.length;

    // Duas fases na rolagem do topo:
    // 0 → 0,45: o anel "deita" (raio vertical encolhe) enquanto o texto sai;
    // 0,45 → 1: redemoinho — o anel encolhe para o centro, onde o painel da
    // Peixaria nasce, e os adesivos somem dentro dele.
    const deitar = Math.min(1, p / 0.45);
    const sugar = easeInOut(Math.max(0, (p - 0.45) / 0.55));
    const encolher = 1 - 0.94 * sugar;

    const radiusX = (mobile ? width * 0.5 : Math.min(width * 0.43, 660)) * encolher;
    const radiusY = (mobile ? height * 0.39 : height * 0.43) * (1 - 0.55 * deitar) * encolher;
    const size = mobile ? 84 : width < 1024 ? 116 : 148;
    // Fade por item, não no contêiner: opacidade no pai criaria um contexto de
    // empilhamento e os adesivos não conseguiriam passar na frente do título.
    const fade = String(Math.min(1, Math.max(0, (1 - p) / 0.22)));

    for (let index = 0; index < count; index += 1) {
      const element = itemRefs.current[index];
      if (!element) continue;

      const theta = s.angle + (index / count) * TAU;
      const sin = Math.sin(theta);
      const depth = Math.cos(theta); // 1 = frente (embaixo), -1 = fundo (em cima)
      const x = radiusX * sin + s.pointerShift * (0.6 + 0.4 * depth);
      const y = radiusY * depth;
      const scale = (0.52 + 0.58 * ((depth + 1) / 2)) * (1 - 0.7 * sugar);
      const tilt = sin * 10;

      element.style.width = `${size}px`;
      element.style.height = `${size}px`;
      element.style.transform = `translate3d(${(x - size / 2).toFixed(1)}px, ${(y - size / 2).toFixed(1)}px, 0) scale(${scale.toFixed(3)}) rotate(${tilt.toFixed(1)}deg)`;
      element.style.zIndex = depth > 0.15 ? String(30 + Math.round(depth * 10)) : String(10 + Math.round((depth + 1) * 4));
      element.style.opacity = fade;

      const bucket = depth < -0.5 ? "far" : depth < -0.05 ? "mid" : "near";
      if (element.dataset.depth !== bucket) {
        element.dataset.depth = bucket;
      }
    }
  };

  // Tamanho da tela, visibilidade e primeira pintura.
  useEffect(() => {
    const s = state.current;
    const onResize = () => {
      s.width = window.innerWidth;
      s.height = window.innerHeight;
      layout();
    };
    const onVisibility = () => {
      s.visible = !document.hidden && s.visible;
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        s.visible = entry.isIntersecting && !document.hidden;
      },
      { rootMargin: "100px" },
    );
    if (wrapRef.current) observer.observe(wrapRef.current);

    layout();
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);
    const unsubscribe = progress.on("change", () => {
      if (reduceMotion) return;
      layout();
    });

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      unsubscribe();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduceMotion]);

  // Arrastar (mouse ou dedo na horizontal) gira o anel com inércia;
  // o mouse parado só desloca o anel alguns pixels (parallax).
  useEffect(() => {
    const area = dragArea.current;
    if (!area || reduceMotion) return;
    const s = state.current;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    const onDown = (event: PointerEvent) => {
      if ((event.target as HTMLElement).closest("a, button")) return;
      s.dragging = true;
      s.lastX = event.clientX;
    };
    const onMove = (event: PointerEvent) => {
      if (finePointer) {
        s.pointerShiftTarget = (event.clientX / s.width - 0.5) * 40;
      }
      if (!s.dragging) return;
      const dx = event.clientX - s.lastX;
      s.lastX = event.clientX;
      s.angle += dx * 0.004;
      s.velocity = dx * 0.06;
    };
    const onUp = () => {
      s.dragging = false;
    };

    area.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    return () => {
      area.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, [dragArea, reduceMotion]);

  useAnimationFrame((_, delta) => {
    const s = state.current;
    if (reduceMotion || !s.visible) return;
    const dt = Math.min(delta, 50) / 1000;
    const p = Math.min(1, Math.max(0, progress.get()));
    // Já sugado para dentro do painel: nada para desenhar (o último quadro com
    // opacidade 0 vem do listener de progresso).
    if (p >= 1) return;

    if (!s.dragging) {
      // Giro base + aceleração do redemoinho + inércia do arraste.
      s.angle += (0.09 * (1 + 7 * p * p) + s.velocity) * dt;
      s.velocity *= Math.pow(0.04, dt);
    }
    s.pointerShift += (s.pointerShiftTarget - s.pointerShift) * Math.min(1, dt * 4);
    layout();
  });

  return (
    <>
      <div ref={wrapRef} className="pointer-events-none absolute inset-0" aria-hidden="true">
        {items.map((sticker, index) => (
          <div
            key={sticker.src}
            ref={(element) => {
              itemRefs.current[index] = element;
            }}
            className="adesivo"
            data-depth="near"
          >
            <img src={sticker.src} alt="" width={180} height={180} decoding="async" draggable={false} />
          </div>
        ))}
      </div>
      <ul className="sr-only">
        {items.map((sticker) => (
          <li key={sticker.src}>{sticker.label}</li>
        ))}
      </ul>
    </>
  );
}
