import type { PaletteSource } from "../types";

const palette = {
  name: "cmocean · haline",
  description: "Use the full salinity range across stations and distinguish missing measurements with a border.",
  category: "sequential",
  colors: ["#2A186C", "#2034A2", "#0F5B90", "#297789", "#3C9387", "#4FAF7E", "#78CB68", "#C1DD64", "#FDEF9A"],
  recommendedFor: ["heatmap", "scatter"],
  tags: ["cmocean", "haline", "environment", "spatial", "salinity"],
  background: "white",
  source: "cmocean 4.0.3 · Kristen M. Thyng",
} satisfies PaletteSource;

export default palette;
