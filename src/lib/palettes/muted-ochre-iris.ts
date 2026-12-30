import type { PaletteSource } from "../types";

const palette = {
  name: "Ochre & iris",
  description: "Map standardized expression below the mean to ochre and above the mean to iris. Use symmetric limits around zero.",
  category: "heatmap",
  colors: ["#483523", "#725F37", "#A18D51", "#C8BD99", "#ECECEC", "#BCB7D9", "#8B84BA", "#5A5988", "#2D3254"],
  recommendedFor: ["heatmap"],
  tags: ["muted-journals", "low-chroma", "muted", "publication", "expression", "journal-inspired", "Cell", "z-score", "residuals", "markers"],
  background: "white",
  source: "Original SciPalette research expansion · Muted Journals · Cell style",
} satisfies PaletteSource;

export default palette;
