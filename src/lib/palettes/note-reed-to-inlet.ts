import type { PaletteSource } from "../types";

const palette = {
  name: "Reed to inlet",
  description: "Read low concentrations in pale sand and high concentrations in deep navy. Use one range across sites and seasons.",
  category: "sequential",
  colors: ["#F2E5D6", "#E5C3A7", "#D5A271", "#9B9B6B", "#5D8E6F", "#347368", "#1B565A", "#143942", "#0D1E2B"],
  recommendedFor: ["heatmap"],
  tags: ["figure-notes", "water-trio", "environment", "journal-inspired", "xiaohongshu", "小红书", "顶刊配色", "abundance", "water-quality", "concentration"],
  background: "white",
  source: "Original SciPalette research expansion · Figure Notes · Xiaohongshu inspiration by 自由巯基-",
} satisfies PaletteSource;

export default palette;
