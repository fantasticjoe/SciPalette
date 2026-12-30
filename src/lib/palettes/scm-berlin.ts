import type { PaletteSource } from "../types";

const palette = {
  name: "Scientific colour maps · berlin",
  description: "Use a dark midpoint for a signed difference image with bright extremes.",
  category: "diverging",
  colors: ["#9EB0FF", "#519FD3", "#286886", "#14303E", "#190C09", "#3F1201", "#7B321C", "#BC6D61", "#FFADAD"],
  recommendedFor: ["heatmap", "scatter"],
  tags: ["scientific-colour-maps", "berlin", "imaging", "differential"],
  background: "dark",
  source: "Scientific colour maps 8.0 · Fabio Crameri · cmcrameri 1.9",
} satisfies PaletteSource;

export default palette;
