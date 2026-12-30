import type { PaletteSource } from "../types";

const palette = {
  name: "Spatial niches",
  description: "Mark seven spatial neighborhoods against charcoal. Keep a short label inside each larger region.",
  category: "categorical",
  colors: ["#FFAB85", "#5086D0", "#B9FFC0", "#A65990", "#5DC8FF", "#AF8D1F", "#007B54"],
  recommendedFor: ["umap"],
  tags: ["figure-studies", "publication", "spatial", "niches", "tissue", "dark"],
  background: "dark",
  source: "Original SciPalette research expansion · Figure studies",
} satisfies PaletteSource;

export default palette;
