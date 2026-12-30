import type { PaletteSource } from "../types";

const palette = {
  name: "JCO style · Response groups",
  description: "Use three response groups in a survival panel and retain the legend order in its risk table.",
  category: "categorical",
  colors: ["#175194", "#D8A52A", "#A44361"],
  recommendedFor: ["line", "bar", "scatter"],
  tags: ["journal-inspired", "publication", "JCO", "clinical", "survival", "oncology"],
  background: "white",
  source: "Original SciPalette research expansion · JCO-inspired figure design",
} satisfies PaletteSource;

export default palette;
