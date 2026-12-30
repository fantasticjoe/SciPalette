import type { PaletteSource } from "../types";

const palette = {
  name: "Scientific colour maps · oslo",
  description: "Use a dark background and a bright high end to display a single intensity channel.",
  category: "sequential",
  colors: ["#010101", "#0E1E2E", "#15395B", "#26578C", "#507BBC", "#7B98CA", "#A2B0CA", "#CED1D7", "#FFFFFF"],
  recommendedFor: ["heatmap", "scatter"],
  tags: ["scientific-colour-maps", "oslo", "imaging", "microscopy"],
  background: "dark",
  source: "Scientific colour maps 8.0 · Fabio Crameri · cmcrameri 1.9",
} satisfies PaletteSource;

export default palette;
