import type { PaletteSource } from "../types";

const palette = {
  name: "Protein shifts",
  description: "Use mint for decreases and orchid for increases on charcoal. Gray marks proteins that miss either cutoff.",
  category: "categorical",
  colors: ["#00E5B8", "#6B6B6B", "#E78DEB"],
  recommendedFor: ["volcano"],
  tags: ["figure-studies", "publication", "differential", "proteomics", "volcano", "logFC", "dark"],
  background: "dark",
  source: "Original SciPalette research expansion · Figure studies",
} satisfies PaletteSource;

export default palette;
