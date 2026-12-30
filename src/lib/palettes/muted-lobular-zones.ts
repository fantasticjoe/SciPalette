import type { PaletteSource } from "../types";

const palette = {
  name: "Lobular zones",
  description: "Mark five anatomical zones on a white backing. Use short labels in small regions and carry them into the legend.",
  category: "categorical",
  colors: ["#2E4E29", "#9D83B4", "#2C162C", "#4B7493", "#AB7B56"],
  recommendedFor: ["umap"],
  tags: ["muted-journals", "low-chroma", "muted", "publication", "spatial", "journal-inspired", "Cell", "regions", "histology", "tissue"],
  background: "white",
  source: "Original SciPalette research expansion · Muted Journals · Cell style",
} satisfies PaletteSource;

export default palette;
