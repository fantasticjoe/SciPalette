import type { PaletteSource } from "../types";

const palette = {
  name: "Petroff cycle 10",
  description: "Distinguish ten sampling sites on a map. Include a shape key for smaller marks.",
  category: "categorical",
  colors: ["#3F90DA", "#FFA90E", "#BD1F01", "#94A4A2", "#832DB6", "#A96B59", "#E76300", "#B9AC70", "#717581", "#92DADD"],
  recommendedFor: ["scatter", "bar", "boxplot"],
  tags: ["petroff", "publication", "spatial", "environment", "sites"],
  background: "white",
  source: "Petroff · Accessible Color Sequences for Data Visualization",
} satisfies PaletteSource;

export default palette;
