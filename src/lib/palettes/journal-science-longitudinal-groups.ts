import type { PaletteSource } from "../types";

const palette = {
  name: "Science style · Longitudinal groups",
  description: "Keep cohort colors fixed across visits and pair them with distinct line styles.",
  category: "categorical",
  colors: ["#283B75", "#BD3732", "#168679", "#D09026"],
  recommendedFor: ["line", "scatter"],
  tags: ["journal-inspired", "publication", "Science", "time-series", "trajectories"],
  background: "white",
  source: "Original SciPalette research expansion · Science-inspired figure design",
} satisfies PaletteSource;

export default palette;
