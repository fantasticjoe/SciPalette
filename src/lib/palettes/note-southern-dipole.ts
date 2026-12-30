import type { PaletteSource } from "../types";

const palette = {
  name: "Southern dipole",
  description: "Place zero at the fifth stop. Use violet for negative values and brick for positive values, with the same absolute limits on both sides.",
  category: "diverging",
  colors: ["#431A56", "#4B5593", "#5490CC", "#A1C4E3", "#F4F4F4", "#E1B59A", "#C47646", "#8A4329", "#50181D"],
  recommendedFor: ["heatmap"],
  tags: ["figure-notes", "polar-scale", "association", "journal-inspired", "xiaohongshu", "小红书", "顶刊配色", "correlation", "environment", "anomalies"],
  background: "white",
  source: "Original SciPalette research expansion · Figure Notes · Xiaohongshu inspiration by slandarer",
} satisfies PaletteSource;

export default palette;
