# SciPalette

> A curated, publication-ready color palette library for researchers.

English | [简体中文](./README.md)

[![CI](https://github.com/fantasticjoe/SciPalette/actions/workflows/ci.yml/badge.svg)](https://github.com/fantasticjoe/SciPalette/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![Deploy](https://github.com/fantasticjoe/SciPalette/actions/workflows/deploy.yml/badge.svg)](https://github.com/fantasticjoe/SciPalette/actions/workflows/deploy.yml)

## Overview

SciPalette is a static palette library built for scientific visualization. It offers 940 palettes for research papers, single-cell atlases, medical statistics, bioinformatics figures, and other publication figures where color needs to be readable, accessible, and easy to reuse.

Primary users include researchers, bioinformaticians, data scientists, and medical statisticians.

### Palette sources

The 940 palettes come from these collections and original designs.

- ColorLab ([lab.peptide.ink](https://lab.peptide.ink)) — 171
- paletteer R ecosystem (MetBrewer, MoMAColors, wesanderson, ggsci, rcartocolor, …) — 373
- [lcpmgh/colors](https://github.com/lcpmgh/colors) — 142
- [color.amfe.space](https://color.amfe.space) — 49
- Chinese traditional colors ([bioinformatics.com.cn](https://www.bioinformatics.com.cn)) — 20
- Original SciPalette collection and earlier research expansion — 45
- SciPalette journal-inspired designs — 36
- SciPalette Figure Studies — 30
- SciPalette Muted Journals — 30
- SciPalette Figure Notes — 10
- [Scientific colour maps 8.0](https://doi.org/10.5281/zenodo.8035877) by Fabio Crameri — 16 sampled maps
- [cmocean 4.0.3](https://matplotlib.org/cmocean/) by Kristen M. Thyng — 15 sampled maps
- [Accessible color cycles](https://github.com/mpetroff/accessible-color-cycles) by Matthew A. Petroff — 3

See [Credits](https://scipalette.fantasticjoe.com/credits/) and the [sampling and design notes](docs/PALETTE_RESEARCH.md). The journal-inspired palettes are independent designs without publisher endorsement.

## Features

- [Figure Notes](https://scipalette.fantasticjoe.com/research/figure-notes/) pairs five Xiaohongshu references with ten original designs. Compare selected source swatches with sample figures, read the Chinese guidance and follow the post and paper links.
- [Collected palettes](https://scipalette.fantasticjoe.com/research/figure-notes/collection/) has 150 references separate from the 940 catalog palettes. [Batch 3](https://scipalette.fantasticjoe.com/research/figure-notes/collection/?batch=3) collects 50 palettes from 23 papers, including [27 used in UMAP plots](https://scipalette.fantasticjoe.com/research/figure-notes/collection/?batch=3&umap=1) with up to 36 colors. Set a minimum color count, preview small points and check the original figure and readability on white. Batches 1 and 2 cover 100 sets from 50 Xiaohongshu posts by 42 accounts. [Batch 2](https://scipalette.fantasticjoe.com/research/figure-notes/collection/?batch=2) includes 47 sets with low mean chroma, 16 of them muted throughout. Download one batch or all references as SVG, CSV or JSON.
- [Muted Journals](https://scipalette.fantasticjoe.com/research/muted-journals/) offers 22 categorical palettes and eight scales in a restrained range of colors. Filter to see the eight sets that pass our grayscale check for group marks.
- [Figure Studies](https://scipalette.fantasticjoe.com/research/figure-studies/) compares three original designs for each of ten research tasks. Preview grayscale and color vision simulations, then download the collection as a labeled SVG sheet, CSV or JSON.

- [Palette analysis](https://scipalette.fantasticjoe.com/analysis/) explores 22,415 public survey choices by set size and weighting. Browse clusters of similar palettes, or download the measurements. See the [methods and reproduction guide](docs/PALETTE_QUALITY.md).
- [Palette Checker](https://scipalette.fantasticjoe.com/checker/) screens separation, background contrast, lightness order and balance according to the intended use. The [library filter](https://scipalette.fantasticjoe.com/palettes/?qc=clear) finds palettes that meet every applicable check.

- **940 palettes** across categorical, sequential, diverging, and heatmap families, curated from multiple scientific and community collections.
- The [**research guide**](https://scipalette.fantasticjoe.com/research/) covers ten scenarios, including single-cell analysis, spatial data, survival curves and time series. Combine **Journal styles** with a scenario to find [survival curves for journal figures](https://scipalette.fantasticjoe.com/palettes/?journal=1&scenario=survival).
- **Free-text search plus multi-dimensional filtering** by category, plot type, color count, automatically calculated colorblind-safe status, and source collection. Categorical palettes are filtered by minimum supported group count, so larger palettes can serve smaller categorical figures.
- **Scientific plot previews** for recommended use cases such as bar, line, scatter, UMAP, heatmaps, volcano plots, box plots, and stepwise survival curves.
- **Color vision simulation** on palette detail pages with Original, Protanopia, Deuteranopia, and Tritanopia previews.
- **Grayscale contrast checks** on palette detail pages to estimate whether colors remain separable in print or low-saturation viewing conditions.
- **Art2Pal Palette** extracts color style from PNG, JPEG, or WebP images locally in the browser and rebuilds it into categorical, sequential, diverging, and neutral scientific palettes.
- **About and design philosophy** explaining SciPalette's color principles, Art2Pal's design philosophy, the origins of the cypress-green accent in *Wheat Field with Cypresses*, and the Logo system shared by the browser tab, navigation, About page, and footer.
- **One-click copying** for HEX values, plus quick Python and R copy actions on palette cards.
- **Code and file export** for HEX, Python/matplotlib, R/ggplot2, Scanpy, Seurat, GraphPad Prism, and downloadable Adobe ASE files.
- **Focused pages** for the palette library, recommendation assistant, comparison view, Art2Pal, contribution workflow, and About content, with direct navigation and footer links.
- **User-submitted palettes** through a GitHub Issue entry point on the Contribute page, with support for Art2Pal's SciPalette contribution JSON.
- **Paper figure inspiration collection** through the Contribute page for DOI, paper URL, figure reference, and citation notes worth studying for future palette design.
- **Local palette recommendation assistant** on the Recommend page that scores palettes by plot type, palette family, color count, background, automatic colorblind score, and research intent.
- **Palette comparison view** on the Compare page for comparing two palettes by use-case overlap, color count, tags, grayscale contrast, and swatches.
- **Colorblind accessibility scoring** calculates `colorblindScore` from color-vision simulation, OKLab separability, and high-risk hue-pair penalties, then classifies palettes as safe, caution, or unsafe.
- **Static deployment** through Astro, suitable for GitHub Pages and other static hosts.
- **Responsive UI** for desktop, tablet, and mobile browsing.

## Use in code (Python package)

[`packages/python`](./packages/python) ships a local Python package, `scipalette`, that bundles every palette for direct use in matplotlib and other plotting libraries (**not yet published to PyPI** — install from source):

```bash
pip install -e "packages/python[mpl]"
```

```python
import scipalette
scipalette.get_colors("Nature Muted 8")        # ['#4E79A7', ...]
scipalette.resample("Viridis Heatmap", 12)     # resample the ramp to 12 colors
scipalette.register_cmaps()                     # register as matplotlib colormaps (sci:<name>)
```

## Use in code (R package)

[`packages/r`](./packages/r) is an R package, `scipalette`, exposing every palette to R plots with built-in `ggplot2` scales (**not yet on CRAN** — install from source):

```r
remotes::install_github("fantasticjoe/SciPalette", subdir = "packages/r")
```

```r
library(scipalette)
sp_colors("Okabe-Ito")                 # c("#E69F00", ...)
sp_resample("Viridis Heatmap", 12)     # resample the ramp to 12 colors (OKLab)
ggplot2::ggplot(mtcars, ggplot2::aes(wt, mpg, colour = factor(cyl))) +
  ggplot2::geom_point() + scale_colour_scipalette("Okabe-Ito")
```

## Use with an AI agent (Claude Code skill)

[`skills/scipalette`](./skills/scipalette) is a Claude Code skill: while an agent writes plotting code, it queries the 940 palettes and returns paste-ready matplotlib/ggplot2/hex output. This repository is also a plugin marketplace, so it installs in one command:

```text
/plugin marketplace add fantasticjoe/SciPalette
/plugin install scipalette@scipalette
```

See the site's [`/skill/`](https://scipalette.fantasticjoe.com/skill/) page for the full introduction.

## Tech Stack

| Technology | Version | Purpose |
| --- | --- | --- |
| Astro | 5 | Static site framework |
| React | 19 | Interactive components |
| TypeScript | 5 | Types and type checking |
| Tailwind CSS | 4 | Styling |
| Lucide React | 1 | Icons |

## Getting Started

### Requirements

- Node.js >= 22.0.0
- npm

### Local Development

```bash
git clone https://github.com/fantasticjoe/SciPalette.git
cd SciPalette
npm install
npm run dev
```

Astro prints the development URL in the terminal, usually http://localhost:4321/.

### Build and Preview

```bash
npm run test
npm run audit:palettes
npm run typecheck
npm run build
npm run test:build
npm run preview
```

Run `npx playwright install chromium` once, then `npm run test:e2e` after a build. With an existing Chrome installation use `PLAYWRIGHT_CHANNEL=chrome npm run test:e2e`. Browser tests start their own local preview.

`npm run build` writes the static site to `dist/`. The live site is served from the custom-domain root, so asset and page links use root-relative paths.

`npm run audit:palettes` blocks structural errors, duplicated sets and count variants of research designs. Use `npm run audit:palettes -- --details` for advisory figure checks. To reproduce the preference study, see [the optional offline workflow](docs/PALETTE_QUALITY.md).

### Lightweight Palette Catalog

The built site exposes `/palettes/catalog.json` as a compact catalog for external scripts, Codex skills, and plotting tools. It includes only recommendation fields such as `id`, name, category, HEX colors, use cases, tags, colorblind score, background, and detail-page URL. It does not include page components, source files, or the full color-vision report.

Even if the repository grows to hundreds or thousands of palette files, external recommendation tools should not clone or scan the full repository. They should read the live catalog first and fall back to a bundled catalog snapshot when offline.

## Project Structure

```text
scipalette/
├── src/
│   ├── pages/
│   │   ├── index.astro              # Home page and browser entry
│   │   ├── about.astro              # About page, design philosophy, site palette, and Logo system
│   │   ├── art2pal/index.astro      # Art2Pal Palette local image-to-palette tool
│   │   ├── palettes/index.astro     # Full palette browser page for search, filters, and browsing only
│   │   ├── palettes/[id].astro      # Static palette detail pages
│   │   ├── research/index.astro     # Palettes grouped by research use
│   │   ├── recommend/index.astro    # Local palette recommendation assistant
│   │   ├── compare/index.astro      # Palette comparison page
│   │   └── contribute/index.astro   # Palette submission and paper inspiration entry points
│   ├── layouts/
│   │   └── BaseLayout.astro         # HTML shell and SEO meta
│   ├── components/
│   │   ├── SiteHeader.astro         # Global navigation
│   │   ├── SiteFooter.astro         # Shared site footer
│   │   ├── SiteMark.astro           # Shared site logo sourced from favicon.svg
│   │   ├── PaletteContributionPanel.astro # User-submitted palette entry point
│   │   ├── PaperInspirationPanel.astro # DOI and paper figure inspiration entry point
│   │   ├── PaletteBrowser.tsx       # Full browser-page state composition
│   │   ├── PaletteRecommendationPanel.tsx # Local palette recommendation panel
│   │   ├── PaletteComparisonPanel.tsx # Palette comparison panel
│   │   ├── HeroSection.astro        # Home hero
│   │   ├── PaletteLibrarySection.tsx # Filterable palette library section
│   │   ├── FeaturedPaletteSections.tsx # Featured home sections
│   │   ├── PaletteFilters.tsx       # Search and filter controls
│   │   ├── PaletteDetailHeader.astro # Detail title and metadata
│   │   ├── PaletteColorSection.astro # Detail color section
│   │   ├── PalettePreviewSection.astro # Detail plot preview section
│   │   ├── PaletteExportSection.astro # Detail export section
│   │   ├── SimilarPalettesSection.astro # Similar palette section
│   │   ├── PaletteGrid.tsx          # Palette card grid
│   │   ├── PaletteCard.tsx          # Palette card
│   │   ├── ColorSwatch.tsx          # Color swatch display and copy
│   │   ├── PlotPreview.tsx          # Scientific plot previews
│   │   ├── ColorVisionPreview.tsx   # Color vision deficiency simulation preview
│   │   ├── GrayscaleContrastPanel.tsx # Grayscale contrast check panel
│   │   ├── CodeExport.tsx           # Multi-format code export
│   │   ├── CopyButton.tsx           # Copy button
│   │   └── BadgeList.tsx            # Badge list
│   ├── lib/
│   │   ├── site.ts                  # Site constants and navigation links
│   │   ├── homepage.ts              # Home-page derived data and grouping logic
│   │   ├── filter-options.ts        # Filter option configuration
│   │   ├── palettes/                # Individual palette files and aggregate entry
│   │   ├── art2pal/                 # Art2Pal color-space, clustering, generation, and export logic
│   │   ├── palette-recommendations.ts # Local recommendation scoring and presets
│   │   ├── palette-comparison.ts    # Palette comparison metrics
│   │   ├── palette-utils.ts         # Filtering, export, and similarity helpers
│   │   ├── color-vision.ts          # Color vision simulation matrices and palette conversion
│   │   ├── grayscale-contrast.ts    # Grayscale luminance and contrast checks
│   │   ├── adobe-ase.ts             # Adobe ASE binary export
│   │   ├── types.ts                 # TypeScript types
│   │   └── research.ts              # Research scenarios and journal filters
│   └── styles/
│       └── global.css               # Tailwind and global design variables
├── public/
│   └── images/                      # Static image assets, including the Wheat Field WebP
├── .github/workflows/               # CI, deploy, and release workflows
├── docs/ARCHITECTURE.md             # Architecture and contribution boundaries
├── astro.config.ts                  # Astro config
├── package.json
├── CONTRIBUTING.md
├── LICENSE
└── README.md
```

For contribution boundaries and architecture notes, see [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md).

## Adding a Palette

Curated palettes are split one file per palette so the library can scale to hundreds or thousands of palettes without one oversized data file.

To add or update a palette, edit `src/lib/palettes/<palette-name>.ts` and register the import in `src/lib/palettes/index.ts`. Do not hand-write an `id` in the source file; detail-page routes use short stable IDs derived from the registration key in `src/lib/palettes/index.ts`, so routine name, description, or color edits are not exposed directly in the URL:

```ts
{
  name: "Your Palette Name",
  description: "Describe where this palette works best.",
  category: "categorical",
  colors: ["#4E79A7", "#F28E2B", "#E15759"],
  recommendedFor: ["bar", "scatter"],
  tags: ["publication", "multi-group"],
  background: "white",
  source: "Optional source note"
}
```

Relevant types:

```ts
type PaletteCategory = "categorical" | "sequential" | "diverging" | "heatmap";

type PlotType =
  | "bar"
  | "line"
  | "scatter"
  | "umap"
  | "heatmap"
  | "volcano"
  | "boxplot";

type PaletteSource = {
  name: string;
  description: string;
  category: PaletteCategory;
  colors: string[];
  recommendedFor: PlotType[];
  tags: string[];
  background: "white" | "light" | "dark";
  source?: string;
};
```

After registration, the materialized `Palette` automatically includes:

```ts
colorblindSafe: boolean;
colorblindScore: number;
colorblindReport: ColorblindAccessibilityReport;
```

Contributors should not write `colorblindSafe` in source files or contribution JSON. SciPalette calculates the colorblind accessibility score and classification during registration.

After adding a palette, run:

```bash
npm run test
npm run audit:palettes
npm run typecheck
npm run build
npm run sync:catalog
npm run test:build
```

See [CONTRIBUTING.md](./CONTRIBUTING.md) for the contribution workflow.

## Roadmap

- [x] Extract palettes from uploaded images
- [x] Color vision deficiency simulation
- [x] Automatic colorblind accessibility scoring
- [x] Grayscale contrast checks
- [x] Adobe ASE export
- [x] CSS variable export
- [x] User-submitted palettes
- [x] DOI / paper figure inspiration collection
- [x] Local palette recommendation assistant
- [x] Palette comparison view

## Contributing

Contributions of new palettes, bug fixes, and documentation improvements are welcome. Please read [CONTRIBUTING.md](./CONTRIBUTING.md) and [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md).

## License

MIT, see [LICENSE](./LICENSE).
