import type { PaletteSource } from "../types";

const palette = {
  name: "cmocean · tempo",
  description: "Encode elapsed time with an ordered teal scale. Add timestamps for selected observations.",
  category: "sequential",
  colors: ["#FFF6F4", "#D2D9C7", "#A1C1A1", "#69AB89", "#2A937F", "#117777", "#1B5968", "#1B3C56", "#151D44"],
  recommendedFor: ["heatmap", "scatter", "line"],
  tags: ["cmocean", "tempo", "time-series", "environment", "elapsed"],
  background: "white",
  source: "cmocean 4.0.3 · Kristen M. Thyng",
} satisfies PaletteSource;

export default palette;
