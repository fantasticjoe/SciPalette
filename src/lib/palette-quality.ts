import { calculateContrastRatio, hexToRgb, oklabDistance, rgbToOklab, type OklabColor } from "./art2pal/color";
import { colorVisionModes, simulatePaletteColorVision } from "./color-vision";
import type { Palette } from "./types";

type Input = Pick<Palette, "category" | "colors" | "background">;
type CheckKey = "distinct" | "background" | "separation" | "simulation" | "order" | "span" | "steps" | "center" | "balance" | "endpoints";
export interface QualityCheck {
  key: CheckKey;
  label: string;
  value: string;
  pass: boolean;
  hint: string;
}
export interface QualityReport {
  mode: Exclude<Palette["category"], "heatmap">;
  status: "clear" | "review" | "repeat";
  checks: QualityCheck[];
  lightness: number[];
}

// Editorial screening thresholds, in OKLab (0–1 L) unless stated otherwise.
export const qualityLimits = {
  separation: 0.08,
  simulated: 0.045,
  markContrast: 3,
  reversal: 0.01,
  rampSpan: 0.35,
  stepVariation: 0.45,
  wingSpan: 0.16,
  wingRatio: 0.6,
  endpointGap: 0.08,
} as const;

export const surfaces = { white: "#FFFFFF", light: "#F7F7F7", dark: "#171717" } as const;
const labsOf = (colors: string[]) => colors.map(color => rgbToOklab(hexToRgb(color)));

function closest(labs: OklabColor[]) {
  let best = { gap: Infinity, first: 0, second: 1 };
  for (let i = 0; i < labs.length; i++) {
    for (let j = i + 1; j < labs.length; j++) {
      const gap = oklabDistance(labs[i], labs[j]);
      if (gap < best.gap) best = { gap, first: i, second: j };
    }
  }
  return best;
}

export function minimumMarkContrast(colors: string[], background: Palette["background"]) {
  const surface = hexToRgb(surfaces[background]);
  const contrasts = colors.map(c => calculateContrastRatio(hexToRgb(c), surface));
  const min = Math.min(...contrasts);
  return { min, color: colors[contrasts.indexOf(min)] };
}

function categoryChecks({ colors, background }: Input, labs: OklabColor[]): QualityCheck[] {
  const normal = closest(labs);
  const worst = colorVisionModes.filter(m => m.id !== "normal").map(mode => ({
    ...closest(labsOf(simulatePaletteColorVision(colors, mode.id))), mode: mode.label,
  })).sort((a, b) => a.gap - b.gap)[0];
  const { min, color } = minimumMarkContrast(colors, background);
  const pair = ({first, second}: typeof normal) => colors[first] + " and " + colors[second];
  return [
    {
      key: "separation", label: "Closest pair", value: normal.gap.toFixed(3),
      pass: normal.gap >= qualityLimits.separation,
      hint: `${pair(normal)} are closest in OKLab. Aim for a gap of ${qualityLimits.separation} or add distinct symbols.`,
    },
    {
      key: "simulation", label: "Simulated gap", value: worst.gap.toFixed(3),
      pass: worst.gap >= qualityLimits.simulated,
      hint: `${worst.mode} gives the smallest gap for ${pair(worst)}. Below ${qualityLimits.simulated}, use labels or line patterns.`,
    },
    {
      key: "background", label: "Mark contrast", value: min.toFixed(2) + ":1",
      pass: min >= qualityLimits.markContrast,
      hint: `${color} has the lowest contrast on ${surfaces[background]}. Aim for ${qualityLimits.markContrast}:1 for essential marks or add an outline.`,
    },
  ];
}

function reversals(levels: number[]) {
  const direction = Math.sign(levels.at(-1)! - levels[0]) || 1;
  return levels.slice(1).filter((value, i) => (value - levels[i]) * direction < -qualityLimits.reversal).length;
}

