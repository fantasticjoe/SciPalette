import type { PaletteSource } from "../types";

const palette = {
  name: "Petroff cycle 6",
  description: "Set six series in the published cycle order. Pair lines with distinct markers when curves overlap.",
  category: "categorical",
  colors: ["#5790FC", "#F89C20", "#E42536", "#964A8B", "#9C9CA1", "#7A21DD"],
  recommendedFor: ["line", "scatter", "bar"],
  tags: ["petroff", "publication", "time-series", "trajectories"],
  background: "white",
  source: "Petroff · Accessible Color Sequences for Data Visualization",
} satisfies PaletteSource;

export default palette;
