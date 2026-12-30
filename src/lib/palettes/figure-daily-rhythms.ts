import type { PaletteSource } from "../types";

const palette = {
  name: "Daily rhythms",
  description: "Track four daily profiles on a common time axis. Label the lines at their endpoints and mark the sampling times.",
  category: "categorical",
  colors: ["#7C203D", "#9E8205", "#03246A", "#0079B4"],
  recommendedFor: ["line"],
  tags: ["figure-studies", "publication", "time-series", "longitudinal", "circadian", "series"],
  background: "white",
  source: "Original SciPalette research expansion · Figure studies",
} satisfies PaletteSource;

export default palette;
