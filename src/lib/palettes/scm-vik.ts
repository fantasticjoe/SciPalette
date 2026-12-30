import type { PaletteSource } from "../types";

const palette = {
  name: "Scientific colour maps · vik",
  description: "Compare signed differences against a reference using a light midpoint.",
  category: "diverging",
  colors: ["#001261", "#034481", "#307DA6", "#94BED2", "#ECE5E0", "#DCAC90", "#C37243", "#942F06", "#590008"],
  recommendedFor: ["heatmap", "scatter"],
  tags: ["scientific-colour-maps", "vik", "environment", "differential", "climate"],
  background: "white",
  source: "Scientific colour maps 8.0 · Fabio Crameri · cmcrameri 1.9",
} satisfies PaletteSource;

export default palette;
