import type { PaletteSource } from "../types";

const palette = {
  name: "Circadian ink",
  description: "Follow four daily rhythms. Assign a distinct line pattern to each series and label the sampling times.",
  category: "categorical",
  colors: ["#183018", "#856A97", "#424D78", "#AD815B"],
  recommendedFor: ["line"],
  tags: ["muted-journals", "low-chroma", "muted", "publication", "time-series", "journal-inspired", "Science", "longitudinal", "circadian", "rhythms"],
  background: "white",
  source: "Original SciPalette research expansion · Muted Journals · Science style",
} satisfies PaletteSource;

export default palette;
