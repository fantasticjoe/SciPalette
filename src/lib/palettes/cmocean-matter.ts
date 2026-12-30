import type { PaletteSource } from "../types";

const palette = {
  name: "cmocean · matter",
  description: "Map relative abundance using a shared scale from pale yellow to deep violet.",
  category: "sequential",
  colors: ["#FEEDB0", "#F9C187", "#F29567", "#E66A54", "#CE4356", "#AC2A60", "#841C63", "#591757", "#2F0F3E"],
  recommendedFor: ["heatmap", "scatter"],
  tags: ["cmocean", "matter", "expression", "spatial", "matter"],
  background: "white",
  source: "cmocean 4.0.3 · Kristen M. Thyng",
} satisfies PaletteSource;

export default palette;
