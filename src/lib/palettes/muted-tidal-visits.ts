import type { PaletteSource } from "../types";

const palette = {
  name: "Tidal visits",
  description: "Compare three visit profiles with distinct tones of olive, mulberry and slate. Keep the visit axis fixed between panels.",
  category: "categorical",
  colors: ["#272814", "#5D4050", "#838DA4"],
  recommendedFor: ["line"],
  tags: ["muted-journals", "low-chroma", "muted", "publication", "time-series", "journal-inspired", "Lancet", "print", "longitudinal", "repeated-measures"],
  background: "white",
  source: "Original SciPalette research expansion · Muted Journals · Lancet style",
} satisfies PaletteSource;

export default palette;
