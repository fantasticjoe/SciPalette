import type { PaletteSource } from "../types";

const palette = {
  name: "Plum & camel",
  description: "Use ink for the control arm and plum and camel for two interventions. Keep this order in the legend and outcome table.",
  category: "categorical",
  colors: ["#1C2638", "#5C3C56", "#A38964"],
  recommendedFor: ["bar", "boxplot"],
  tags: ["muted-journals", "low-chroma", "muted", "publication", "clinical", "journal-inspired", "Lancet", "print", "trial", "groups", "interventions"],
  background: "white",
  source: "Original SciPalette research expansion · Muted Journals · Lancet style",
} satisfies PaletteSource;

export default palette;
