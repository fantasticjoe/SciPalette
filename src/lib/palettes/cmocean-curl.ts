import type { PaletteSource } from "../types";

const palette = {
  name: "cmocean · curl",
  description: "Distinguish opposite directions of rotation with teal and magenta and label the zero reference.",
  category: "diverging",
  colors: ["#151D44", "#1B5968", "#2C947F", "#A3C2A2", "#FEF6F5", "#E2A891", "#C45A61", "#862060", "#340D35"],
  recommendedFor: ["heatmap", "scatter"],
  tags: ["cmocean", "curl", "environment", "spatial", "rotation"],
  background: "white",
  source: "cmocean 4.0.3 · Kristen M. Thyng",
} satisfies PaletteSource;

export default palette;
