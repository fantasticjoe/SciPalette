import type { PaletteSource } from "../types";

const palette = {
  name: "Slate & clay",
  description: "Compare a reference cohort in slate blue with an intervention group in clay. Keep the pair in the same order in follow-up panels.",
  category: "categorical",
  colors: ["#32405B", "#9D7368"],
  recommendedFor: ["boxplot", "bar"],
  tags: ["muted-journals", "low-chroma", "muted", "publication", "clinical", "journal-inspired", "NEJM", "print", "cohorts", "control", "intervention", "paired"],
  background: "white",
  source: "Original SciPalette research expansion · Muted Journals · NEJM style",
} satisfies PaletteSource;

export default palette;
