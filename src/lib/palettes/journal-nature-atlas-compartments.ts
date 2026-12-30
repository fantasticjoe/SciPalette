import type { PaletteSource } from "../types";

const palette = {
  name: "Nature style · Atlas compartments",
  description: "Use one hue per tissue compartment and repeat it across the embedding and spatial map.",
  category: "categorical",
  colors: ["#275887", "#D96B49", "#38A18A", "#8460A3", "#D7AC43", "#844449", "#81B7D0"],
  recommendedFor: ["umap", "scatter", "bar"],
  tags: ["journal-inspired", "publication", "Nature", "single-cell", "spatial", "clusters"],
  background: "white",
  source: "Original SciPalette research expansion · Nature-inspired figure design",
} satisfies PaletteSource;

export default palette;
