import type { PaletteSource } from "../types";

const palette = {
  name: "Pine & heather",
  description: "Mark decreases in pine and increases in heather. Use gray for proteins that miss either the effect or significance cutoff.",
  category: "categorical",
  colors: ["#1A341A", "#8C8C8C", "#4B2B51"],
  recommendedFor: ["volcano"],
  tags: ["muted-journals", "low-chroma", "muted", "publication", "differential", "journal-inspired", "Science", "proteomics", "volcano", "logFC"],
  background: "white",
  source: "Original SciPalette research expansion · Muted Journals · Science style",
} satisfies PaletteSource;

export default palette;
