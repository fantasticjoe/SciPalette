import type { PaletteSource } from "../types";

const palette = {
  name: "Estuary habitats",
  description: "Use six colors for habitat classes. Match class codes and their order between abundance charts and map legends.",
  category: "categorical",
  colors: ["#132613", "#B7806F", "#2C2C58", "#456C86", "#592C2C", "#8688BD"],
  recommendedFor: ["bar"],
  tags: ["muted-journals", "low-chroma", "muted", "publication", "environment", "journal-inspired", "Nature", "habitats", "ecology", "land-cover"],
  background: "white",
  source: "Original SciPalette research expansion · Muted Journals · Nature style",
} satisfies PaletteSource;

export default palette;
