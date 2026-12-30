import type { PaletteSource } from "../types";

const palette = {
  name: "cmocean · ice",
  description: "Show increasing ice cover using a dark-to-light scale. Use a separate symbol for missing pixels.",
  category: "sequential",
  colors: ["#040613", "#212041", "#383975", "#3F57A3", "#427BB7", "#579CC3", "#79BED0", "#AFDDE1", "#EAFDFD"],
  recommendedFor: ["heatmap", "scatter"],
  tags: ["cmocean", "ice", "imaging", "environment", "ice"],
  background: "dark",
  source: "cmocean 4.0.3 · Kristen M. Thyng",
} satisfies PaletteSource;

export default palette;
