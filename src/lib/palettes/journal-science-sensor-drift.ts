import type { PaletteSource } from "../types";

const palette = {
  name: "Science style · Sensor drift",
  description: "Show deviations on either side of a dark reference. Match the scale between sensors.",
  category: "diverging",
  colors: ["#FFC073", "#BD915A", "#7D6442", "#433B2B", "#101514", "#274239", "#3F7564", "#58AC91", "#72E7C2"],
  recommendedFor: ["heatmap", "scatter"],
  tags: ["journal-inspired", "publication", "Science", "time-series", "differential", "calibration"],
  background: "dark",
  source: "Original SciPalette research expansion · Science-inspired figure design",
} satisfies PaletteSource;

export default palette;
