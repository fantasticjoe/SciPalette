import { palettes } from "./palettes";

export type AttributionKind = "collection" | "aggregator" | "original";

export interface AttributionGroup {
  key: string;
  name: string;
  /** Short label used in compact UI such as the source filter dropdown. */
  shortLabel: string;
  url?: string;
  license: string;
  kind: AttributionKind;
  description: string;
  count: number;
  /** For aggregators (paletteer): the upstream packages that contributed, with counts. */
  packages?: { name: string; count: number }[];
}

interface GroupSpec {
  key: string;
  name: string;
  shortLabel: string;
  url?: string;
  license: string;
  kind: AttributionKind;
  description: string;
  match: (source: string) => boolean;
}

const PALETTEER_SUFFIX = " (via paletteer)";

/**
 * Ordered specs. The first matching spec wins, so put specific matchers before
 * the catch-all "original" group.
 */
const GROUP_SPECS: GroupSpec[] = [
  {
    key: "figure-notes",
    name: "SciPalette Figure Notes",
    shortLabel: "Figure Notes · Xiaohongshu",
    license: "MIT (SciPalette designs only)",
    kind: "original",
    description: "Original palettes inspired by five Xiaohongshu posts on journal figures. Each study credits the author and links to the paper when we could identify it. The source swatches stay separate from the catalog and its packages. The collected palettes have their own downloads and post credits.",
    match: s => s.startsWith("Original SciPalette research expansion · Figure Notes"),
  },
  {
    key: "muted-journals",
    name: "SciPalette Muted Journals",
    shortLabel: "Muted Journals",
    license: "MIT (part of SciPalette)",
    kind: "original",
    description: "Low-chroma palettes for scientific figures. We separated groups by lightness and hue and checked each design on its intended background. Journal names indicate stylistic references only. The designs are independent of the publishers.",
    match: s => s.startsWith("Original SciPalette research expansion · Muted Journals"),
  },
  {
    key: "figure-studies",
    name: "SciPalette Figure Studies",
    shortLabel: "Figure Studies",
    license: "MIT (part of SciPalette)",
    kind: "original",
    description: "Original designs for ten research tasks. Peer groups use comparable chroma, while ordered scales follow a consistent lightness direction. Some studies draw on the library’s journal styles. No publisher endorsement is implied.",
    match: s => s.startsWith("Original SciPalette research expansion · Figure studies"),
  },
  {
    key: "petroff",
    name: "Petroff color cycles",
    shortLabel: "Petroff",
    url: "https://github.com/mpetroff/accessible-color-cycles",
    license: "CC0 1.0 · Matthew A. Petroff",
    kind: "collection",
    description: "The published 6, 8 and 10 color cycles from Accessible Color Sequences for Data Visualization. Their order comes from a model combining preference and accessibility constraints. The anonymous survey also supplies our analysis of pairwise choices.",
    match: s => s.startsWith("Petroff ·"),
  },
  {
    key: "cmocean",
    name: "cmocean",
    shortLabel: "cmocean",
    url: "https://matplotlib.org/cmocean/",
    license: "MIT · Kristen M. Thyng",
    kind: "collection",
    description: "Nine samples of each selected scientific color map from cmocean 4.0.3. See Thyng et al., True Colors of Oceanography (2016), for the original oceanographic applications.",
    match: s => s.startsWith("cmocean "),
  },
  {
    key: "journal-inspired",
    name: "SciPalette journal-inspired figures",
    shortLabel: "Journal adaptations",
    url: "https://nanx.me/ggsci/articles/ggsci.html",
    license: "MIT (part of SciPalette)",
    kind: "original",
    description: "Original adaptations for specific figure types, informed by the journal families in ggsci and the existing SciPalette collections. These are independent designs and carry no publisher endorsement.",
    match: (s) => s.includes("Original SciPalette research expansion ·") && s.endsWith("-inspired figure design"),
  },
  {
    key: "scientific-maps",
    name: "Scientific colour maps 8.0",
    shortLabel: "Scientific colour maps",
    url: "https://doi.org/10.5281/zenodo.8035877",
    license: "MIT · Fabio Crameri",
    kind: "collection",
    description: "Nine evenly spaced samples per map from Fabio Crameri’s Scientific colour maps 8.0, distributed through cmcrameri 1.9. Cite the original maps when using these samples.",
    match: (s) => s.startsWith("Scientific colour maps "),
  },
  {
    key: "colorlab",
    name: "ColorLab (lab.peptide.ink)",
    shortLabel: "ColorLab",
    url: "https://lab.peptide.ink/color/",
    license: "Community collection — attributed to ColorLab",
    kind: "collection",
    description:
      "Community-curated scientific palettes from the ColorLab tool on lab.peptide.ink, with poetic Chinese names alongside journal and colormap standards.",
    match: (s) => s === "lab.peptide.ink",
  },
  {
    key: "paletteer",
    name: "paletteer R ecosystem",
    shortLabel: "paletteer",
    url: "https://github.com/EmilHvitfeldt/paletteer",
    license: "Per-package upstream licenses — see each package",
    kind: "aggregator",
    description:
      "The paletteer project aggregates palettes from many R packages (MetBrewer, MoMAColors, wesanderson, ggsci, rcartocolor, nationalparkcolors, and more). Each palette keeps its upstream package's license.",
    match: (s) => s.includes(PALETTEER_SUFFIX),
  },
  {
    key: "lcpmgh",
    name: "lcpmgh/colors",
    shortLabel: "lcpmgh/colors",
    url: "https://github.com/lcpmgh/colors",
    license: "MIT",
    kind: "collection",
    description:
      "A widely used Chinese academic palette reference (community submissions plus ggsci and grDevices selections), released under the MIT license.",
    match: (s) => s.includes("lcpmgh/colors"),
  },
  {
    key: "amfe",
    name: "color.amfe.space",
    shortLabel: "amfe.space",
    url: "https://color.amfe.space",
    license: "Community collection — attributed to color.amfe.space",
    kind: "collection",
    description:
      "Community-curated aesthetic palettes with Chinese names, published through the color.amfe.space tool.",
    match: (s) => s === "color.amfe.space",
  },
  {
    key: "bioinformatics",
    name: "Chinese traditional colors (bioinformatics.com.cn)",
    shortLabel: "Chinese traditional",
    url: "https://www.bioinformatics.com.cn/static/others/colorsets/colors.html",
    license: "Traditional color references — via bioinformatics.com.cn",
    kind: "collection",
    description:
      "Traditional Chinese color sets referenced from the bioinformatics.com.cn color-set collection.",
    match: (s) => s.includes("bioinformatics.com.cn"),
  },
];

