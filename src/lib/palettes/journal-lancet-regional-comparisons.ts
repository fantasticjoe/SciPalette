import type { PaletteSource } from "../types";

const palette = {
  name: "Lancet style · Regional comparisons",
  description: "Keep each region’s color and line pattern fixed across age strata.",
  category: "categorical",
  colors: ["#00355E", "#C65B3B", "#756CBC", "#009D8A"],
  recommendedFor: ["line", "scatter", "bar"],
  tags: ["journal-inspired", "publication", "Lancet", "clinical", "spatial", "population"],
  background: "white",
  source: "Original SciPalette research expansion · Lancet-inspired figure design",
} satisfies PaletteSource;

export default palette;
