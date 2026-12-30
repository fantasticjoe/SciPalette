import type { PaletteSource } from "../types";

const palette = {
  name: "Nature style · Fluorescence overlays",
  description: "Label each channel and show its intensity separately beside the composite.",
  category: "categorical",
  colors: ["#00D9DD", "#FF7588", "#989CFF"],
  recommendedFor: ["scatter", "bar"],
  tags: ["journal-inspired", "publication", "Nature", "imaging", "microscopy", "channels"],
  background: "dark",
  source: "Original SciPalette research expansion · Nature-inspired figure design",
} satisfies PaletteSource;

export default palette;
