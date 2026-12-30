import type { PaletteSource } from "../types";

const palette = {
  name: "NEJM style · Follow-up visits",
  description: "Order follow-up visits from light to dark in paired panels.",
  category: "sequential",
  colors: ["#D6F1F5", "#84D1DD", "#37ABC8", "#137A90", "#0D4F62", "#0B2837"],
  recommendedFor: ["line", "bar", "scatter"],
  tags: ["journal-inspired", "publication", "NEJM", "time-series", "clinical", "longitudinal"],
  background: "white",
  source: "Original SciPalette research expansion · NEJM-inspired figure design",
} satisfies PaletteSource;

export default palette;
