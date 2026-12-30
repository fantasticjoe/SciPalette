import type { PaletteSource } from "../types";

const palette = {
  name: "Recruitment sites",
  description: "Track five study centers from enrollment through follow-up. Put site codes on bars to preserve identity in print.",
  category: "categorical",
  colors: ["#004E7E", "#D27065", "#0D1658", "#577B1C", "#975596"],
  recommendedFor: ["bar", "boxplot", "scatter"],
  tags: ["figure-studies", "publication", "clinical", "journal-inspired", "Nature", "sites", "multicenter", "cohorts"],
  background: "white",
  source: "Original SciPalette research expansion · Figure studies · Nature style",
} satisfies PaletteSource;

export default palette;
