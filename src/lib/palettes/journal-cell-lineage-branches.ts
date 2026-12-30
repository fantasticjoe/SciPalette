import type { PaletteSource } from "../types";

const palette = {
  name: "Cell style · Lineage branches",
  description: "Assign one hue to each lineage and retain the labels on matching trajectories.",
  category: "categorical",
  colors: ["#513786", "#DC6085", "#21789E", "#84B865", "#E29932", "#953D33"],
  recommendedFor: ["umap", "line", "scatter"],
  tags: ["journal-inspired", "publication", "Cell", "single-cell", "trajectories", "time-series"],
  background: "white",
  source: "Original SciPalette research expansion · Cell-inspired figure design",
} satisfies PaletteSource;

export default palette;