const ORIGINAL_GROUP: Omit<AttributionGroup, "count"> = {
  key: "original",
  name: "Original SciPalette palettes",
  shortLabel: "Original",
  url: "https://github.com/fantasticjoe/SciPalette",
  license: "MIT (part of SciPalette)",
  kind: "original",
  description:
    "Palettes designed for SciPalette — perceptual research expansions and figure-oriented sets — plus long-standing scientific standards such as Okabe–Ito and matplotlib-inspired colormaps.",
};

function packageOf(source: string): string {
  return source.slice(0, source.length - PALETTEER_SUFFIX.length).trim();
}

/** Classify a palette's `source` string into an attribution group key. */
export function getPaletteSourceGroup(source: string | undefined): string {
  const value = (source ?? "").trim();
  if (!value) return ORIGINAL_GROUP.key;
  return GROUP_SPECS.find((spec) => spec.match(value))?.key ?? ORIGINAL_GROUP.key;
}

/**
 * Aggregate the live palette catalog into attribution groups so counts always
 * reflect the actual library. Groups are returned sorted by palette count.
 */
export function buildAttributionGroups(): AttributionGroup[] {
  const counts = new Map<string, number>();
  const packageCounts = new Map<string, number>();

  for (const palette of palettes) {
    const source = (palette.source ?? "").trim();
    const key = getPaletteSourceGroup(source);
    counts.set(key, (counts.get(key) ?? 0) + 1);

    if (key === "paletteer") {
      const pkg = packageOf(source);
      packageCounts.set(pkg, (packageCounts.get(pkg) ?? 0) + 1);
    }
  }

  const packages = [...packageCounts.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));

  const groups: AttributionGroup[] = GROUP_SPECS.map((spec) => ({
    key: spec.key,
    name: spec.name,
    shortLabel: spec.shortLabel,
    url: spec.url,
    license: spec.license,
    kind: spec.kind,
    description: spec.description,
    count: counts.get(spec.key) ?? 0,
    packages: spec.key === "paletteer" ? packages : undefined,
  }));

  groups.push({ ...ORIGINAL_GROUP, count: counts.get(ORIGINAL_GROUP.key) ?? 0 });

  return groups.filter((group) => group.count > 0).sort((a, b) => b.count - a.count);
}

export const attributionGroups: AttributionGroup[] = buildAttributionGroups();

export const totalAttributedPalettes: number = palettes.length;

/** Options for the palette browser source/collection filter, sorted by size. */
export const sourceFilterOptions: { value: string; label: string }[] = [
  { value: "all", label: "All sources" },
  ...attributionGroups.map((group) => ({ value: group.key, label: group.shortLabel })),
];
