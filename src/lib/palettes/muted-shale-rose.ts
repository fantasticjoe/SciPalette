import type { PaletteSource } from "../types";

const palette = {
  name: "Shale & rose",
  description: "Show lower expression in shale and higher expression in muted rose. Reserve gray for points that miss either cutoff.",
  category: "categorical",
  colors: ["#1D2B39", "#8D8D8D", "#6D4F4E"],
  recommendedFor: ["volcano"],
  tags: ["muted-journals", "low-chroma", "muted", "publication", "differential", "journal-inspired", "Nature", "RNA", "volcano", "logFC"],
  background: "white",
  source: "Original SciPalette research expansion · Muted Journals · Nature style",
} satisfies PaletteSource;

export default palette;
