import type { PaletteSource } from "../types";

const palette = {
  name: "BMJ style · Paired observations",
  description: "Connect baseline and follow-up measurements with neutral lines between colored points.",
  category: "categorical",
  colors: ["#471368", "#4BAAAD"],
  recommendedFor: ["line", "scatter", "boxplot"],
  tags: ["journal-inspired", "publication", "BMJ", "clinical", "time-series", "paired"],
  background: "white",
  source: "Original SciPalette research expansion · BMJ-inspired figure design",
} satisfies PaletteSource;

export default palette;
