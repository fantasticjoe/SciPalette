import type { PaletteSource } from "../types";

const palette = {
  name: "cmocean · algae",
  description: "Compare nonnegative chlorophyll concentrations across transects with darker greens for larger values.",
  category: "sequential",
  colors: ["#D7F9D0", "#AFDDA2", "#84C47A", "#50AD59", "#129450", "#0C7849", "#185B3B", "#194029", "#122414"],
  recommendedFor: ["heatmap", "scatter"],
  tags: ["cmocean", "algae", "expression", "environment", "chlorophyll"],
  background: "white",
  source: "cmocean 4.0.3 · Kristen M. Thyng",
} satisfies PaletteSource;

export default palette;
