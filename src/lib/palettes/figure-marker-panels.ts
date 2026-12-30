import type { PaletteSource } from "../types";

const palette = {
  name: "Marker panels",
  description: "Compare marker levels across four sample groups. Keep the groups in the same left-to-right order across markers.",
  category: "categorical",
  colors: ["#003F0D", "#A86493", "#88450D", "#008BC0"],
  recommendedFor: ["boxplot", "bar"],
  tags: ["figure-studies", "publication", "expression", "journal-inspired", "Cell", "abundance", "markers", "groups"],
  background: "white",
  source: "Original SciPalette research expansion · Figure studies · Cell style",
} satisfies PaletteSource;

export default palette;
