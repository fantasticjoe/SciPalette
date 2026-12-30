import type { PaletteSource } from "../types";

const palette = {
  name: "Glial atlas",
  description: "Compare five labeled cell populations. Place each name on its own cluster and keep the points opaque.",
  category: "categorical",
  colors: ["#2C3456", "#5B977A", "#97604E", "#A082B3", "#142814"],
  recommendedFor: ["umap"],
  tags: ["muted-journals", "low-chroma", "muted", "publication", "single-cell", "journal-inspired", "Nature", "scRNA-seq", "clusters", "cell-types", "glia"],
  background: "white",
  source: "Original SciPalette research expansion · Muted Journals · Nature style",
} satisfies PaletteSource;

export default palette;
