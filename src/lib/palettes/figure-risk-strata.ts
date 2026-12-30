import type { PaletteSource } from "../types";

const palette = {
  name: "Risk strata",
  description: "Use three step curves with distinct gray levels. Label the final plateau of each stratum directly.",
  category: "categorical",
  colors: ["#002445", "#454181", "#BE7B54"],
  recommendedFor: ["line"],
  tags: ["figure-studies", "publication", "survival", "print", "clinical", "Kaplan-Meier", "strata"],
  background: "white",
  source: "Original SciPalette research expansion · Figure studies",
} satisfies PaletteSource;

export default palette;
