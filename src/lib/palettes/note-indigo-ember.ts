import type { PaletteSource } from "../types";

const palette = {
  name: "Indigo & ember",
  description: "Use indigo for decreases and ember for increases. Gray marks points that miss either cutoff.",
  category: "categorical",
  colors: ["#2B255C", "#8C8C8C", "#B26250"],
  recommendedFor: ["volcano", "scatter"],
  tags: ["figure-notes", "polar-scale", "differential", "journal-inspired", "xiaohongshu", "小红书", "顶刊配色", "logFC", "downregulated", "upregulated"],
  background: "white",
  source: "Original SciPalette research expansion · Figure Notes · Xiaohongshu inspiration by slandarer",
} satisfies PaletteSource;

export default palette;
