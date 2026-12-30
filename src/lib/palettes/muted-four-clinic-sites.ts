import type { PaletteSource } from "../types";

const palette = {
  name: "Four clinic sites",
  description: "Track four sites across enrollment and follow-up. Put a short site code under each bar so it remains identifiable in print.",
  category: "categorical",
  colors: ["#1F1F3E", "#4E889D", "#905A4B", "#B38366"],
  recommendedFor: ["bar", "scatter"],
  tags: ["muted-journals", "low-chroma", "muted", "publication", "clinical", "journal-inspired", "JAMA", "multicenter", "study-sites", "recruitment"],
  background: "white",
  source: "Original SciPalette research expansion · Muted Journals · JAMA style",
} satisfies PaletteSource;

export default palette;
