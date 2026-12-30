import type { Palette } from "./types";

export type FeaturedPaletteGroups = {
  journalPalettes: Palette[];
  singleCellPalettes: Palette[];
  colorblindSafePalettes: Palette[];
  heatmapPalettes: Palette[];
};

export function getFeaturedPaletteGroups(palettes: Palette[]): FeaturedPaletteGroups {
  return {
    journalPalettes: palettes.filter(p => p.tags.includes("journal-inspired") &&
      (p.tags.includes("volcano") || p.tags.includes("markers") || p.tags.includes("Kaplan-Meier"))),
    singleCellPalettes: palettes.filter(p => p.tags.includes("single-cell") || p.tags.includes("scRNA-seq")),
    colorblindSafePalettes: palettes.filter(p => p.colorblindSafe),
    heatmapPalettes: palettes.filter(p => p.category === "heatmap" || p.recommendedFor.includes("heatmap")),
  };
}

export function getPaletteCategoryCount(palettes: Palette[]): number {
  return new Set(palettes.map(p => p.category)).size;
}
