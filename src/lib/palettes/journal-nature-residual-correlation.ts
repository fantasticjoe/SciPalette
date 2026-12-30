import type { PaletteSource } from "../types";

const palette = {
  name: "Nature style · Residual correlation",
  description: "Center the scale on zero and use matching limits for negative and positive residuals.",
  category: "diverging",
  colors: ["#00326C", "#34618F", "#7491B1", "#B4C1D2", "#F8F4F4", "#D4BAC3", "#AF8195", "#894C69", "#611340"],
  recommendedFor: ["heatmap", "scatter"],
  tags: ["journal-inspired", "publication", "Nature", "association", "correlation", "residuals"],
  background: "white",
  source: "Original SciPalette research expansion · Nature-inspired figure design",
} satisfies PaletteSource;

export default palette;
