import type { PaletteSource } from "../types";

const palette = {
  name: "Partial correlation",
  description: "Use cyan and peach for opposite signed coefficients on charcoal. The dark center marks zero. Give missing cells a separate symbol.",
  category: "diverging",
  colors: ["#81DFFF", "#40A5E7", "#0E6CB6", "#1A3F65", "#181818", "#602B35", "#AA4355", "#DE7E77", "#FFC199"],
  recommendedFor: ["heatmap"],
  tags: ["figure-studies", "publication", "association", "correlation", "coefficients", "dark"],
  background: "dark",
  source: "Original SciPalette research expansion · Figure studies",
} satisfies PaletteSource;

export default palette;
