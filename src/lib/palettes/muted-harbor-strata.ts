import type { PaletteSource } from "../types";

const palette = {
  name: "Harbor strata",
  description: "Separate three risk strata with navy, deep teal and dusty rose. Label the final plateau of each curve.",
  category: "categorical",
  colors: ["#1F263C", "#305758", "#A68487"],
  recommendedFor: ["line"],
  tags: ["muted-journals", "low-chroma", "muted", "publication", "survival", "journal-inspired", "Lancet", "print", "Kaplan-Meier", "strata", "clinical"],
  background: "white",
  source: "Original SciPalette research expansion · Muted Journals · Lancet style",
} satisfies PaletteSource;

export default palette;
