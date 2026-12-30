import type { PaletteSource } from "../types";

const palette = {
  name: "Transcript shifts",
  description: "Use blue for lower expression and copper for higher expression. Gray marks genes that miss either cutoff.",
  category: "categorical",
  colors: ["#004089", "#858585", "#A74503"],
  recommendedFor: ["volcano"],
  tags: ["figure-studies", "publication", "differential", "journal-inspired", "Lancet", "RNA", "volcano", "logFC"],
  background: "white",
  source: "Original SciPalette research expansion · Figure studies · Lancet style",
} satisfies PaletteSource;

export default palette;
