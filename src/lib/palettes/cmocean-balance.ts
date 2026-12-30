import type { PaletteSource } from "../types";

const palette = {
  name: "cmocean · balance",
  description: "Show a signed anomaly with a pale center at zero and blue and red tails.",
  category: "diverging",
  colors: ["#181C43", "#2548B0", "#3888BA", "#98BAC5", "#F1ECEB", "#D8A493", "#C05A3C", "#901029", "#3C0912"],
  recommendedFor: ["heatmap", "scatter"],
  tags: ["cmocean", "balance", "differential", "environment", "anomaly"],
  background: "white",
  source: "cmocean 4.0.3 · Kristen M. Thyng",
} satisfies PaletteSource;

export default palette;
