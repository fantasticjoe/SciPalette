import type { PaletteSource } from "../types";

const palette = {
  name: "Immune census",
  description: "Distinguish eight immune populations on white. Use centered cluster labels and keep rare populations opaque.",
  category: "categorical",
  colors: ["#231466", "#099F7F", "#A43D31", "#005689", "#C27E21", "#660C41", "#7C75CD", "#004400"],
  recommendedFor: ["umap"],
  tags: ["figure-studies", "publication", "single-cell", "journal-inspired", "Science", "cell-types", "scRNA-seq", "clusters", "immune"],
  background: "white",
  source: "Original SciPalette research expansion · Figure studies · Science style",
} satisfies PaletteSource;

export default palette;
