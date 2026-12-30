import type { PaletteSource } from "../types";

const palette = {
  name: "JCO style · Response strata",
  description: "Compare response strata with a shared legend in paired panels.",
  category: "categorical",
  colors: ["#106E77", "#A14229"],
  recommendedFor: ["boxplot", "bar", "scatter"],
  tags: ["journal-inspired", "publication", "JCO", "clinical", "cohorts", "oncology"],
  background: "white",
  source: "Original SciPalette research expansion · JCO-inspired figure design",
} satisfies PaletteSource;

export default palette;
