import type { PaletteSource } from "../types";

const palette = {
  name: "Loess profile",
  description: "Map increasing sediment concentration from pale sand through ochre to plum. Use a common range across survey dates.",
  category: "sequential",
  colors: ["#F0EAE7", "#DEC9BC", "#C9AA8F", "#AF905B", "#9A714E", "#875352", "#6B3847", "#492534", "#291420"],
  recommendedFor: ["heatmap"],
  tags: ["muted-journals", "low-chroma", "muted", "publication", "environment", "journal-inspired", "Nature", "climate", "ecology", "concentration"],
  background: "white",
  source: "Original SciPalette research expansion · Muted Journals · Nature style",
} satisfies PaletteSource;

export default palette;
