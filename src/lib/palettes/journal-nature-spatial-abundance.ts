import type { PaletteSource } from "../types";

const palette = {
  name: "Nature style · Spatial abundance",
  description: "Map increasing abundance across tissue spots on a light canvas.",
  category: "sequential",
  colors: ["#FAF9E8", "#D9EFC1", "#A2D79D", "#6EBF87", "#38A179", "#0E7C66", "#135557", "#132E3F"],
  recommendedFor: ["scatter", "heatmap", "umap"],
  tags: ["journal-inspired", "publication", "Nature", "spatial", "expression", "abundance"],
  background: "white",
  source: "Original SciPalette research expansion · Nature-inspired figure design",
} satisfies PaletteSource;

export default palette;
