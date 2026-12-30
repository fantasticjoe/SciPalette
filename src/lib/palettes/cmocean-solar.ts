import type { PaletteSource } from "../types";

const palette = {
  name: "cmocean · solar",
  description: "Compare irradiance fields across dates with a common calibration and a bright high end.",
  category: "sequential",
  colors: ["#331418", "#5B2023", "#822D22", "#A04519", "#B66413", "#C78616", "#D4AB23", "#DDD236", "#E1FD4B"],
  recommendedFor: ["heatmap", "scatter"],
  tags: ["cmocean", "solar", "imaging", "environment", "radiation"],
  background: "dark",
  source: "cmocean 4.0.3 · Kristen M. Thyng",
} satisfies PaletteSource;

export default palette;
