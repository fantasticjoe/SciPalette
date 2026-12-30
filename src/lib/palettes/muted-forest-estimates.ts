import type { PaletteSource } from "../types";

const palette = {
  name: "Forest estimates",
  description: "Use forest green for unadjusted estimates and mauve for adjusted estimates. Pair open and filled markers with their intervals.",
  category: "categorical",
  colors: ["#284938", "#95748B"],
  recommendedFor: ["scatter"],
  tags: ["muted-journals", "low-chroma", "muted", "publication", "association", "journal-inspired", "NEJM", "print", "models", "coefficients", "clinical", "regression"],
  background: "white",
  source: "Original SciPalette research expansion · Muted Journals · NEJM style",
} satisfies PaletteSource;

export default palette;
