import type { PaletteSource } from "../types";

const palette = {
  name: "Fold response",
  description: "Use violet for negative log fold changes and ochre for positive changes. Set zero at the light gray center.",
  category: "diverging",
  colors: ["#3A2089", "#6152BE", "#8D86EA", "#BCBCF5", "#F0F0F0", "#C9C58A", "#A29610", "#766400", "#503500"],
  recommendedFor: ["heatmap"],
  tags: ["figure-studies", "publication", "differential", "logFC", "effect-size", "fold-change"],
  background: "white",
  source: "Original SciPalette research expansion · Figure studies",
} satisfies PaletteSource;

export default palette;
