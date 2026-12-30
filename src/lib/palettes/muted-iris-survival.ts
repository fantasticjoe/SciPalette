import type { PaletteSource } from "../types";

const palette = {
  name: "Iris survival",
  description: "Use plum, iris, pine and terracotta for four cohorts. Vary the line pattern so curves stay distinct at early visits.",
  category: "categorical",
  colors: ["#49456A", "#6582AF", "#1F3E1F", "#BB7E76"],
  recommendedFor: ["line"],
  tags: ["muted-journals", "low-chroma", "muted", "publication", "survival", "journal-inspired", "BMJ", "Kaplan-Meier", "groups", "clinical"],
  background: "white",
  source: "Original SciPalette research expansion · Muted Journals · BMJ style",
} satisfies PaletteSource;

export default palette;
