import type { PaletteSource } from "../types";

const palette = {
  name: "Habitat suitability",
  description: "Map increasing suitability from pale green through amber to plum. Keep the same legend limits for each prediction period.",
  category: "sequential",
  colors: ["#E5ECCE", "#E8CC84", "#E3A543", "#D67D10", "#BF5817", "#A33934", "#812042", "#581548", "#31074A"],
  recommendedFor: ["heatmap"],
  tags: ["figure-studies", "publication", "environment", "ecology", "suitability", "prediction"],
  background: "white",
  source: "Original SciPalette research expansion · Figure studies",
} satisfies PaletteSource;

export default palette;
