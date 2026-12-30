import { hexToRgb, rgbToOklch } from "./art2pal/color";
import { noteReference } from "./figure-notes";
import { paletteFeatures } from "./palette-clusters";
import { evaluatePaletteQuality, minimumMarkContrast, qualityLimits } from "./palette-quality";
import { paperFigures } from "./paper-figures";
import { referenceSheets } from "./reference-sheets";

export const mutedLimits = { mean: 0.078, peak: 0.09, saturation: 0.375 } as const;

function isMutedSwatch(hex: string) {
  const rgb = hexToRgb(hex);
  const hi = Math.max(rgb.r, rgb.g, rgb.b);
  const lo = Math.min(rgb.r, rgb.g, rgb.b);
  const saturation = hi === lo ? 0 : (hi - lo) / (255 - Math.abs(hi + lo - 255));
  return rgbToOklch(rgb).C <= mutedLimits.peak && saturation <= mutedLimits.saturation;
}

export const referencePath = "/research/figure-notes/collection/";

// References have their own provenance and exports. Keep them out of the catalog and package data.
function attributes({ name, colors }: { name: string; colors: string[] }) {
  const id = name.toLowerCase().replaceAll(" ", "-");
  const lowChroma = paletteFeatures(colors).chroma <= mutedLimits.mean;
  return { id, lowChroma, muted: lowChroma && colors.every(isMutedSwatch) };
}

const posts = referenceSheets.flatMap(sheet => {
  const source = noteReference(sheet);
  return sheet.sets.map(set => {
    const useDark = set.category === "categorical"
      && minimumMarkContrast(set.colors, "white").min < qualityLimits.markContrast;
    const background: "dark" | "white" = useDark ? "dark" : "white";
    const { id, lowChroma, muted } = attributes(set);
    return { id, ...set, background, lowChroma, muted, source, batch: sheet.batch, origin: sheet.origin };
  });
});

// A reference documents what appeared in print. Show any risks for small points on white
// while keeping the published colors intact.
const figures = paperFigures.flatMap(({ source, sets }) => sets.map(set => {
  const palette = { ...set, category: "categorical" as const, background: "white" as const };
  const report = evaluatePaletteQuality(palette);
  return {
    ...attributes(set), ...palette, source, batch: 3, origin: "paper" as const,
    quality: report.status, flags: report.checks.filter(c => !c.pass).map(c => c.key),
  };
}));

// Lead with different uses and scale types. All exports preserve the order on the page.
const featured = [
  "endometrial-cell-states", "frontal-cortex-atlas", "cd4-t-cells",
  "spatial-modules", "muscle-cell-types", "developing-brain-regions", "cd45-positive-cells",
  "mist-and-mauve", "graphite-and-teal", "silt", "olive-and-clay", "rain-and-lilac", "steel-coast",
  "brick-and-navy", "sea-glass", "blush-and-cornflower", "lake-and-copper", "dusty-rose", "iris",
];
const rank = (id: string) => featured.includes(id) ? featured.indexOf(id) : featured.length;
export const referencePalettes = [...figures, ...posts].sort((a, b) => b.batch - a.batch || rank(a.id) - rank(b.id));

// Both the interactive preview and the printable sheet follow the same row order.
export function swatchRows(colors: string[]) {
  const rows = Math.ceil(colors.length / 12);
  const perRow = Math.ceil(colors.length / rows);
  return Array.from({ length: rows }, (_, i) => colors.slice(i * perRow, (i + 1) * perRow));
}

export const referenceBatches = [...new Set(referencePalettes.map(p => p.batch))];
export const byBatch = (batch: number) => referencePalettes.filter(p => p.batch === batch);

export interface ReferenceExport {
  items: typeof referencePalettes;
  batch?: number;
}

export function referencePaths() {
  return [
    { params: { batch: undefined }, props: { items: referencePalettes } },
    ...referenceBatches.map(batch => ({
      params: { batch: "batch-" + batch },
      props: { items: byBatch(batch), batch },
    })),
  ];
}
