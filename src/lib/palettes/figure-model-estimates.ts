import type { PaletteSource } from "../types";

const palette = {
  name: "Model estimates",
  description: "Distinguish unadjusted and adjusted estimates with brick and blue. Add open and filled symbols for black-and-white copies.",
  category: "categorical",
  colors: ["#5A1311", "#3E84B8"],
  recommendedFor: ["scatter", "boxplot"],
  tags: ["figure-studies", "publication", "association", "print", "journal-inspired", "NEJM", "coefficients", "models", "clinical"],
  background: "white",
  source: "Original SciPalette research expansion · Figure studies · NEJM style",
} satisfies PaletteSource;

export default palette;
