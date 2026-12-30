import type { PaletteSource } from "../types";

const palette = {
  name: "Cortical layers",
  description: "Use six colors for discrete layer identities. Pair each color with a layer number in the legend and on the embedding.",
  category: "categorical",
  colors: ["#3C1F3C", "#6292B1", "#5B582E", "#BC7C86", "#142714", "#8E894F"],
  recommendedFor: ["umap"],
  tags: ["muted-journals", "low-chroma", "muted", "publication", "single-cell", "journal-inspired", "Science", "scRNA-seq", "clusters", "cell-types", "cortex"],
  background: "white",
  source: "Original SciPalette research expansion · Muted Journals · Science style",
} satisfies PaletteSource;

export default palette;
