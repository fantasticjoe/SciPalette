import type { PaletteSource } from "../types";

const palette = {
  name: "Cell style · Paired channels",
  description: "Use cyan and magenta for two channels on black. Include separate grayscale views.",
  category: "categorical",
  colors: ["#46F3EB", "#B72B82"],
  recommendedFor: ["scatter", "bar"],
  tags: ["journal-inspired", "publication", "Cell", "imaging", "microscopy", "channels"],
  background: "dark",
  source: "Original SciPalette research expansion · Cell-inspired figure design",
} satisfies PaletteSource;

export default palette;
