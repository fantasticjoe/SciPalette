import type { PaletteSource } from "../types";

const palette = {
  name: "Compartment labels",
  description: "Outline four segmented compartments against dark tissue. Use direct labels and avoid transparent fills over bright pixels.",
  category: "categorical",
  colors: ["#8A80EA", "#00F5D8", "#D15641", "#FFBE58"],
  recommendedFor: ["scatter"],
  tags: ["figure-studies", "publication", "imaging", "channels", "microscopy", "segmentation", "dark"],
  background: "dark",
  source: "Original SciPalette research expansion · Figure studies",
} satisfies PaletteSource;

export default palette;
