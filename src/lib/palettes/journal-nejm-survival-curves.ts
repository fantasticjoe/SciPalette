import type { PaletteSource } from "../types";

const palette = {
  name: "NEJM style · Survival curves",
  description: "Use direct labels and different line styles for two Kaplan–Meier curves.",
  category: "categorical",
  colors: ["#003C69", "#D56937"],
  recommendedFor: ["line"],
  tags: ["journal-inspired", "publication", "NEJM", "survival", "clinical", "Kaplan-Meier"],
  background: "white",
  source: "Original SciPalette research expansion · NEJM-inspired figure design",
} satisfies PaletteSource;

export default palette;
