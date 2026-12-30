import type { PaletteSource } from "../types";

const palette = {
  name: "Habitat classes",
  description: "Compare six habitat classes. Use the same class names and legend order on maps and abundance charts.",
  category: "categorical",
  colors: ["#00174B", "#968F32", "#8D4B00", "#C2749A", "#006666", "#562E67"],
  recommendedFor: ["bar", "boxplot"],
  tags: ["figure-studies", "publication", "environment", "ecology", "habitats", "land-cover"],
  background: "white",
  source: "Original SciPalette research expansion · Figure studies",
} satisfies PaletteSource;

export default palette;
