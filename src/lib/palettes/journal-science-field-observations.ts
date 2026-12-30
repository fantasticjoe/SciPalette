import type { PaletteSource } from "../types";

const palette = {
  name: "Science style · Field observations",
  description: "Distinguish sampling regions on maps and carry the same keys into summary plots.",
  category: "categorical",
  colors: ["#613683", "#198C85", "#D67D20", "#323C4D", "#B0C348"],
  recommendedFor: ["scatter", "bar", "boxplot"],
  tags: ["journal-inspired", "publication", "Science", "environment", "ecology", "survey"],
  background: "white",
  source: "Original SciPalette research expansion · Science-inspired figure design",
} satisfies PaletteSource;

export default palette;
