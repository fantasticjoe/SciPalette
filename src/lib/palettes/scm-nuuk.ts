import type { PaletteSource } from "../types";

const palette = {
  name: "Scientific colour maps · nuuk",
  description: "Compare scalar fields on geographic grids without a categorical boundary.",
  category: "heatmap",
  colors: ["#05598C", "#2D6483", "#537785", "#7D8F91", "#A1A698", "#B5B591", "#C3C285", "#DCDB8A", "#FEFEB2"],
  recommendedFor: ["heatmap", "scatter"],
  tags: ["scientific-colour-maps", "nuuk", "environment", "spatial"],
  background: "white",
  source: "Scientific colour maps 8.0 · Fabio Crameri · cmcrameri 1.9",
} satisfies PaletteSource;

export default palette;
