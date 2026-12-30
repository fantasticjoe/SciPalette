import type { PaletteSource } from "../types";

const palette = {
  name: "Lancet style · Risk difference",
  description: "Compare signed risk differences with zero as the reference and label the direction.",
  category: "diverging",
  colors: ["#132644", "#224876", "#5984AC", "#ACC8D8", "#F7F7F7", "#F0C4D8", "#E47DA7", "#B33065", "#6E163D"],
  recommendedFor: ["heatmap", "scatter"],
  tags: ["journal-inspired", "publication", "Lancet", "clinical", "differential", "effect-size"],
  background: "white",
  source: "Original SciPalette research expansion · Lancet-inspired figure design",
} satisfies PaletteSource;

export default palette;
