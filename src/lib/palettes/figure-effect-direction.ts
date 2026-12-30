import type { PaletteSource } from "../types";

const palette = {
  name: "Effect direction",
  description: "Read negative associations in blue and positive ones in red. Use the same absolute limit on both sides of zero.",
  category: "diverging",
  colors: ["#213F95", "#2B6ECB", "#509FF6", "#9DC9FA", "#ECECEC", "#F8B2A0", "#EC745B", "#BC413B", "#86132A"],
  recommendedFor: ["heatmap"],
  tags: ["figure-studies", "publication", "association", "journal-inspired", "Lancet", "correlation", "coefficients", "signed"],
  background: "white",
  source: "Original SciPalette research expansion · Figure studies · Lancet style",
} satisfies PaletteSource;

export default palette;
