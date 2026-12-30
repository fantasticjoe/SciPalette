import type { PaletteSource } from "../types";

const palette = {
  name: "Centered expression",
  description: "Show standardized expression below the mean in olive and above it in blue. Keep zero at the gray center and use symmetric limits.",
  category: "heatmap",
  colors: ["#534E00", "#667A00", "#8AA648", "#B9CA9C", "#ECECEC", "#AAC7E4", "#6BA0D6", "#4375B6", "#34498A"],
  recommendedFor: ["heatmap"],
  tags: ["figure-studies", "publication", "expression", "z-score", "residuals"],
  background: "white",
  source: "Original SciPalette research expansion · Figure studies",
} satisfies PaletteSource;

export default palette;
