import type { PaletteSource } from "../types";

const palette = {
  name: "JAMA style · Subgroup estimates",
  description: "Give each subgroup a stable hue across confidence intervals and companion panels.",
  category: "categorical",
  colors: ["#202F3B", "#DB9F41", "#429AAC", "#A6414B"],
  recommendedFor: ["scatter", "boxplot"],
  tags: ["journal-inspired", "publication", "JAMA", "clinical", "forest-plot", "groups"],
  background: "white",
  source: "Original SciPalette research expansion · JAMA-inspired figure design",
} satisfies PaletteSource;

export default palette;
