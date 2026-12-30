import type { PaletteSource } from "../types";

const palette = {
  name: "Science style · Climate anomaly",
  description: "Show departures from a fixed climate baseline with an explicit zero midpoint.",
  category: "diverging",
  colors: ["#24145D", "#3246A9", "#4785CE", "#9FCDEE", "#F7FAFA", "#FFDDA1", "#F19C54", "#C64C20", "#761232"],
  recommendedFor: ["heatmap", "scatter"],
  tags: ["journal-inspired", "publication", "Science", "environment", "anomaly", "climate"],
  background: "white",
  source: "Original SciPalette research expansion · Science-inspired figure design",
} satisfies PaletteSource;

export default palette;
