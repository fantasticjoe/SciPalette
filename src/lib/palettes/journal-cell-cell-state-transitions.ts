import type { PaletteSource } from "../types";

const palette = {
  name: "Cell style · Cell state transitions",
  description: "Keep cell-state labels stable when an embedding is split across visits.",
  category: "categorical",
  colors: ["#003D75", "#D5777B", "#00897F", "#782C8F"],
  recommendedFor: ["umap", "scatter", "line"],
  tags: ["journal-inspired", "publication", "Cell", "single-cell", "trajectories", "time-series"],
  background: "white",
  source: "Original SciPalette research expansion · Cell-inspired figure design",
} satisfies PaletteSource;

export default palette;
