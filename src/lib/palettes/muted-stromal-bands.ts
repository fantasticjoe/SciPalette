import type { PaletteSource } from "../types";

const palette = {
  name: "Stromal bands",
  description: "Compare four tissue domains on white. Keep each region label in the same position across aligned sections.",
  category: "categorical",
  colors: ["#1C1D38", "#8C7047", "#6C3736", "#8F86BC"],
  recommendedFor: ["umap", "scatter"],
  tags: ["muted-journals", "low-chroma", "muted", "publication", "spatial", "journal-inspired", "Nature", "domains", "histology", "stroma"],
  background: "white",
  source: "Original SciPalette research expansion · Muted Journals · Nature style",
} satisfies PaletteSource;

export default palette;