function rampChecks(labs: OklabColor[], levels: number[], diverging: boolean): QualityCheck[] {
  const left = Math.floor((levels.length - 1) / 2);
  const right = Math.ceil((levels.length - 1) / 2);
  const checks: QualityCheck[] = [];
  const turns = diverging ? reversals(levels.slice(0, left + 1)) + reversals(levels.slice(right)) : reversals(levels);
  if (diverging) {
    const a = levels[left] - levels[0];
    const b = levels[right] - levels.at(-1)!;
    const ratio = Math.min(Math.abs(a), Math.abs(b)) / (Math.max(Math.abs(a), Math.abs(b)) || 1);
    const endpoints = oklabDistance(labs[0], labs.at(-1)!);
    checks.push({
      key: "center", label: "Center", value: a * b <= 0 ? "No turn" : a > 0 ? "Light" : "Dark",
      pass: a * b > 0 && Math.min(Math.abs(a), Math.abs(b)) >= qualityLimits.wingSpan,
      hint: `Use a light or dark reference at the middle. Each side should span at least ${qualityLimits.wingSpan} in lightness.`,
    }, {
      key: "balance", label: "Wing balance", value: Math.round(ratio * 100) + "%",
      pass: ratio >= qualityLimits.wingRatio,
      hint: "The shorter lightness span should reach 60% of the longer span to give both signs comparable weight.",
    }, {
      key: "endpoints", label: "Endpoint gap", value: endpoints.toFixed(3),
      pass: endpoints >= qualityLimits.endpointGap,
      hint: `Keep the opposite extremes at least ${qualityLimits.endpointGap} apart in OKLab. Label both directions.`,
    });
  } else {
    const span = Math.abs(levels.at(-1)! - levels[0]);
    checks.push({
      key: "span", label: "Lightness span", value: span.toFixed(3), pass: span >= qualityLimits.rampSpan,
      hint: `Aim for a lightness difference of at least ${qualityLimits.rampSpan} between endpoints for a visible low-to-high scale.`,
    });
  }
  const steps = labs.slice(1).map((lab, i) => oklabDistance(labs[i], lab));
  const mean = steps.reduce((sum, v) => sum + v, 0) / steps.length;
  const variation = mean ? Math.sqrt(steps.reduce((s, v) => s + (v - mean) ** 2, 0) / steps.length) / mean : 0;
  checks.push({
    key: "order", label: "Lightness reversals", value: String(turns), pass: turns === 0,
    hint: `Keep lightness moving one way ${diverging ? "on each side of the center" : "along the ramp"}. Turns up to ${qualityLimits.reversal} are ignored.`,
  }, {
    key: "steps", label: "Step variation", value: Math.round(100 * variation) + "%",
    pass: mean > 0 && variation <= qualityLimits.stepVariation,
    hint: "The standard deviation of adjacent OKLab distances should be at most 45% of their mean. Check jumps between evenly spaced stops.",
  });
  return checks;
}

export function evaluatePaletteQuality(input: Input): QualityReport {
  const { colors, category } = input;
  if (colors.length < 2) throw new RangeError("Provide at least two colors.");
  const labs = labsOf(colors);
  const lightness = labs.map(lab => lab.L);
  const center = (lightness[Math.floor((labs.length - 1) / 2)] + lightness[Math.floor(labs.length / 2)]) / 2;
  const ends = [lightness[0], lightness.at(-1)!];
  const centered = center > Math.max(...ends) + 0.1 || center < Math.min(...ends) - 0.1;
  const mode = category === "heatmap" ? (centered ? "diverging" : "sequential") : category;
  const count = new Set(colors.map(color => color.toUpperCase())).size;
  const repeated = count !== colors.length;
  const checks: QualityCheck[] = [{
    key: "distinct", label: "Distinct colors", value: count + " of " + colors.length, pass: !repeated,
    hint: repeated ? "A color occurs more than once. Replace repeated swatches before assigning independent values." : "Each swatch has a unique HEX value.",
  }];
  checks.push(...(mode === "categorical" ? categoryChecks(input, labs) : rampChecks(labs, lightness, mode === "diverging")));
  return { mode, status: repeated ? "repeat" : checks.every(c => c.pass) ? "clear" : "review", checks, lightness };
}
