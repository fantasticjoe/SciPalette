import type { PaletteSource } from "../types";

const palette = {
  name: "Scientific colour maps · roma",
  description: "Show signed lag correlations with a fixed center and common limits for every panel.",
  category: "diverging",
  colors: ["#7E1700", "#9D5818", "#B68C32", "#D0CA72", "#C0EAC3", "#79D2D7", "#399DC7", "#226AB1", "#033198"],
  recommendedFor: ["heatmap", "line"],
  tags: ["scientific-colour-maps", "roma", "association", "time-series"],
  background: "white",
  source: "Scientific colour maps 8.0 · Fabio Crameri · cmcrameri 1.9",
} satisfies PaletteSource;

export default palette;
