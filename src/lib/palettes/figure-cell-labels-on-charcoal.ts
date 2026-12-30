import type { PaletteSource } from "../types";

const palette = {
  name: "Cell labels on charcoal",
  description: "Show nine cell types on a dark embedding. Label each cluster directly and keep the same dark background when exporting.",
  category: "categorical",
  colors: ["#00D7FF", "#C64F6F", "#FFDC5E", "#6360BC", "#63992E", "#FE9EDC", "#019ABB", "#F6984C", "#88FCBC"],
  recommendedFor: ["umap"],
  tags: ["figure-studies", "publication", "single-cell", "cell-types", "scRNA-seq", "clusters", "dark"],
  background: "dark",
  source: "Original SciPalette research expansion · Figure studies",
} satisfies PaletteSource;

export default palette;
