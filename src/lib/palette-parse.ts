import { hexToRgb, rgbToHex } from "./art2pal/color";

const HEX_RUN_PATTERN = /(?:#|\b)([0-9a-f]{3,8})\b/gi;
export const MAX_COLORS = 40;

// Support snippets from Python, R and CSS. Require '#' for shorthand so words
// like 'add' or years like 2024 are not interpreted as colors.
function* hexRuns(input: string) {
  for (const [match, run] of input.matchAll(HEX_RUN_PATTERN)) {
    if (!match.startsWith("#") && run.length < 6) continue;
    if (run.length === 3 || run.length === 4) {
      yield run.split("").map(digit => digit + digit).join("").toUpperCase();
    } else if (run.length === 6 || run.length === 8) {
      yield run.toUpperCase();
    }
  }
}

/** Ordinary imports ignore alpha and duplicate colors. */
export function parseHexColors(input: string): string[] {
  const unique = new Set<string>();
  for (const run of hexRuns(input)) {
    unique.add("#" + run.slice(0, 6));
    if (unique.size === MAX_COLORS) break;
  }
  return [...unique];
}

/** Audit what the reader sees, retaining repeats and compositing CSS alpha in sRGB. */
export function parseCheckerColors(input: string, background: string) {
  const surface = hexToRgb(background);
  const colors: string[] = [];
  let hasAlpha = false;
  for (const run of hexRuns(input)) {
    if (colors.length === MAX_COLORS) return { colors, hasAlpha, truncated: true };
    const hex = "#" + run.slice(0, 6);
    if (run.length === 6 || run.endsWith("FF")) {
      colors.push(hex);
      continue;
    }
    hasAlpha = true;
    const color = hexToRgb(hex);
    const alpha = Number.parseInt(run.slice(6), 16) / 255;
    const blend = (key: "r" | "g" | "b") => surface[key] + (color[key] - surface[key]) * alpha;
    colors.push(rgbToHex({ r: blend("r"), g: blend("g"), b: blend("b") }).toUpperCase());
  }
  return { colors, hasAlpha, truncated: false };
}
