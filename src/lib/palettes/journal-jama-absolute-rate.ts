import type { PaletteSource } from "../types";

const palette = {
  name: "JAMA style · Absolute rate",
  description: "Use a shared sequential scale for nonnegative rates and show missing values separately.",
  category: "sequential",
  colors: ["#F9EDDD", "#F1CDB7", "#E7AD91", "#DC8D6C", "#CF6D45", "#AD5747", "#8D4146", "#6E2B42", "#51153C"],
  recommendedFor: ["heatmap", "bar", "scatter"],
  tags: ["journal-inspired", "publication", "JAMA", "clinical", "spatial", "epidemiology"],
  background: "white",
  source: "Original SciPalette research expansion · JAMA-inspired figure design",
} satisfies PaletteSource;

export default palette;
