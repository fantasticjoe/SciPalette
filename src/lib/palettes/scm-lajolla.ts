import type { PaletteSource } from "../types";

const palette = {
  name: "Scientific colour maps · lajolla",
  description: "Display increasing image intensity with a near-black to pale yellow sequence.",
  category: "sequential",
  colors: ["#191900", "#372411", "#67342A", "#A64644", "#D9604E", "#E58751", "#ECAC54", "#F7D971", "#FFFECB"],
  recommendedFor: ["heatmap", "scatter"],
  tags: ["scientific-colour-maps", "lajolla", "imaging", "intensity"],
  background: "white",
  source: "Scientific colour maps 8.0 · Fabio Crameri · cmcrameri 1.9",
} satisfies PaletteSource;

export default palette;
