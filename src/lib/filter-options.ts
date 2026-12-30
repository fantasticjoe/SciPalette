import type { Palette, PaletteCategory, PlotType } from "./types";

export { sourceFilterOptions as sourceOptions } from "./attribution";

export const categoryOptions: { value: PaletteCategory | "all"; label: string }[] = [
  { value: "all", label: "All categories" },
  { value: "categorical", label: "Categorical" },
  { value: "sequential", label: "Sequential" },
  { value: "diverging", label: "Diverging" },
  { value: "heatmap", label: "Heatmap" },
];

export const plotTypeOptions: { value: PlotType | "all"; label: string }[] = [
  { value: "all", label: "All plots" },
  { value: "bar", label: "Bar plot" },
  { value: "line", label: "Line plot" },
  { value: "scatter", label: "Scatter plot" },
  { value: "umap", label: "UMAP" },
  { value: "heatmap", label: "Heatmap" },
  { value: "volcano", label: "Volcano plot" },
  { value: "boxplot", label: "Box plot" },
];

export const colorCountOptions = [
  { value: "all", label: "All counts" },
  { value: "2-4", label: "2-4+ categorical colors" },
  { value: "5-8", label: "5-8+ categorical colors" },
  { value: "9-12", label: "9-12+ categorical colors" },
  { value: "12+", label: "12+ colors" },
] as const;

export type ColorCountOption = (typeof colorCountOptions)[number]["value"];

const countRanges: Record<Exclude<ColorCountOption, "all">, [number, number]> = {
  "2-4": [2, 4],
  "5-8": [5, 8],
  "9-12": [9, 12],
  "12+": [12, Infinity],
};

export function paletteCapacity({ category, colors }: Pick<Palette, "category" | "colors">): number {
  return category === "categorical" ? new Set(colors.map(c => c.toUpperCase())).size : colors.length;
}

/** Categorical colors can be selected from a larger set. Ramps use the full range. */
export function matchesColorCount(count: number, range: ColorCountOption, category: PaletteCategory): boolean {
  if (range === "all") return true;
  const [min, max] = countRanges[range];
  return count >= min && (category === "categorical" || count <= max);
}
