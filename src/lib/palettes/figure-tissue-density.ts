import type { PaletteSource } from "../types";

const palette = {
  name: "Tissue density",
  description: "Show low spot density in pale cream through green to deep teal at high density. Share the same limits across sections.",
  category: "heatmap",
  colors: ["#FFF3E4", "#F1D69D", "#DAB953", "#9FAD3D", "#5F9B4B", "#2F8159", "#006356", "#004444", "#00272F"],
  recommendedFor: ["heatmap"],
  tags: ["figure-studies", "publication", "spatial", "density", "abundance", "tissue"],
  background: "white",
  source: "Original SciPalette research expansion · Figure studies",
} satisfies PaletteSource;

export default palette;
