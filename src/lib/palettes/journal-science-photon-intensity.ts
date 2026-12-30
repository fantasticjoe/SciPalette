import type { PaletteSource } from "../types";

const palette = {
  name: "Science style · Photon intensity",
  description: "Display a single image channel from dark background to bright signal with a shared scale.",
  category: "sequential",
  colors: ["#0C0B20", "#251B45", "#492B6F", "#7D3E84", "#B55173", "#DE744F", "#F5AA55", "#F8DB8C", "#FFF9DD"],
  recommendedFor: ["heatmap", "scatter"],
  tags: ["journal-inspired", "publication", "Science", "imaging", "microscopy", "intensity"],
  background: "dark",
  source: "Original SciPalette research expansion · Science-inspired figure design",
} satisfies PaletteSource;

export default palette;
