import type { PaletteSource } from "../types";

const palette = {
  name: "Nature style · Connectivity matrix",
  description: "Center the scale at zero to compare negative and positive network associations.",
  category: "diverging",
  colors: ["#32305F", "#584F90", "#8D80B2", "#C5BBD6", "#F7F6F5", "#BBDCD1", "#74B7A7", "#268375", "#005249"],
  recommendedFor: ["heatmap", "scatter"],
  tags: ["journal-inspired", "publication", "Nature", "association", "correlation", "network"],
  background: "white",
  source: "Original SciPalette research expansion · Nature-inspired figure design",
} satisfies PaletteSource;

export default palette;
