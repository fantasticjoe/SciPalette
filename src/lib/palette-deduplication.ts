import { hexToRgb, oklabDistance, rgbToOklab, type OklabColor } from "./art2pal/color";
import type { Palette } from "./types";

export interface PaletteFingerprintOptions {
  ignoreOrder?: boolean;
}

export interface PaletteDuplicatePair {
  ids: [string, string];
  palettes: [Palette, Palette];
  distance: number;
  fingerprint?: string;
}

export interface PaletteDeduplicationOptions {
  nearDuplicateDistance?: number;
}

export interface PaletteDeduplicationReport {
  exact: PaletteDuplicatePair[];
  orderInsensitive: PaletteDuplicatePair[];
  near: PaletteDuplicatePair[];
}

const DEFAULT_NEAR_DUPLICATE_DISTANCE = 0.025;

export function normalizePaletteColor(color: string): string {
  const normalized = color.trim().replace(/^#/, "").toLowerCase();
  const expanded =
    normalized.length === 3
      ? normalized
          .split("")
          .map((character) => character + character)
          .join("")
      : normalized;

  if (!/^[0-9a-f]{6}$/.test(expanded)) {
    throw new Error(`Invalid HEX color: ${color}`);
  }

  return `#${expanded}`;
}

export function createPaletteFingerprint(colors: string[], options: PaletteFingerprintOptions = {}): string {
  const normalized = colors.map(normalizePaletteColor);
  const fingerprintColors = options.ignoreOrder
    ? [...normalized].sort((first, second) => second.localeCompare(first))
    : normalized;

  return fingerprintColors.join("|");
}

export function getPaletteColorDistance(first: string[], second: string[]): number {
  return paletteDistance(first.map(hexToOklab), second.map(hexToOklab));
}

export function paletteDistance(firstLabs: OklabColor[], secondLabs: OklabColor[]): number {

  if (firstLabs.length === 0 || secondLabs.length === 0) {
    return Number.POSITIVE_INFINITY;
  }

  return (averageNearestDistance(firstLabs, secondLabs) + averageNearestDistance(secondLabs, firstLabs)) / 2;
}

export function findPaletteDuplicates(
  paletteList: Palette[],
  options: PaletteDeduplicationOptions = {}
): PaletteDeduplicationReport {
  const nearDuplicateDistance = options.nearDuplicateDistance ?? DEFAULT_NEAR_DUPLICATE_DISTANCE;
  const exact: PaletteDuplicatePair[] = [];
  const orderInsensitive: PaletteDuplicatePair[] = [];
  const near: PaletteDuplicatePair[] = [];
  const exactCanonicalByFingerprint = new Map<string, Palette>();
  const exactDuplicateIds = new Set<string>();
  const coveredNearDuplicateIds = new Set<string>();

  // Normalize each palette once before the pairwise comparisons.
  const prepared = paletteList.map(({ colors }) => ({
    ordered: createPaletteFingerprint(colors),
    unordered: createPaletteFingerprint(colors, { ignoreOrder: true }),
    labs: colors.map(hexToOklab),
  }));

  for (let firstIndex = 0; firstIndex < paletteList.length; firstIndex += 1) {
    const first = paletteList[firstIndex];
    if (exactDuplicateIds.has(first.id)) continue;
    const left = prepared[firstIndex];

    for (let secondIndex = firstIndex + 1; secondIndex < paletteList.length; secondIndex += 1) {
      const second = paletteList[secondIndex];
      const right = prepared[secondIndex];

      if (left.ordered === right.ordered) {
        const exactFingerprint = left.ordered;
        const canonical = exactCanonicalByFingerprint.get(exactFingerprint) ?? first;
        exactCanonicalByFingerprint.set(exactFingerprint, canonical);
        if (canonical.id !== second.id) {
          exact.push(createDuplicatePair(canonical, second, 0, exactFingerprint));
        }
        exactDuplicateIds.add(second.id);
        coveredNearDuplicateIds.add(second.id);
        continue;
      }

      if (exactDuplicateIds.has(second.id)) {
        continue;
      }

      if (left.unordered === right.unordered) {
        orderInsensitive.push(createDuplicatePair(first, second, 0, left.unordered));
        coveredNearDuplicateIds.add(second.id);
        continue;
      }

      if (coveredNearDuplicateIds.has(first.id) || coveredNearDuplicateIds.has(second.id)) {
        continue;
      }

      const distance = paletteDistance(left.labs, right.labs);
      if (distance <= nearDuplicateDistance) {
        near.push(createDuplicatePair(first, second, distance));
        coveredNearDuplicateIds.add(second.id);
      }
    }
  }

  return { exact, orderInsensitive, near };
}

function hexToOklab(color: string): OklabColor {
  return rgbToOklab(hexToRgb(normalizePaletteColor(color)));
}

function averageNearestDistance(source: OklabColor[], target: OklabColor[]): number {
  let total = 0;
  for (const color of source) {
    let nearest = Infinity;
    for (const candidate of target) {
      nearest = Math.min(nearest, oklabDistance(color, candidate));
      if (nearest === 0) break;
    }
    total += nearest;
  }
  return total / source.length;
}

function createDuplicatePair(
  first: Palette,
  second: Palette,
  distance: number,
  fingerprint?: string
): PaletteDuplicatePair {
  return {
    ids: [first.id, second.id],
    palettes: [first, second],
    distance,
    fingerprint,
  };
}
