import type { PaletteSource } from "../types";

const palette = {
  name: "Silver stain",
  description: "Increase signal strength from deep plum through violet to pale ice. Apply the same intensity limits across fields of view.",
  category: "sequential",
  colors: ["#1B1118", "#3C2034", "#5B3354", "#6C4F7F", "#776FA6", "#7F93B9", "#8BB6C6", "#B4D4DB", "#E6EDF2"],
  recommendedFor: ["heatmap"],
  tags: ["muted-journals", "low-chroma", "muted", "publication", "imaging", "journal-inspired", "Science", "microscopy", "intensity", "fluorescence", "dark"],
  background: "dark",
  source: "Original SciPalette research expansion · Muted Journals · Science style",
} satisfies PaletteSource;

export default palette;
