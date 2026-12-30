import type { PaletteSource } from "../types";

const palette = {
  name: "Dusk correlation",
  description: "On charcoal, place zero at the dark center. Use cool blue for negative coefficients and sandstone for positive ones.",
  category: "diverging",
  colors: ["#A9C1D5", "#7D8DAE", "#545C7E", "#2F3344", "#0F0F0F", "#422F24", "#7A533D", "#AA8166", "#D0B79D"],
  recommendedFor: ["heatmap"],
  tags: ["muted-journals", "low-chroma", "muted", "publication", "association", "journal-inspired", "Science", "correlation", "coefficients", "residuals", "dark"],
  background: "dark",
  source: "Original SciPalette research expansion · Muted Journals · Science style",
} satisfies PaletteSource;

export default palette;
