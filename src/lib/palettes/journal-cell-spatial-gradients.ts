import type { PaletteSource } from "../types";

const palette = {
  name: "Cell style · Spatial gradients",
  description: "Show local abundance with increasing darkness and one shared legend for all regions.",
  category: "sequential",
  colors: ["#DEF4EF", "#AFDAE0", "#80C0D1", "#4BA6C2", "#008BB2", "#0E6D98", "#204F7F", "#233266", "#1F154E"],
  recommendedFor: ["heatmap", "scatter", "umap"],
  tags: ["journal-inspired", "publication", "Cell", "spatial", "expression", "abundance"],
  background: "white",
  source: "Original SciPalette research expansion · Cell-inspired figure design",
} satisfies PaletteSource;

export default palette;
