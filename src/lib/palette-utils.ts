import { Palette, PaletteCategory, PlotType } from "./types";
import { palettes } from "./palettes";
import { getPaletteSourceGroup } from "./attribution";
import { findPaletteDuplicates } from "./palette-deduplication";
import { hexToRgb as parseHexColor, oklabDistance, rgbToOklab } from "./art2pal/color";

const SIMILARITY_COLLAPSE_DISTANCE = 0.045;
let cachedRepresentativeIds: Set<string> | null = null;

/**
 * IDs of palettes that survive near-duplicate collapsing: for each cluster of
 * visually near-identical palettes, only the canonical one is kept. Computed
 * once (lazily) over the full library and cached, since it is O(n^2).
 */
export function getSimilarityRepresentativeIds(): Set<string> {
  if (cachedRepresentativeIds) return cachedRepresentativeIds;
  const { near } = findPaletteDuplicates(palettes, { nearDuplicateDistance: SIMILARITY_COLLAPSE_DISTANCE });
  const collapsed = new Set(near.map((pair) => pair.ids[1]));
  cachedRepresentativeIds = new Set(palettes.filter((palette) => !collapsed.has(palette.id)).map((palette) => palette.id));
  return cachedRepresentativeIds;
}

/** Perceptual (OKLab) distance from `queryHex` to the nearest color in a palette. */
export function getNearestColorDistance(colors: string[], queryHex: string): number {
  const query = rgbToOklab(parseHexColor(queryHex));
  let nearest = Number.POSITIVE_INFINITY;
  for (const color of colors) {
    const distance = oklabDistance(rgbToOklab(parseHexColor(color)), query);
    if (distance < nearest) nearest = distance;
  }
  return nearest;
}

/**
 * Keep palettes that contain a color within `threshold` OKLab distance of the
 * query color, sorted by closeness. Invalid hex input returns the list unchanged.
 */
export function searchPalettesByColor(list: Palette[], queryHex: string, threshold = 0.12): Palette[] {
  let query;
  try {
    query = rgbToOklab(parseHexColor(queryHex));
  } catch {
    return list;
  }

  return list
    .map((palette) => {
      let nearest = Number.POSITIVE_INFINITY;
      for (const color of palette.colors) {
        const distance = oklabDistance(rgbToOklab(parseHexColor(color)), query);
        if (distance < nearest) nearest = distance;
      }
      return { palette, distance: nearest };
    })
    .filter((entry) => entry.distance <= threshold)
    .sort((first, second) => first.distance - second.distance)
    .map((entry) => entry.palette);
}

export interface PaletteSimilarityScore {
  total: number;
  metadata: number;
  color: number;
  sharedTags: number;
  sharedPlotTypes: number;
}

export {
  hexToRgb,
  generatePythonCode,
  generateRCode,
  generateScanpyCode,
  generateSeuratCode,
  generateGraphPadCode,
  generateHexList,
} from "./palette-format";

export function filterPalettes(
  searchQuery: string,
  category: PaletteCategory | "all",
  plotType: PlotType | "all",
  colorblindOnly: boolean,
  colorCount: string,
  source: string = "all"
): Palette[] {
  let filtered = [...palettes];

  // Search filter
  if (searchQuery.trim()) {
    const query = searchQuery.toLowerCase();
    filtered = filtered.filter(
      p =>
        p.name.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query) ||
        (p.source?.toLowerCase().includes(query) ?? false) ||
        p.tags.some(tag => tag.toLowerCase().includes(query)) ||
        p.recommendedFor.some(plotType => plotType.toLowerCase().includes(query))
    );
  }

  // Source / collection filter
  if (source !== "all") {
    filtered = filtered.filter(p => getPaletteSourceGroup(p.source) === source);
  }

  // Category filter
  if (category !== "all") {
    filtered = filtered.filter(p => p.category === category);
  }

  // Plot type filter
  if (plotType !== "all") {
    filtered = filtered.filter(p => p.recommendedFor.includes(plotType));
  }

  // Colorblind filter
  if (colorblindOnly) {
    filtered = filtered.filter(p => p.colorblindSafe);
  }

  // Color count filter
  if (colorCount !== "all") {
    filtered = filtered.filter(p => {
      const count = p.colors.length;
      if (p.category === "categorical") {
        switch (colorCount) {
          case "2-4":
            return count >= 2;
          case "5-8":
            return count >= 5;
          case "9-12":
            return count >= 9;
          case "12+":
            return count >= 12;
          default:
            return true;
        }
      }

      switch (colorCount) {
        case "2-4":
          return count >= 2 && count <= 4;
        case "5-8":
          return count >= 5 && count <= 8;
        case "9-12":
          return count >= 9 && count <= 12;
        case "12+":
          return count >= 12;
        default:
          return true;
      }
    });
  }

  return filtered;
}

