import type { PaletteSource } from "../types";

const palette = {
  name: "cmocean · tarn",
  description: "Separate negative and positive deviations with a light reference at zero. Label both directions.",
  category: "diverging",
  colors: ["#17230E", "#4F5514", "#A97731", "#DDB18E", "#FCF7F6", "#B7C3A3", "#579285", "#1A5C6F", "#101E4F"],
  recommendedFor: ["heatmap", "scatter"],
  tags: ["cmocean", "tarn", "differential", "association", "anomaly"],
  background: "white",
  source: "cmocean 4.0.3 · Kristen M. Thyng",
} satisfies PaletteSource;

export default palette;
