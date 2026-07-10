import type { ColorblindAccessibilityReport } from "./color-vision";

export type PaletteCategory = "categorical" | "sequential" | "diverging" | "heatmap";

export type PlotType =
  | "bar"
  | "line"
  | "scatter"
  | "umap"
  | "heatmap"
  | "volcano"
  | "boxplot";

export type Palette = {
  id: string;
  name: string;
  description: string;
  category: PaletteCategory;
  colors: string[];
  recommendedFor: PlotType[];
  tags: string[];
  colorblindSafe: boolean;
  colorblindScore: number;
  colorblindReport: ColorblindAccessibilityReport;
  background: "white" | "light" | "dark";
  source?: string;
};

export type PaletteSource = Omit<Palette, "id" | "colorblindSafe" | "colorblindScore" | "colorblindReport">;

/**
 * The subset of palette data a browsing card renders. Server-rendered pages
 * pass this to card islands instead of the full Palette so the heavyweight
 * colorblind report is not serialized into the HTML.
 */
export type PaletteCardData = Pick<
  Palette,
  "id" | "name" | "description" | "category" | "colors" | "recommendedFor" | "colorblindSafe" | "colorblindScore" | "background"
> & {
  colorblindReport: Pick<ColorblindAccessibilityReport, "level">;
};
