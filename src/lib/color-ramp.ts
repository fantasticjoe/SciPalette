/**
 * Ramp Studio: build custom sequential/diverging color ramps from anchor
 * colors, interpolated perceptually in OKLCH, plus a quality report covering
 * perceptual uniformity and colorblind-simulated adjacent separation.
 */
import {
  hexToRgb,
  oklchToRgb,
  rgbToHex,
  rgbToOklab,
  rgbToOklch,
  oklabDistance,
  type OklchColor,
} from "./art2pal/color";
import { simulatePaletteColorVision, type ColorVisionDeficiencyMode } from "./color-vision";

export type RampMode = "sequential" | "diverging";

export const MIN_RAMP_STEPS = 3;
export const MAX_RAMP_STEPS = 15;

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function clampSteps(steps: number): number {
  return clamp(Math.round(steps), MIN_RAMP_STEPS, MAX_RAMP_STEPS);
}

// The catalog stores 6-digit uppercase hex; keep generated ramps consistent.
function toHex(lch: OklchColor): string {
  return rgbToHex(oklchToRgb(lch)).toUpperCase();
}

function interpolateOklch(first: OklchColor, second: OklchColor, t: number): OklchColor {
  let hueDelta = second.h - first.h;
  if (Math.abs(hueDelta) > 180) {
    hueDelta -= Math.sign(hueDelta) * 360;
  }

  return {
    L: first.L + (second.L - first.L) * t,
    C: first.C + (second.C - first.C) * t,
    h: (first.h + hueDelta * t + 360) % 360,
  };
}

/**
 * Single-hue ramp: light-to-dark through the anchor's hue, with chroma
 * growing from near-neutral so the light end stays paper-friendly.
 */
export function buildSequentialRamp(anchorHex: string, steps: number): string[] {
  const anchor = rgbToOklch(hexToRgb(anchorHex));
  const count = clampSteps(steps);
  const colors: string[] = [];

  for (let index = 0; index < count; index += 1) {
    const t = index / (count - 1);
    const lch: OklchColor = {
      L: 0.95 - t * 0.58,
      C: 0.015 + t * clamp(anchor.C, 0.08, 0.17),
      h: anchor.h,
    };
    colors.push(toHex(lch));
  }

  return colors;
}

/**
 * Two-hue diverging ramp through a warm near-white midpoint. Works for both
 * odd and even step counts (even counts straddle the midpoint).
 */
export function buildDivergingRamp(leftHex: string, rightHex: string, steps: number): string[] {
  const count = clampSteps(steps);
  const leftLch = rgbToOklch(hexToRgb(leftHex));
  const rightLch = rgbToOklch(hexToRgb(rightHex));

  const center: OklchColor = { L: 0.94, C: 0.012, h: 95 };
  const left: OklchColor = { L: clamp(leftLch.L, 0.4, 0.62), C: clamp(leftLch.C, 0.08, 0.16), h: leftLch.h };
  const right: OklchColor = { L: clamp(rightLch.L, 0.4, 0.62), C: clamp(rightLch.C, 0.08, 0.16), h: rightLch.h };

  return Array.from({ length: count }, (_, index) => {
    const u = index / (count - 1);
    const lch = u <= 0.5 ? interpolateOklch(left, center, u * 2) : interpolateOklch(center, right, (u - 0.5) * 2);
    return toHex(lch);
  });
}

export type RampQualityReport = {
  /** Perceptual (OKLab) distance between each adjacent pair. */
  adjacentDeltas: number[];
  minAdjacentDelta: number;
  /** 1 = perfectly even spacing; lower means bunched-up stops. */
  uniformity: number;
  /** Sequential: lightness strictly decreasing. Diverging: rises to the middle, then falls. */
  lightnessOrdered: boolean;
  /** Smallest adjacent separation under each simulated color vision deficiency. */
  cvdMinAdjacentDelta: { mode: ColorVisionDeficiencyMode; value: number }[];
};

function adjacentOklabDeltas(colors: string[]): number[] {
  const labs = colors.map((color) => rgbToOklab(hexToRgb(color)));
  const deltas: number[] = [];
  for (let index = 1; index < labs.length; index += 1) {
    deltas.push(oklabDistance(labs[index - 1], labs[index]));
  }
  return deltas;
}

function isLightnessOrdered(colors: string[], mode: RampMode): boolean {
  const lightness = colors.map((color) => rgbToOklch(hexToRgb(color)).L);

  if (mode === "sequential") {
    return lightness.every((value, index) => index === 0 || value < lightness[index - 1]);
  }

  const peak = lightness.indexOf(Math.max(...lightness));
  const rising = lightness.slice(0, peak + 1).every((value, index, arr) => index === 0 || value > arr[index - 1]);
  const falling = lightness.slice(peak).every((value, index, arr) => index === 0 || value < arr[index - 1]);
  return rising && falling;
}

export function rampQualityReport(colors: string[], mode: RampMode): RampQualityReport {
  const adjacentDeltas = adjacentOklabDeltas(colors);
  const mean = adjacentDeltas.reduce((sum, delta) => sum + delta, 0) / adjacentDeltas.length;
  const variance = adjacentDeltas.reduce((sum, delta) => sum + (delta - mean) ** 2, 0) / adjacentDeltas.length;
  const uniformity = mean > 0 ? clamp(1 - Math.sqrt(variance) / mean, 0, 1) : 0;

  const cvdModes: ColorVisionDeficiencyMode[] = ["protanopia", "deuteranopia", "tritanopia"];
  const cvdMinAdjacentDelta = cvdModes.map((cvdMode) => {
    const simulated = simulatePaletteColorVision(colors, cvdMode);
    const deltas = adjacentOklabDeltas(simulated);
    return { mode: cvdMode, value: Math.min(...deltas) };
  });

  return {
    adjacentDeltas,
    minAdjacentDelta: Math.min(...adjacentDeltas),
    uniformity,
    lightnessOrdered: isLightnessOrdered(colors, mode),
    cvdMinAdjacentDelta,
  };
}
