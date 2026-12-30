import type { Palette, PaletteCategory, PlotType } from "./types";
import { matchesResearchFilters, type ResearchFilters } from "./research";
import { matchesColorCount, paletteCapacity, type ColorCountOption } from "./filter-options";
import { palettes } from "./palettes";
import { getPaletteSourceGroup } from "./attribution";
import { findPaletteDuplicates, paletteDistance } from "./palette-deduplication";
import { hexToRgb as parseHexColor, oklabDistance, rgbToOklab, type OklabColor } from "./art2pal/color";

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
  return nearestDistance(colors, rgbToOklab(parseHexColor(queryHex)));
}

function nearestDistance(colors: string[], query: OklabColor): number {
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
    .map(palette => ({ palette, distance: nearestDistance(palette.colors, query) }))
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
  colorCount: ColorCountOption,
  source: string = "all",
  research: ResearchFilters = {}
): Palette[] {
  let filtered = palettes.filter(p => matchesResearchFilters(p, research));

  // Search filter
  if (searchQuery.trim()) {
    const query = searchQuery.trim().toLowerCase();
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

  if (colorCount !== "all") {
    filtered = filtered.filter(p => matchesColorCount(paletteCapacity(p), colorCount, p.category));
  }

  // Only compute vision reports for palettes that passed the cheaper filters.
  if (colorblindOnly) filtered = filtered.filter(p => p.colorblindSafe);
  if (research.journalOnly) {
    filtered.sort((a, b) => Number(b.tags.includes("journal-inspired")) - Number(a.tags.includes("journal-inspired")));
  }

  return filtered;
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
export function findClosestPalettesByColors(colors: string[], limit = 6, category?: PaletteCategory): { palette: Palette; similarity: number }[] {
  if (colors.length === 0) {
    return [];
  }

  const input = toLabs(colors);
  return palettes
    .filter(palette => !category || palette.category === category)
    .map((palette) => ({ palette, similarity: colorSimilarity(input, palette.colors) }))
    .sort((a, b) => b.similarity - a.similarity || a.palette.name.localeCompare(b.palette.name))
    .slice(0, limit);
}

// Only cache immutable catalog colors. Pasted input can change on every keystroke.
let catalogLabs: Map<string[], OklabColor[]> | undefined;

function toLabs(colors: string[]): OklabColor[] {
  const labs: OklabColor[] = [];
  for (const color of colors) {
    try {
      labs.push(rgbToOklab(parseHexColor(color)));
    } catch {
      // Ignore invalid entries in user-provided lists.
    }
  }
  return labs;
}

function getPaletteColorSimilarity(first: string[], second: string[]): number {
  return colorSimilarity(catalogLabs?.get(first) ?? toLabs(first), second);
}

function colorSimilarity(first: OklabColor[], second: string[]): number {
  catalogLabs ??= new Map(palettes.map(({ colors }) => [colors, toLabs(colors)]));
  const distance = paletteDistance(first, catalogLabs.get(second) ?? toLabs(second));
  return Math.max(0, 1 - distance / 0.45);
}
