import type { PaletteSource } from "../types";

const palette = {
  name: "Membrane traces",
  description: "Outline four compartments on charcoal. Use opaque boundaries and direct labels to keep small segments legible.",
  category: "categorical",
  colors: ["#9C755D", "#D9ECD9", "#496F88", "#D1AEC5"],
  recommendedFor: ["scatter"],
  tags: ["muted-journals", "low-chroma", "muted", "publication", "imaging", "journal-inspired", "Nature", "channels", "microscopy", "segmentation", "dark"],
  background: "dark",
  source: "Original SciPalette research expansion · Muted Journals · Nature style",
} satisfies PaletteSource;

export default palette;
