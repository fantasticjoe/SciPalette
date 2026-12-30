import type { PaletteSource } from "../types";

const palette = {
  name: "Lineage atlas",
  description: "Label six cell lineages on a UMAP. Reuse this order in the cell composition chart beside it.",
  category: "categorical",
  colors: ["#00397F", "#C57B23", "#006B2E", "#814288", "#670503", "#0095C8"],
  recommendedFor: ["umap", "bar"],
  tags: ["figure-studies", "publication", "single-cell", "journal-inspired", "Cell", "cell-types", "scRNA-seq", "clusters"],
  background: "white",
  source: "Original SciPalette research expansion · Figure studies · Cell style",
} satisfies PaletteSource;

export default palette;
