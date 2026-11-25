import { MotionValue, transform, useTransform } from "framer-motion";

/**
 * Igual a useTransform(valor, entrada, saída), mas sempre calculado em JS.
 * O Framer Motion 12 tenta acelerar opacidades ligadas à rolagem com a
 * ScrollTimeline nativa, e com faixas de vários pontos o resultado sai
 * impreciso (ex.: título que devia sumir ficava com opacidade 0,15).
 */
export function useFaixa(valor: MotionValue<number>, entrada: number[], saida: number[]): MotionValue<number>;
export function useFaixa(valor: MotionValue<number>, entrada: number[], saida: string[]): MotionValue<string>;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function useFaixa(valor: MotionValue<number>, entrada: number[], saida: number[] | string[]): MotionValue<any> {
  const mapear = transform(entrada, saida as number[]) as (v: number) => number | string;
  return useTransform(valor, (v: number) => mapear(v));
}
