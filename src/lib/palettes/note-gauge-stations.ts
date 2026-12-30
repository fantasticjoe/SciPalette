import type { PaletteSource } from "../types";

const palette = {
  name: "Gauge stations",
  description: "Compare three sampling sites with navy, teal and ochre. Keep this order in the legend and the table.",
  category: "categorical",
  colors: ["#182553", "#1F5E58", "#AB8748"],
  recommendedFor: ["bar", "boxplot"],
  tags: ["figure-notes", "water-trio", "environment", "journal-inspired", "xiaohongshu", "小红书", "顶刊配色", "print", "sites", "groups", "water-quality"],
  background: "white",
  source: "Original SciPalette research expansion · Figure Notes · Xiaohongshu inspiration by 自由巯基-",
} satisfies PaletteSource;

export default palette;
