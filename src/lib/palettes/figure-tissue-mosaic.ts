import type { PaletteSource } from "../types";

const palette = {
  name: "Tissue mosaic",
  description: "Identify five tissue regions in a section and its embedding. Use an untextured white backing behind small spots.",
  category: "categorical",
  colors: ["#00581B", "#C56A82", "#003066", "#998315", "#6C5EA9"],
  recommendedFor: ["umap", "scatter"],
  tags: ["figure-studies", "publication", "spatial", "journal-inspired", "Nature", "domains", "histology", "regions"],
  background: "white",
  source: "Original SciPalette research expansion · Figure studies · Nature style",
} satisfies PaletteSource;

export default palette;
