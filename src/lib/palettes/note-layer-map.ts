import type { PaletteSource } from "../types";

const palette = {
  name: "Layer map",
  description: "Use separate hues for five tissue regions. Repeat the labels on adjacent sections so readers can follow small regions.",
  category: "categorical",
  colors: ["#601C20", "#BC7F40", "#30669C", "#1A5A38", "#9C80C1"],
  recommendedFor: ["umap", "scatter"],
  tags: ["figure-notes", "cortex-families", "spatial", "journal-inspired", "xiaohongshu", "小红书", "顶刊配色", "tissue", "cortex", "regions"],
  background: "white",
  source: "Original SciPalette research expansion · Figure Notes · Xiaohongshu inspiration by 科研绘图酱",
} satisfies PaletteSource;

export default palette;
