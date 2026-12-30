import type { PaletteSource } from "../types";

const palette = {
  name: "Patina shift",
  description: "Map negative log fold changes to deep teal and positive changes to umber. Center zero on the fifth stop.",
  category: "diverging",
  colors: ["#223D45", "#376E72", "#54A2A5", "#A4CECF", "#F8F8F8", "#D6C0AB", "#B28965", "#7E5940", "#4B2E24"],
  recommendedFor: ["heatmap"],
  tags: ["muted-journals", "low-chroma", "muted", "publication", "differential", "journal-inspired", "Nature", "logFC", "fold-change", "effect-size"],
  background: "white",
  source: "Original SciPalette research expansion · Muted Journals · Nature style",
} satisfies PaletteSource;

export default palette;
