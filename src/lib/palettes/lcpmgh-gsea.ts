import type { PaletteSource } from "../types";

const palette = {
  name: "GSEA",
  description: "Blue to red palette from GSEA GenePattern via ggsci for comparing expression values across samples.",
  category: "categorical",
  colors: ["#4500AC", "#2600D1", "#6B58EE", "#8787FF", "#C6C0FF", "#D4D4FF", "#FFBFE5", "#FF8888", "#FF707F", "#FF5959", "#EE3F3F", "#D60C00"],
  recommendedFor: ["bar", "line", "scatter", "boxplot", "umap"],
  tags: ["publication", "categorical", "multi-group", "lcpmgh", "expression", "enrichment"],
  background: "white",
  source: "ggsci R package — lcpmgh/colors"
} satisfies PaletteSource;

export default palette;
