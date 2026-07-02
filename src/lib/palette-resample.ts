import { hexToRgb, oklabToRgb, rgbToHex, rgbToOklab, type OklabColor } from "./art2pal/color";

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function mixOklab(a: OklabColor, b: OklabColor, t: number): OklabColor {
  return { L: lerp(a.L, b.L, t), a: lerp(a.a, b.a, t), b: lerp(a.b, b.b, t) };
}

/**
 * Resample a palette to exactly `n` colors by interpolating perceptually
 * (OKLab) along the ordered color stops. Endpoints are preserved. Best suited
 * to sequential/diverging ramps; the input order is treated as the gradient.
 */
export function resamplePalette(colors: string[], n: number): string[] {
  const count = Math.max(0, Math.floor(n));
  if (count === 0 || colors.length === 0) return [];
  if (colors.length === 1) return Array.from({ length: count }, () => colors[0].toUpperCase());

  const stops = colors.map((color) => rgbToOklab(hexToRgb(color)));
  const lastIndex = stops.length - 1;
  const result: string[] = [];

  for (let index = 0; index < count; index += 1) {
    const t = count === 1 ? 0 : index / (count - 1);
    const position = t * lastIndex;
    const lower = Math.floor(position);
    const upper = Math.min(lower + 1, lastIndex);
    const fraction = position - lower;
    result.push(rgbToHex(oklabToRgb(mixOklab(stops[lower], stops[upper], fraction))).toUpperCase());
  }

  return result;
}
