import type { PaletteSource } from "../types";

const palette = {
  name: "JAMA style · Outcome strata",
  description: "Label the strata directly and preserve row order in companion tables.",
  category: "categorical",
  colors: ["#00559D", "#A85E10", "#00655B"],
  recommendedFor: ["bar", "boxplot", "scatter"],
  tags: ["journal-inspired", "publication", "JAMA", "clinical", "strata", "outcomes"],
  background: "white",
  source: "Original SciPalette research expansion · JAMA-inspired figure design",
} satisfies PaletteSource;

export default palette;
