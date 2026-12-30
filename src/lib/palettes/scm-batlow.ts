import type { PaletteSource } from "../types";

const palette = {
  name: "Scientific colour maps · batlow",
  description: "Compare absolute temperature fields across multiple dates with one shared legend.",
  category: "sequential",
  colors: ["#011959", "#114360", "#226061", "#4D734D", "#828231", "#BE9035", "#F19D6B", "#FDB4B4", "#FACCFA"],
  recommendedFor: ["heatmap", "scatter"],
  tags: ["scientific-colour-maps", "batlow", "environment", "climate", "temperature"],
  background: "white",
  source: "Scientific colour maps 8.0 · Fabio Crameri · cmcrameri 1.9",
} satisfies PaletteSource;

export default palette;
