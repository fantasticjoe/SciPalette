import type { PaletteSource } from "../types";

const palette = {
  name: "cmocean · turbid",
  description: "Compare turbidity between sites with a light-to-dark sequence and units on the legend.",
  category: "sequential",
  colors: ["#E9F6AB", "#D8D17E", "#CAAE58", "#B98C42", "#A1703B", "#845A39", "#634634", "#423329", "#221F1B"],
  recommendedFor: ["heatmap", "scatter"],
  tags: ["cmocean", "turbid", "environment", "spatial", "turbidity"],
  background: "white",
  source: "cmocean 4.0.3 · Kristen M. Thyng",
} satisfies PaletteSource;

export default palette;
