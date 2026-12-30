import type { PaletteSource } from "../types";

const palette = {
  name: "Field transects",
  description: "Distinguish five transects in field observations. Use the same site order for measurements and distribution summaries.",
  category: "categorical",
  colors: ["#004E26", "#B98137", "#8B4367", "#4D85BF", "#4F0D00"],
  recommendedFor: ["scatter", "boxplot"],
  tags: ["figure-studies", "publication", "environment", "journal-inspired", "Science", "ecology", "field", "sites"],
  background: "white",
  source: "Original SciPalette research expansion · Figure studies · Science style",
} satisfies PaletteSource;

export default palette;
