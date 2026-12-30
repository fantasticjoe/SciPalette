import type { PaletteSource } from "../types";

const palette = {
  name: "Scientific colour maps · imola",
  description: "Compare local density across a spatial grid using a single continuous scale.",
  category: "sequential",
  colors: ["#1A33B3", "#2549A8", "#305E9D", "#3F718E", "#54867F", "#70A377", "#91C36F", "#BDE667", "#FFFF66"],
  recommendedFor: ["scatter", "heatmap"],
  tags: ["scientific-colour-maps", "imola", "spatial", "environment", "density"],
  background: "white",
  source: "Scientific colour maps 8.0 · Fabio Crameri · cmcrameri 1.9",
} satisfies PaletteSource;

export default palette;
