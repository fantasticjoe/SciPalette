import type { PaletteSource } from "../types";

const palette = {
  name: "Paired time courses",
  description: "Follow the same two groups across visits in olive and lavender. Use different line patterns for crossing trajectories.",
  category: "categorical",
  colors: ["#2D3900", "#8072AB"],
  recommendedFor: ["line"],
  tags: ["figure-studies", "publication", "time-series", "print", "longitudinal", "repeated-measures"],
  background: "white",
  source: "Original SciPalette research expansion · Figure studies",
} satisfies PaletteSource;

export default palette;
