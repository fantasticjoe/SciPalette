import type { PaletteSource } from "../types";

const palette = {
  name: "Scientific colour maps · lisbon",
  description: "Compare signed spatial associations with a dark zero and contrasting bright tails.",
  category: "diverging",
  colors: ["#E6E5FF", "#90A7CC", "#416A97", "#16334F", "#171919", "#433F28", "#7F784C", "#C1BA87", "#FFFFD9"],
  recommendedFor: ["heatmap", "scatter"],
  tags: ["scientific-colour-maps", "lisbon", "association", "imaging"],
  background: "dark",
  source: "Scientific colour maps 8.0 · Fabio Crameri · cmcrameri 1.9",
} satisfies PaletteSource;

export default palette;
