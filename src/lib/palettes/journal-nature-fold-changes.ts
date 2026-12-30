import type { PaletteSource } from "../types";

const palette = {
  name: "Nature style · Fold changes",
  description: "Use blue for decreases, gray for the unselected cloud and red for increases.",
  category: "categorical",
  colors: ["#33629C", "#BFC3C7", "#CE4937"],
  recommendedFor: ["volcano", "scatter"],
  tags: ["journal-inspired", "publication", "Nature", "differential", "volcano", "logFC"],
  background: "white",
  source: "Original SciPalette research expansion · Nature-inspired figure design",
} satisfies PaletteSource;

export default palette;
