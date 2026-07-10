/**
 * Tolerant hex-color extraction for the Palette Checker: users paste anything
 * from a bare list of hex codes to Python/R/JSON snippets, and we pull out the
 * colors in order of appearance.
 */

const HEX_RUN_PATTERN = /(?:#|\b)([0-9a-f]{3,8})\b/gi;
const MAX_COLORS = 40;

function normalizeHexRun(run: string): string | null {
  if (run.length === 3) {
    // #ABC shorthand -> #AABBCC
    return `#${run[0]}${run[0]}${run[1]}${run[1]}${run[2]}${run[2]}`.toUpperCase();
  }
  if (run.length === 6) {
    return `#${run.toUpperCase()}`;
  }
  if (run.length === 8) {
    // #RRGGBBAA -> drop the alpha channel
    return `#${run.slice(0, 6).toUpperCase()}`;
  }
  return null;
}

export function parseHexColors(input: string): string[] {
  const seen = new Set<string>();
  const colors: string[] = [];

  for (const match of input.matchAll(HEX_RUN_PATTERN)) {
    // Bare 3/4-digit runs without "#" are far more likely to be ordinary
    // numbers or words ("add", "2024") than colors; require the prefix there.
    const hasHash = match[0].startsWith("#");
    if (!hasHash && match[1].length < 6) {
      continue;
    }
    const hex = normalizeHexRun(match[1]);
    if (hex && !seen.has(hex)) {
      seen.add(hex);
      colors.push(hex);
    }
    if (colors.length >= MAX_COLORS) {
      break;
    }
  }

  return colors;
}