export function getRandomPalette(): Palette {
  return palettes[Math.floor(Math.random() * palettes.length)];
}

export function getPaletteSimilarityScore(target: Palette, candidate: Palette): PaletteSimilarityScore {
  const sharedTags = candidate.tags.filter(tag => target.tags.includes(tag)).length;
  const sharedPlotTypes = candidate.recommendedFor.filter(plotType => target.recommendedFor.includes(plotType)).length;
  const metadata =
    (candidate.category === target.category ? 3 : 0) +
    (candidate.colorblindSafe === target.colorblindSafe ? 1 : 0) +
    sharedTags * 2 +
    sharedPlotTypes * 2;
  const color = getPaletteColorSimilarity(target.colors, candidate.colors);

  return {
    total: metadata + color * 5,
    metadata,
    color,
    sharedTags,
    sharedPlotTypes,
  };
}

export function getSimilarPalettes(palette: Palette, limit: number = 4): Palette[] {
  const similar = palettes
    .filter(p => p.id !== palette.id)
    .map(p => {
      const score = getPaletteSimilarityScore(palette, p);
      return { palette: p, score };
    })
    .sort(
      (a, b) =>
        b.score.total - a.score.total ||
        b.score.metadata - a.score.metadata ||
        b.score.color - a.score.color ||
        a.palette.name.localeCompare(b.palette.name)
    )
    .slice(0, limit)
    .map(item => item.palette);

  return similar;
}

/**
 * Rank library palettes by perceptual color similarity to an arbitrary set of
 * colors (e.g. hex codes pasted into the Palette Checker). Returns the closest
 * palettes with a 0–1 similarity score, best first.
 */
export function findClosestPalettesByColors(colors: string[], limit = 6): { palette: Palette; similarity: number }[] {
  if (colors.length === 0) {
    return [];
  }

  return palettes
    .map((palette) => ({ palette, similarity: getPaletteColorSimilarity(colors, palette.colors) }))
    .sort((a, b) => b.similarity - a.similarity || a.palette.name.localeCompare(b.palette.name))
    .slice(0, limit);
}

function getPaletteColorSimilarity(first: string[], second: string[]): number {
  const firstLabs = first.map(hexToOklabOrNull).filter((color): color is NonNullable<typeof color> => color !== null);
  const secondLabs = second.map(hexToOklabOrNull).filter((color): color is NonNullable<typeof color> => color !== null);

  if (firstLabs.length === 0 || secondLabs.length === 0) {
    return 0;
  }

  const distance = (averageNearestDistance(firstLabs, secondLabs) + averageNearestDistance(secondLabs, firstLabs)) / 2;
  return Math.max(0, 1 - distance / 0.45);
}

function averageNearestDistance(
  source: ReturnType<typeof rgbToOklab>[],
  target: ReturnType<typeof rgbToOklab>[]
): number {
  const total = source.reduce((sum, color) => {
    const nearest = Math.min(...target.map(candidate => oklabDistance(color, candidate)));
    return sum + nearest;
  }, 0);

  return total / source.length;
}

function hexToOklabOrNull(hex: string): ReturnType<typeof rgbToOklab> | null {
  try {
    return rgbToOklab(parseHexColor(hex));
  } catch {
    return null;
  }
}
