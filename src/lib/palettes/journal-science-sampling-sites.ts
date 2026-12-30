import type { PaletteSource } from "../types";

const palette = {
  name: "Science style · Sampling sites",
  description: "Use one color per sampling site and repeat its marker shape on the map.",
  category: "categorical",
  colors: ["#005E39", "#DB7448", "#4C449D", "#A57A00"],
  recommendedFor: ["scatter", "bar", "boxplot"],
  tags: ["journal-inspired", "publication", "Science", "environment", "spatial", "ecology"],
  background: "white",
  source: "Original SciPalette research expansion · Science-inspired figure design",
} satisfies PaletteSource;

export default palette;
