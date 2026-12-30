import type { PaletteSource } from "../types";

const palette = {
  name: "Visit trajectories",
  description: "Use rose and blue for the first two groups, with ochre and plum for two more. Pair each color with a distinct line pattern.",
  category: "categorical",
  colors: ["#99504F", "#365F99", "#BC8047", "#34143B"],
  recommendedFor: ["line"],
  tags: ["figure-notes", "blush-blue", "time-series", "journal-inspired", "xiaohongshu", "小红书", "顶刊配色", "visits", "longitudinal", "groups"],
  background: "white",
  source: "Original SciPalette research expansion · Figure Notes · Xiaohongshu inspiration by 一只灯泡君",
} satisfies PaletteSource;

export default palette;
