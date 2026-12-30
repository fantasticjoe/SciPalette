import type { PaletteSource } from "../types";

const palette = {
  name: "JCO style · Enrichment scores",
  description: "Place zero at the pale center for signed enrichment scores across cohorts.",
  category: "diverging",
  colors: ["#1F2259", "#264493", "#6388C9", "#B4CEE9", "#F8F8F4", "#E9E69D", "#C1B127", "#847215", "#483907"],
  recommendedFor: ["heatmap", "bar"],
  tags: ["journal-inspired", "publication", "JCO", "expression", "differential", "enrichment"],
  background: "white",
  source: "Original SciPalette research expansion · JCO-inspired figure design",
} satisfies PaletteSource;

export default palette;
