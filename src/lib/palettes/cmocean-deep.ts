import type { PaletteSource } from "../types";

const palette = {
  name: "cmocean · deep",
  description: "Display depth increasing from shallow water to the darkest basins. Mark land separately.",
  category: "sequential",
  colors: ["#FDFECC", "#BBE6AC", "#78CEA3", "#55AEA3", "#488E9E", "#3F6F97", "#404D8C", "#3B325C", "#281A2C"],
  recommendedFor: ["heatmap", "scatter"],
  tags: ["cmocean", "deep", "spatial", "environment", "bathymetry"],
  background: "white",
  source: "cmocean 4.0.3 · Kristen M. Thyng",
} satisfies PaletteSource;

export default palette;
