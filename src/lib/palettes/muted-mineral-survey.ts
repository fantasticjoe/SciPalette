import type { PaletteSource } from "../types";

const palette = {
  name: "Mineral survey",
  description: "Distinguish five sampling sites in a field survey. Keep the site order consistent between raw observations and box plots.",
  category: "categorical",
  colors: ["#321919", "#B08461", "#224444", "#9486B5", "#62683D"],
  recommendedFor: ["scatter", "boxplot"],
  tags: ["muted-journals", "low-chroma", "muted", "publication", "environment", "journal-inspired", "Science", "field", "geology", "sites", "transects"],
  background: "white",
  source: "Original SciPalette research expansion · Muted Journals · Science style",
} satisfies PaletteSource;

export default palette;
