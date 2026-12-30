import type { PaletteSource } from "../types";

const palette = {
  name: "Channel trio",
  description: "Use gold, violet and cyan for three segmented channels on charcoal. Include single-channel views when the signals overlap.",
  category: "categorical",
  colors: ["#FADC68", "#AE67B8", "#27CBE3"],
  recommendedFor: ["scatter"],
  tags: ["figure-studies", "publication", "imaging", "channels", "microscopy", "fluorescence", "dark"],
  background: "dark",
  source: "Original SciPalette research expansion · Figure studies",
} satisfies PaletteSource;

export default palette;
