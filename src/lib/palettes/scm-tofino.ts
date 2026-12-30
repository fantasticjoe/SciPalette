import type { PaletteSource } from "../types";

const palette = {
  name: "Scientific colour maps · tofino",
  description: "Show deviations through time with the reference value at the dark midpoint.",
  category: "diverging",
  colors: ["#DED9FF", "#889DD9", "#3E5E9A", "#1D2D4A", "#0D1613", "#1C3B1F", "#37733C", "#7CB369", "#DBE69B"],
  recommendedFor: ["heatmap", "scatter"],
  tags: ["scientific-colour-maps", "tofino", "environment", "time-series"],
  background: "dark",
  source: "Scientific colour maps 8.0 · Fabio Crameri · cmcrameri 1.9",
} satisfies PaletteSource;

export default palette;
