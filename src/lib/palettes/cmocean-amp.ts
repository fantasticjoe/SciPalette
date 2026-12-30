import type { PaletteSource } from "../types";

const palette = {
  name: "cmocean · amp",
  description: "Show increasing amplitudes with a light-to-dark red scale. Keep the limits fixed between panels.",
  category: "sequential",
  colors: ["#F1EDEC", "#E2C7BF", "#D7A291", "#CC7E64", "#C0583B", "#AF3024", "#901029", "#650F24", "#3C0912"],
  recommendedFor: ["heatmap", "scatter"],
  tags: ["cmocean", "amp", "expression", "spatial", "amplitude"],
  background: "white",
  source: "cmocean 4.0.3 · Kristen M. Thyng",
} satisfies PaletteSource;

export default palette;
