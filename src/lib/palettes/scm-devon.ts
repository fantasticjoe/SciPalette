import type { PaletteSource } from "../types";

const palette = {
  name: "Scientific colour maps · devon",
  description: "Display ordered expression scores from dark indigo to white on a contrasting plot background.",
  category: "sequential",
  colors: ["#2C1A4C", "#29386A", "#29588F", "#4272BC", "#7E8FDD", "#AFAAEE", "#CAC6F4", "#E4E2FA", "#FFFFFF"],
  recommendedFor: ["umap", "heatmap", "scatter"],
  tags: ["scientific-colour-maps", "devon", "single-cell", "expression"],
  background: "dark",
  source: "Scientific colour maps 8.0 · Fabio Crameri · cmcrameri 1.9",
} satisfies PaletteSource;

export default palette;
