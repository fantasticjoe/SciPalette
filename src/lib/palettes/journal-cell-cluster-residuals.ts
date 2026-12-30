import type { PaletteSource } from "../types";

const palette = {
  name: "Cell style · Cluster residuals",
  description: "Center residuals on zero to compare overrepresented and underrepresented clusters.",
  category: "diverging",
  colors: ["#153D40", "#247264", "#67A685", "#B4D5AF", "#F5F5EE", "#E7BECC", "#CA7FA1", "#993D77", "#5C174F"],
  recommendedFor: ["heatmap", "scatter"],
  tags: ["journal-inspired", "publication", "Cell", "single-cell", "association", "residuals"],
  background: "white",
  source: "Original SciPalette research expansion · Cell-inspired figure design",
} satisfies PaletteSource;

export default palette;
