import type { PaletteSource } from "../types";

const palette = {
  name: "Scientific colour maps · hawaii",
  description: "Order locations along a continuous trajectory from the start to the end of pseudotime.",
  category: "sequential",
  colors: ["#8C0273", "#922E55", "#974E3E", "#9B6F28", "#9C961C", "#8ABC48", "#6CD48C", "#66E8D3", "#B3F2FD"],
  recommendedFor: ["umap", "scatter", "line"],
  tags: ["scientific-colour-maps", "hawaii", "time-series", "single-cell", "pseudotime"],
  background: "white",
  source: "Scientific colour maps 8.0 · Fabio Crameri · cmcrameri 1.9",
} satisfies PaletteSource;

export default palette;
