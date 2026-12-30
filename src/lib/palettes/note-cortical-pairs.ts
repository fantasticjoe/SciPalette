import type { PaletteSource } from "../types";

const palette = {
  name: "Cortical pairs",
  description: "Use three pairs of related hues for six subtypes. Label each cluster and keep relatives next to each other in the legend.",
  category: "categorical",
  colors: ["#893B31", "#C7734A", "#1A113A", "#9683C2", "#1F5F6B", "#459C78"],
  recommendedFor: ["umap", "bar"],
  tags: ["figure-notes", "cortex-families", "single-cell", "journal-inspired", "xiaohongshu", "小红书", "顶刊配色", "clusters", "scRNA-seq", "cortex", "cell-types"],
  background: "white",
  source: "Original SciPalette research expansion · Figure Notes · Xiaohongshu inspiration by 科研绘图酱",
} satisfies PaletteSource;

export default palette;
