import type { PaletteSource } from "../types";

const palette = {
  name: "cmocean · thermal",
  description: "Map absolute temperatures using the same limits for all panels. Use a diverging scale for changes.",
  category: "sequential",
  colors: ["#042333", "#19337C", "#563B9C", "#83508F", "#B15F82", "#DE7065", "#F99242", "#F9C441", "#E8FA5B"],
  recommendedFor: ["heatmap", "scatter"],
  tags: ["cmocean", "thermal", "imaging", "environment", "temperature"],
  background: "dark",
  source: "cmocean 4.0.3 · Kristen M. Thyng",
} satisfies PaletteSource;

export default palette;
