import type { PaletteSource } from "../types";

const palette = {
  name: "Marrow lineages",
  description: "Map four broad lineages in a marrow atlas. Match labels and colors between the embedding and the composition chart.",
  category: "categorical",
  colors: ["#1A321A", "#B37D97", "#42547A", "#827847"],
  recommendedFor: ["umap", "bar"],
  tags: ["muted-journals", "low-chroma", "muted", "publication", "single-cell", "journal-inspired", "Cell", "scRNA-seq", "clusters", "hematopoiesis", "cell-types"],
  background: "white",
  source: "Original SciPalette research expansion · Muted Journals · Cell style",
} satisfies PaletteSource;

export default palette;
