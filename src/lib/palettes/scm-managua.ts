import type { PaletteSource } from "../types";

const palette = {
  name: "Scientific colour maps · managua",
  description: "Map negative and positive log fold changes using symmetric limits and a dark zero.",
  category: "diverging",
  colors: ["#FFCF67", "#D89353", "#B16243", "#813939", "#572949", "#4C457F", "#5775B3", "#6BAADA", "#81E7FF"],
  recommendedFor: ["heatmap", "scatter"],
  tags: ["scientific-colour-maps", "managua", "differential", "expression"],
  background: "dark",
  source: "Scientific colour maps 8.0 · Fabio Crameri · cmcrameri 1.9",
} satisfies PaletteSource;

export default palette;
