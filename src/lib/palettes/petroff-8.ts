import type { PaletteSource } from "../types";

const palette = {
  name: "Petroff cycle 8",
  description: "Color eight populations across an embedding and its companion bar chart. Keep the same order in both legends.",
  category: "categorical",
  colors: ["#1845FB", "#FF5E02", "#C91F16", "#C849A9", "#ADAD7D", "#86C8DD", "#578DFF", "#656364"],
  recommendedFor: ["umap", "scatter", "bar"],
  tags: ["petroff", "publication", "single-cell", "clusters"],
  background: "white",
  source: "Petroff · Accessible Color Sequences for Data Visualization",
} satisfies PaletteSource;

export default palette;
