import type { PaletteSource } from "../types";

const palette = {
  name: "Three trial arms",
  description: "Use navy for the control arm, then brick and sage for the two interventions. Keep the same fill order at follow-up.",
  category: "categorical",
  colors: ["#001A4D", "#7C2F26", "#659965"],
  recommendedFor: ["boxplot", "bar"],
  tags: ["figure-studies", "publication", "clinical", "print", "journal-inspired", "Lancet", "trial", "groups", "interventions"],
  background: "white",
  source: "Original SciPalette research expansion · Figure studies · Lancet style",
} satisfies PaletteSource;

export default palette;
