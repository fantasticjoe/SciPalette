import type { PaletteSource } from "../types";

const palette = {
  name: "Scientific colour maps · broc",
  description: "Compare correlation coefficients with blue and olive endpoints and a neutral midpoint.",
  category: "diverging",
  colors: ["#2C1A4C", "#294B7D", "#5B82A9", "#A5BBD0", "#EBEEEC", "#D4D4AA", "#9B9B62", "#5D5D2D", "#262600"],
  recommendedFor: ["heatmap", "scatter"],
  tags: ["scientific-colour-maps", "broc", "association", "correlation"],
  background: "white",
  source: "Scientific colour maps 8.0 · Fabio Crameri · cmcrameri 1.9",
} satisfies PaletteSource;

export default palette;
