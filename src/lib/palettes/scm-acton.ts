import type { PaletteSource } from "../types";

const palette = {
  name: "Scientific colour maps · acton",
  description: "Compare nonnegative abundance across samples using a continuous violet to rose scale.",
  category: "heatmap",
  colors: ["#260D40", "#413362", "#595481", "#7E638E", "#A86690", "#CF789E", "#DDA1C2", "#E8CAE1", "#F0EAFA"],
  recommendedFor: ["heatmap", "scatter"],
  tags: ["scientific-colour-maps", "acton", "expression", "abundance"],
  background: "white",
  source: "Scientific colour maps 8.0 · Fabio Crameri · cmcrameri 1.9",
} satisfies PaletteSource;

export default palette;
