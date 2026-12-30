import type { PaletteSource } from "../types";

const palette = {
  name: "Lancet style · Incidence by region",
  description: "Encode rates from low to high with a fixed legend across regional panels.",
  category: "sequential",
  colors: ["#FFFADE", "#FCEB9A", "#F9CB57", "#F59835", "#E65B24", "#C1242E", "#811839", "#440E35"],
  recommendedFor: ["heatmap", "bar", "scatter"],
  tags: ["journal-inspired", "publication", "Lancet", "environment", "clinical", "epidemiology"],
  background: "white",
  source: "Original SciPalette research expansion · Lancet-inspired figure design",
} satisfies PaletteSource;

export default palette;
