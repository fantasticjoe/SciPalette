import type { PaletteSource } from "../types";

const palette = {
  name: "Live traces",
  description: "Separate three sensor traces on a dark display. Use a shared time origin and label each trace with the sensor ID.",
  category: "categorical",
  colors: ["#31F7EC", "#A34E8F", "#DB9700"],
  recommendedFor: ["line"],
  tags: ["figure-studies", "publication", "time-series", "longitudinal", "sensors", "dark"],
  background: "dark",
  source: "Original SciPalette research expansion · Figure studies",
} satisfies PaletteSource;

export default palette;
