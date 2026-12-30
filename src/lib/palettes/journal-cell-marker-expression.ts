import type { PaletteSource } from "../types";

const palette = {
  name: "Cell style · Marker expression",
  description: "Show low to high marker intensity with a violet sequence shared across panels.",
  category: "heatmap",
  colors: ["#FAF6FA", "#EFDCEC", "#E6AED0", "#D77AB2", "#C4468D", "#98296F", "#661855", "#310F35"],
  recommendedFor: ["heatmap", "umap", "scatter"],
  tags: ["journal-inspired", "publication", "Cell", "expression", "single-cell", "markers"],
  background: "white",
  source: "Original SciPalette research expansion · Cell-inspired figure design",
} satisfies PaletteSource;

export default palette;
