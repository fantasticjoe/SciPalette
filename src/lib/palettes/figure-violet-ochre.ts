import type { PaletteSource } from "../types";

const palette = {
  name: "Violet & ochre",
  description: "Use violet for the reference cohort and ochre for the comparison. Keep this order in paired panels and tables.",
  category: "categorical",
  colors: ["#411A5B", "#A67418"],
  recommendedFor: ["boxplot", "bar"],
  tags: ["figure-studies", "publication", "clinical", "print", "cohorts", "baseline", "follow-up"],
  background: "white",
  source: "Original SciPalette research expansion · Figure studies",
} satisfies PaletteSource;

export default palette;
