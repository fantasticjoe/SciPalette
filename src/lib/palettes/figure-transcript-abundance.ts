import type { PaletteSource } from "../types";

const palette = {
  name: "Transcript abundance",
  description: "Encode increasing abundance from blush to deep violet. Keep all panels on the same scale and mark missing values separately.",
  category: "sequential",
  colors: ["#FFF3ED", "#FFCBC1", "#F6A2A0", "#E37C99", "#C35C97", "#9A4697", "#70318F", "#481F76", "#241256"],
  recommendedFor: ["heatmap"],
  tags: ["figure-studies", "publication", "expression", "journal-inspired", "Cell", "transcripts", "abundance", "RNA"],
  background: "white",
  source: "Original SciPalette research expansion · Figure studies · Cell style",
} satisfies PaletteSource;

export default palette;
