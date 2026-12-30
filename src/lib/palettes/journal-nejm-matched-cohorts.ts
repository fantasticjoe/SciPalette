import type { PaletteSource } from "../types";

const palette = {
  name: "NEJM style · Matched cohorts",
  description: "Carry the same two cohort colors from a matching diagram into the endpoint plot.",
  category: "categorical",
  colors: ["#003B63", "#A1425E"],
  recommendedFor: ["bar", "scatter", "boxplot"],
  tags: ["journal-inspired", "publication", "NEJM", "clinical", "matched", "cohorts"],
  background: "white",
  source: "Original SciPalette research expansion · NEJM-inspired figure design",
} satisfies PaletteSource;

export default palette;
