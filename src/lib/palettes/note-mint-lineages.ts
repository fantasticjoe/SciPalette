import type { PaletteSource } from "../types";

const palette = {
  name: "Mint lineages",
  description: "Separate two families with green and blue, then give each family a dark and a light shade. Use opaque points for small clusters.",
  category: "categorical",
  colors: ["#113714", "#7F9550", "#254472", "#4E91B7"],
  recommendedFor: ["umap", "bar"],
  tags: ["figure-notes", "mint-blue", "single-cell", "journal-inspired", "xiaohongshu", "小红书", "顶刊配色", "clusters", "scRNA-seq", "cell-types"],
  background: "white",
  source: "Original SciPalette research expansion · Figure Notes · Xiaohongshu inspiration by 花本兰",
} satisfies PaletteSource;

export default palette;
