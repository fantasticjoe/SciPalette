import type { PaletteSource } from "../types";

const palette = {
  name: "BMJ style · Evidence strength",
  description: "Show increasing evidence weights in a matrix without implying a sign change.",
  category: "sequential",
  colors: ["#F9F7FF", "#DAE7F9", "#A1CFF1", "#70ACDF", "#627BDC", "#5642AC", "#311457"],
  recommendedFor: ["scatter", "heatmap", "bar"],
  tags: ["journal-inspired", "publication", "BMJ", "association", "evidence", "meta-analysis"],
  background: "white",
  source: "Original SciPalette research expansion · BMJ-inspired figure design",
} satisfies PaletteSource;

export default palette;
