import type { PaletteSource } from "../types";

const palette = {
  name: "NEJM style · Trial arms",
  description: "Compare three trial groups and reuse the same colors for individual observations.",
  category: "categorical",
  colors: ["#10293C", "#EDB04B", "#286C75"],
  recommendedFor: ["bar", "boxplot", "scatter"],
  tags: ["journal-inspired", "publication", "NEJM", "clinical", "cohorts", "trial"],
  background: "white",
  source: "Original SciPalette research expansion · NEJM-inspired figure design",
} satisfies PaletteSource;

export default palette;
