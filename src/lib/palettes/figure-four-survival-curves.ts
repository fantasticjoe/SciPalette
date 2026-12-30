import type { PaletteSource } from "../types";

const palette = {
  name: "Four survival curves",
  description: "Carry four cohort colors into the risk table. Use solid, dashed, dotted and dash-dot lines where curves overlap.",
  category: "categorical",
  colors: ["#003274", "#B07E00", "#86355F", "#008BA9"],
  recommendedFor: ["line"],
  tags: ["figure-studies", "publication", "survival", "journal-inspired", "JCO", "clinical", "Kaplan-Meier", "oncology", "groups"],
  background: "white",
  source: "Original SciPalette research expansion · Figure studies · JCO style",
} satisfies PaletteSource;

export default palette;
