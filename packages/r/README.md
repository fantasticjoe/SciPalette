# scipalette (R package)

Publication-ready scientific color palettes for R — the R companion to the
[SciPalette](https://scipalette.fantasticjoe.com) web library and
[Python package](../python). Bundles 800+ curated, colorblind-aware palettes and
queries them offline, with perceptual (OKLab) resampling and `ggplot2` scales.

## Install

Not yet on CRAN — install from this repository:

```r
# install.packages("remotes")
remotes::install_github("fantasticjoe/SciPalette", subdir = "packages/r")
```

Or from a local clone:

```r
# install.packages("remotes")
remotes::install_local("packages/r")
# or:  R CMD INSTALL packages/r
```

Only `jsonlite` is required; `ggplot2` is optional (used by the scale helpers).

## Usage

```r
library(scipalette)

sp_colors("Okabe-Ito")
#> "#E69F00" "#56B4E9" "#009E73" "#F0E442" "#0072B2" "#D55E00" "#CC79A7" "#000000"

# browse / filter
head(sp_list(category = "diverging", colorblind_safe = TRUE))

# resample a ramp to exactly n colors (OKLab interpolation)
sp_resample("Viridis Heatmap", 7)
ramp <- sp_ramp("Viridis Heatmap")   # like colorRampPalette
ramp(20)

# ggplot2 scales
library(ggplot2)
ggplot(mtcars, aes(wt, mpg, colour = factor(cyl))) +
  geom_point() +
  scale_colour_scipalette("Okabe-Ito")

ggplot(faithfuld, aes(waiting, eruptions, fill = density)) +
  geom_raster() +
  scale_fill_scipalette("Viridis Heatmap", discrete = FALSE)
```

## Functions

| Function | Purpose |
| --- | --- |
| `sp_palettes()` | All palette records |
| `sp_list(...)` | Browse as a data frame; filter by `category`, `colorblind_safe`, `min_colors`, `source` |
| `sp_palette(name_or_id)` | One palette record |
| `sp_colors(name_or_id)` | Hex colors of a palette |
| `sp_resample(name_or_id, n)` | Exactly `n` colors, OKLab-interpolated |
| `sp_ramp(name_or_id)` | A `colorRampPalette`-style function |
| `scale_colour_scipalette()`, `scale_color_scipalette()`, `scale_fill_scipalette()` | ggplot2 scales (`discrete = TRUE/FALSE`) |

## Refreshing the bundled data

The palette data lives in `inst/extdata/palettes.json`, generated from the site
catalog. From the repo root:

```bash
npm run build                              # refresh dist/palettes/catalog.json
Rscript packages/r/scripts/generate_data.R
```

Licensed MIT. Palettes retain the attribution of their upstream sources — see the
site's [Credits](https://scipalette.fantasticjoe.com/credits/) page.
