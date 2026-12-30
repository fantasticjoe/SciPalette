import type { PaletteSource } from "../types";

const palette = {
  name: "Porcelain depth",
  description: "Map increasing tissue density from pale blue through teal to dark moss. Keep the same limits across sections.",
  category: "heatmap",
  colors: ["#F5F9FA", "#D2D9E9", "#AABCD6", "#76A7B8", "#469192", "#3A7662", "#34593A", "#283C23", "#1B2110"],
  recommendedFor: ["heatmap"],
  tags: ["muted-journals", "low-chroma", "muted", "publication", "spatial", "journal-inspired", "Cell", "density", "gradients", "tissue"],
  background: "white",
  source: "Original SciPalette research expansion · Muted Journals · Cell style",
} satisfies PaletteSource;

export default palette;
