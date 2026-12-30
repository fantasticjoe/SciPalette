import type { PaletteSource } from "../types";

const palette = {
  name: "cmocean · delta",
  description: "Center differences in salinity on a common reference shared by all seasons.",
  category: "diverging",
  colors: ["#112040", "#1C529D", "#3391A9", "#97C5BE", "#FFFDCD", "#CBBB46", "#61920B", "#0B602D", "#172313"],
  recommendedFor: ["heatmap", "scatter"],
  tags: ["cmocean", "delta", "environment", "differential", "salinity"],
  background: "white",
  source: "cmocean 4.0.3 · Kristen M. Thyng",
} satisfies PaletteSource;

export default palette;
