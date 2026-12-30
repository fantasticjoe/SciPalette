import type { PaletteSource } from "../types";

const palette = {
  name: "Scientific colour maps · bam",
  description: "Compare spatial residuals with a pale center separating signs.",
  category: "diverging",
  colors: ["#65024B", "#A5438C", "#D17FBC", "#ECC6E2", "#F6F1F0", "#D8E8C2", "#8DB565", "#4C812F", "#0D4C00"],
  recommendedFor: ["heatmap", "scatter"],
  tags: ["scientific-colour-maps", "bam", "spatial", "differential"],
  background: "white",
  source: "Scientific colour maps 8.0 · Fabio Crameri · cmcrameri 1.9",
} satisfies PaletteSource;

export default palette;
