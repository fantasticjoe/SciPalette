import type { PaletteSource } from "../types";

const palette = {
  name: "Serum markers",
  description: "Compare three groups across serum marker panels with oxblood, slate and sage. Repeat the same group order at each visit.",
  category: "categorical",
  colors: ["#2E1818", "#424765", "#7D9383"],
  recommendedFor: ["boxplot", "bar"],
  tags: ["muted-journals", "low-chroma", "muted", "publication", "expression", "journal-inspired", "JAMA", "print", "markers", "clinical", "groups", "assay"],
  background: "white",
  source: "Original SciPalette research expansion · Muted Journals · JAMA style",
} satisfies PaletteSource;

export default palette;
