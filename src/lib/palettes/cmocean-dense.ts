import type { PaletteSource } from "../types";

const palette = {
  name: "cmocean · dense",
  description: "Show the density of observations on a spatial grid using increasing darkness.",
  category: "sequential",
  colors: ["#E6F1F1", "#B1D6E3", "#86B9E3", "#7397E4", "#7871D5", "#784EB3", "#6F2E85", "#5A1851", "#360E24"],
  recommendedFor: ["heatmap", "scatter"],
  tags: ["cmocean", "dense", "spatial", "environment", "density"],
  background: "white",
  source: "cmocean 4.0.3 · Kristen M. Thyng",
} satisfies PaletteSource;

export default palette;
