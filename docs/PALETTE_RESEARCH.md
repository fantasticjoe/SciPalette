# Palette research and sampling

## Journal styles

The 36 `journal-*.ts` palettes are independent SciPalette designs. Nature, Science, Cell, NEJM, The Lancet, JAMA, JCO and BMJ identify stylistic references. No publisher endorsement is implied. The [ggsci gallery](https://nanx.me/ggsci/articles/ggsci.html) and earlier community entries provide context for these families. The [Nature figure guide](https://research-figure-guide.nature.com/figures/building-and-exporting-figure-panels/) and [Crameri, Shephard and Heron](https://www.nature.com/articles/s41467-020-19160-7) inform our approach to redundant encodings and color order.

The **Journal styles** filter combines these designs with 22 existing journal-related entries, 12 Figure Studies, all 30 Muted Journals designs and 10 Figure Notes. This brings the total to 110. **Source** separates the originals from the community collections. **Research use** matches scenario tags and selected existing annotations through `src/lib/research.ts`. A palette can serve more than one use.

| Research use | Example | What to check in the figure |
| --- | --- | --- |
| Clinical groups | NEJM style · Trial arms | Keep group colors consistent across the paper. |
| Survival curves | NEJM style · Survival curves | Add direct labels or line patterns to separate overlapping curves. |
| Single-cell analysis | Cell style · Lineage branches | Reserve distinct hues for discrete groups. |
| Spatial data | Nature style · Spatial abundance | Compare panels with the same legend and value range. |
| Differential analysis | Nature style · Fold changes | Give decreases and increases distinct hues and keep the middle quiet. |
| Expression and abundance | Cell style · Marker expression | Order intensity by lightness. |
| Correlation and association | JAMA style · Adjusted association | Place the neutral color at zero for signed coefficients. |
| Imaging and microscopy | Science style · Photon intensity | Check the faintest visible sample on the intended background. |
| Time series | Science style · Longitudinal groups | Pair each series with a distinct line pattern. |
| Climate and ecology | Science style · Climate anomaly | Specify the reference period and center the legend on zero. |

## Figure Notes

[Figure Notes](https://scipalette.fantasticjoe.com/research/figure-notes/) connects five posts selected from a Xiaohongshu search for “顶刊配色” with ten SciPalette designs. This is a small editorial selection. Ranking, likes and saves did not enter the preference model. We recorded selected color labels from the covers, translating printed RGB triplets to HEX where needed. The figures on SciPalette use synthetic data.

| Author and post | Observation | Paper identified from the post |
| --- | --- | --- |
| [自由巯基-](https://www.xiaohongshu.com/explore/69c26d900000000022000339) | Repeat blue, teal and yellow across panels. | [Water Research, 2026](https://doi.org/10.1016/j.watres.2026.125775) |
| [科研绘图酱](https://www.xiaohongshu.com/explore/68d128b2000000001300b695) | Group related subtypes by hue. | [Nature, 2025](https://doi.org/10.1038/s41586-025-09435-8) |
| [slandarer](https://www.xiaohongshu.com/explore/6b0fe3a9000000002c022bce) | Use cool and warm ends of a continuous scale. | [Nature, 2024](https://doi.org/10.1038/s41586-024-08368-y) |
| [花本兰](https://www.xiaohongshu.com/explore/6a4dd901000000002103ddc8) | Pair mint greens with blues. | Unconfirmed |
| [一只灯泡君](https://www.xiaohongshu.com/explore/687105d10000000012015ce9) | Repeat rose and blue in points, bars and lines. | Unconfirmed |

The links credit the posted references. A DOI identifies the cited article. Neither a journal nor an author endorsed these designs. The website stores no post images or session links. Xiaohongshu may require sign-in. The author and original title on each entry also support lookup by search.

Only the ten independent designs enter the library, similarity analysis, recommendations and package catalogs. The new CSV and JSON include the original title, author, public post link and an optional paper DOI. Blue, teal and gold in the first reference give a minimum contrast of 1.90 against white at full opacity. Gauge stations uses deeper tones that reach 3.34 after rounding. This comparison concerns opaque marks on white and does not evaluate the original published figure.

### Collected palettes

[Collected palettes](https://scipalette.fantasticjoe.com/research/figure-notes/collection/) is a separate reference gallery. The first selection contains 50 complete sets from 14 Xiaohongshu posts by 10 accounts. We reviewed labeled swatches on covers and in individual posts found through “科研配色合集”, “科研配色 30组” and “科研配色 两组配色”. One sheet can contribute several independently labeled sets. Two sheets account for 33 of the 50 selections, so the mix reflects those sources in particular. The collection contributes no popularity data to the preference model.

[Batch 2](https://scipalette.fantasticjoe.com/research/figure-notes/collection/?batch=2) collects 50 sets from 36 posts by 32 accounts whose displayed names do not appear in the first selection. No account supplies more than four. Searches included “低饱和科研配色”, “双色科研配色 顶刊 两组” and “中国传统色 低饱和 双色搭配 色卡”. Ten sets come from posts about scientific plots. The remaining 40 are design palettes with research uses suggested by SciPalette. The [second source list](../src/lib/reference-sheets-02.ts) identifies the origin of each set. The collection covers all ten research uses. Batch 2 includes 13 categorical sets, 28 sequential scales and nine diverging scales. Two-color sequential scales provide endpoints for interpolation.

[Batch 3](https://scipalette.fantasticjoe.com/research/figure-notes/collection/?batch=3) contains 50 categorical sets from 23 articles published in Nature, Nature Genetics, Nature Biotechnology, Nature Methods, Nature Immunology, Nature Neuroscience and Nature Medicine. [27 UMAP sets](https://scipalette.fantasticjoe.com/research/figure-notes/collection/?batch=3&umap=1) appear in a published UMAP, including 19 with at least ten colors. The largest are [Marečková et al., Fig. 1c](https://doi.org/10.1038/s41588-024-01873-w) with 36 cell states and [Miyoshi et al., Fig. 1e](https://doi.org/10.1038/s41588-024-01961-x) with 30 groups. Multiple panels can share one key. Distinct keys in the same panel include the variable in the location.

For each [paper](../src/lib/paper-figures.ts), use the DOI and PMCID to identify the article. Open the archived PDF at the one-based page in the record and check the figure caption, including captions on adjacent pages. Follow the printed order of legend swatches or keyed bars, using numeric order for numbered keys. Read opaque vector fills as RGB and round each channel to eight bits. Check the rendered figure for neutral, black and unassigned categories. Preserve the published colors, which may differ from the authors’ code. Do not sample blended points or infer missing entries. Only mark UMAP when the paper uses that key on a UMAP. The website's point clouds use synthetic positions.

For future Xiaohongshu additions, review a few posts at a time and reuse already visible cover labels where possible. Record the public note ID, displayed author, title, image number and position in [reference-sheets.ts](../src/lib/reference-sheets.ts). Keep the printed order and all labeled stops in each set. For RGB-only cards such as Fern and ivory, convert the three integer channels directly to six-digit HEX. Skip ambiguous labels. Do not store screenshots, sharing tokens or session links. The English names, recommended uses and classification are editorial. The credited account identifies where the set was found. It may be a repost or a previously published scale.

[Collection tests](../tests/reference-palettes.test.ts) compare each entry with the catalog, the five reading notes and the other selected sets using the symmetric mean nearest-color distance in OKLab. The minimum distance is 0.03. Between collected categorical sets of different lengths it is 0.065. Post selections must pass the relevant checks in [palette-quality.ts](../src/lib/palette-quality.ts). We prefer white for categorical marks when minimum contrast reaches 3:1 and otherwise test charcoal. For sequential and diverging scales use the stops as area fills. A scale check says nothing about the visibility of thin lines.

Paper figures use the same deduplication and distinct-color checks. To preserve the published values, the gallery reports risks for reuse on white. In batch 3, 48 sets have a minimum contrast below 3:1, 26 have a pair closer than 0.08 in OKLab and 38 have a simulated gap below 0.045. These checks overlap. Only one set clears all three. The flags describe isolated opaque marks on white. A labeled figure with spatially separated groups can still be readable. Check the point preview and add labels or outlines where needed. Paper records in CSV and JSON include `quality` and `flags`, with `|` separating multiple flags in CSV.

**Low mean chroma** requires an average OKLCH chroma of at most 0.078. **Muted throughout** additionally limits each swatch to 0.09 OKLCH chroma and 37.5% HSL saturation. The first batch has 17 low-mean sets, including three muted throughout. The second has 47 and 16 respectively. The CSV and JSON downloads include both flags, the batch number and the source type. Downloads cover the selected batch or the whole gallery, regardless of the other filters. All downloads and copies retain the original HEX labels in simulation mode.

## Muted Journals

[Muted Journals](https://scipalette.fantasticjoe.com/research/muted-journals/) offers three independent designs for each of the ten uses above. The 22 categorical sets use two to six colors. Four nine-stop scales are sequential and four diverge around a neutral center. Use 26 sets on white and four on charcoal. The eight sets tagged `print` pass the grayscale check for categorical marks described below.

We used lightness differences to separate quiet colors. The `muted-*.ts` files meet the same separation and scale checks as Figure Studies. In addition, [collection tests](../tests/muted-journals.test.ts) limit the OKLCH chroma of each swatch to 0.09 and the mean within each palette to 0.078. We cap HSL saturation at 37.5% to screen out intense dark tones. These limits describe our design choices. No survey participant rated this collection.

Averaging within palettes first and then across each collection gives a mean OKLCH chroma of 0.0542 for Muted Journals and 0.1121 for Figure Studies. Both galleries use the same export format and keep the original color order under vision simulation.

## Figure Studies

[Figure Studies](https://scipalette.fantasticjoe.com/research/figure-studies/) adds 30 original palettes, three for each research use above. The `figure-*.ts` files specify the order of the colors and the intended background. The gallery, SVG sheet, CSV and JSON all use that order. The `scale` field in the downloads distinguishes one-way and centered heatmaps. Use the original HEX codes for export, including when the preview is simulated.

The [survey analysis](PALETTE_QUALITY.md) showed a small preference for sets with more even chroma. We used that observation as a design cue. Participants did not rate these 30 designs. The new entries use the same three cluster centers fitted to the preceding 870 palettes. A cluster describes appearance and carries no quality rank.

- **22 group palettes.** Start with a hue and lightness range for the marks and background. Adjust in OKLCH, check the rounded sRGB values, and keep chroma SD below 0.022 among peers. Both volcano plots use gray for observations that miss either cutoff and compare chroma for the two directional colors. Each opaque group mark has at least 3.2:1 contrast against its intended surface. Across all 30 designs, 22 use white (`#FFFFFF`) and eight use charcoal (`#171717`).
- **Eight nine-stop scales.** Space colors by perceptual distance along a path in OKLab. Four change lightness in one direction and four have balanced arms around a near-neutral fifth stop. Place zero at the middle of a centered scale and use symmetric data limits. All adjacent steps are at least 0.06 apart in OKLab. The largest step is at most 1.22 times the smallest within a scale.
- **Six pairs and trios for grayscale.** The smallest ratio between grayscale levels must reach 1.8 using the project's `(lighter + 5) / (darker + 5)` heuristic. This is a screen for group marks. Proof the final output on the intended paper and keep redundant line patterns or symbols.

`tests/figure-studies.test.ts` applies the project checks plus these collection limits and checks for close matches in the full catalog. For a second simulation after `npm run build`, run `Rscript scripts/check-figure-studies.R` from the repository root with `jsonlite` and [R colorspace](https://colorspace.r-forge.r-project.org/articles/color_vision_deficiency.html) installed. The script tests all three galleries. It applies the [Machado et al. model](https://pubmed.ncbi.nlm.nih.gov/19834201/) in linear RGB at 11 severity settings from 0 to 1 for each of protan, deutan and tritan deficiencies. It checks all group pairs for a minimum OKLab distance of 0.06 and every scale for lightness and grayscale order on each arm. Simulations cannot predict every viewer's experience.

## Scientific colour maps

The 16 `scm-*.ts` entries use RGB samples from Fabio Crameri's [Scientific colour maps 8.0](https://zenodo.org/records/8035877), distributed with [cmcrameri 1.9](https://pypi.org/project/cmcrameri/1.9/). These are nine-stop previews. For continuous analysis use the complete original lookup tables and cite the original maps. The [MIT notice](../public/licenses/ScientificColourMaps.txt) accompanies the site, Python and R packages, and offline skill.

To reproduce a palette from the 1.9 wheel, substitute its map name in the following Python example. Row numbers start at zero. Python's `round` uses ties to even.

```python
from zipfile import ZipFile

name = "batlow"
with ZipFile("cmcrameri-1.9-py3-none-any.whl") as wheel:
    rows = wheel.read(f"cmcrameri/cmaps/{name}.txt").decode().splitlines()
assert len(rows) == 256
colors = [
    "#" + "".join(f"{round(255 * float(c)):02X}" for c in rows[round(i * 255 / 8)].split())
    for i in range(9)
]
```

## cmocean

The 15 `cmocean-*.ts` entries come from [cmocean 4.0.3](https://pypi.org/project/cmocean/4.0.3/). Use `thermal` for absolute temperatures, `balance` for anomalies with a physical reference and `haline` for salinity. See [Thyng and colleagues](https://matplotlib.org/cmocean/) for the original applications. Preserve the [MIT notice](../public/licenses/cmocean.txt) when redistributing these samples.

Use the same sampling code as above with the cmocean wheel and member `cmocean/rgb/{name}-rgb.txt`. Replace the fixed 255 in the **row index** with `len(rows) - 1`. Keep the channel multiplier at 255. Some diverging tables have 512 rows. Use the original lookup tables for a continuous scale.

## Accessible color cycles

The three `petroff-*.ts` entries preserve the complete 6-, 8- and 10-color sequences in [Matthew A. Petroff’s final cycles](https://github.com/mpetroff/accessible-color-cycles/blob/a7e0fcfed28f4ba6393a6e99bc7ab8694e5253fe/aesthetic-models/top-cycles.json). The author released these cycles and the survey results under CC0. The [original study](https://arxiv.org/abs/2107.02270) used its own perception model. SciPalette applies the same local simulations and background checks to these cycles as to the rest of the catalog, so advice can differ.

## Checks and limitations

- Run `npm run audit:palettes` for malformed colors, repeats, duplicate IDs, duplicate sets and categorical subsets of the same research design. See [figure checks and analysis](PALETTE_QUALITY.md) for thresholds and the distinction between blocking issues and advice.
- `tests/catalog.test.ts` checks the new entries against the full catalog at an OKLab distance of 0.035. The optional browser filter uses 0.045 to hide more similar designs.
- The color vision score uses simulated separability. The grayscale check compares every pair of swatches at a minimum ratio of 1.8. Close neighbors are expected on continuous ramps. Check lightness order and the printed legend for these maps. Neither check guarantees that labels, thin lines or small marks will remain readable at publication size.
- Build and run `npm run sync:catalog` to refresh the offline bundles. The [legacy lookup names](../scripts/legacy-palette-names.json) preserve existing scripts. `npm run test:build` checks the bundles, attribution notice and published catalog together.
