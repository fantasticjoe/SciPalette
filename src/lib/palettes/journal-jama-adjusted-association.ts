import type { PaletteSource } from "../types";

const palette = {
  name: "JAMA style · Adjusted association",
  description: "Encode adjusted coefficients around zero using plum and ochre.",
  category: "diverging",
  colors: ["#2D1648", "#63356F", "#A46792", "#E3B4C5", "#FBF9F2", "#D5DDB7", "#9BA35E", "#606B2D", "#303B12"],
  recommendedFor: ["heatmap", "scatter"],
  tags: ["journal-inspired", "publication", "JAMA", "association", "clinical", "coefficients"],
  background: "white",
  source: "Original SciPalette research expansion · JAMA-inspired figure design",
} satisfies PaletteSource;

export default palette;
