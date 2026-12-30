import type { PaletteSource } from "../types";

const palette = {
  name: "Sage & mulberry",
  description: "Read negative associations in sage and positive associations in mulberry. Keep the center neutral and the limits symmetric.",
  category: "diverging",
  colors: ["#1D3319", "#42633E", "#6E966A", "#ABC5A8", "#F1F1F1", "#C8B5D4", "#9E7CAF", "#704B78", "#43213F"],
  recommendedFor: ["heatmap"],
  tags: ["muted-journals", "low-chroma", "muted", "publication", "association", "journal-inspired", "JAMA", "correlation", "coefficients", "signed"],
  background: "white",
  source: "Original SciPalette research expansion · Muted Journals · JAMA style",
} satisfies PaletteSource;

export default palette;
