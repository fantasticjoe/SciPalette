import type { PaletteSource } from "../types";

const palette = {
  name: "Lancet style · Treatment outcomes",
  description: "Separate outcome categories across subgroups and annotate absolute counts.",
  category: "categorical",
  colors: ["#00396A", "#E27645", "#84B9B5", "#724887"],
  recommendedFor: ["bar", "boxplot", "scatter"],
  tags: ["journal-inspired", "publication", "Lancet", "clinical", "outcomes", "risk"],
  background: "white",
  source: "Original SciPalette research expansion · Lancet-inspired figure design",
} satisfies PaletteSource;

export default palette;
