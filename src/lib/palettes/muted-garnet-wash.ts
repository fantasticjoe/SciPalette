import type { PaletteSource } from "../types";

const palette = {
  name: "Garnet wash",
  description: "Show increasing abundance from pale blush to deep garnet. Use a separate mark for missing measurements.",
  category: "sequential",
  colors: ["#FAF6F6", "#E3D3D1", "#CDB1AF", "#BA8E93", "#A56C7E", "#825276", "#5E3B68", "#3D284A", "#1F162C"],
  recommendedFor: ["heatmap"],
  tags: ["muted-journals", "low-chroma", "muted", "publication", "expression", "journal-inspired", "Nature", "RNA", "abundance", "counts"],
  background: "white",
  source: "Original SciPalette research expansion · Muted Journals · Nature style",
} satisfies PaletteSource;

export default palette;
