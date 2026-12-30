import type { PaletteSource } from "../types";

const palette = {
  name: "BMJ style · Visit windows",
  description: "Assign a color to each visit window and place the observations in time order.",
  category: "categorical",
  colors: ["#66468B", "#00783E", "#DA7288"],
  recommendedFor: ["line", "boxplot", "scatter"],
  tags: ["journal-inspired", "publication", "BMJ", "time-series", "clinical", "visits"],
  background: "white",
  source: "Original SciPalette research expansion · BMJ-inspired figure design",
} satisfies PaletteSource;

export default palette;
