import type { PaletteSource } from "../types";

const palette = {
  name: "Signal intensity",
  description: "Map signal strength from midnight blue through teal to pale peach. Use the same intensity limits across fields of view.",
  category: "sequential",
  colors: ["#0A1023", "#0D2A44", "#054666", "#006680", "#0C868B", "#5B9E7D", "#96B368", "#CEC57E", "#FFD2AF"],
  recommendedFor: ["heatmap"],
  tags: ["figure-studies", "publication", "imaging", "microscopy", "intensity", "fluorescence", "dark"],
  background: "dark",
  source: "Original SciPalette research expansion · Figure studies",
} satisfies PaletteSource;

export default palette;
