# Figure quality and color preferences

The [analysis page](https://scipalette.fantasticjoe.com/analysis/) answers two questions separately. Can the reader recover the data from the colors? Which features tended to accompany a preferred palette in a public survey? A feature can help one task and hurt another.

## Design a palette for its job

| Goal | First design decision | Inspect at final size |
| --- | --- | --- |
| Compare independent groups | Give peers distinct hues with comparable chroma. Repeat the mapping across panels. | Does an unintended group dominate? Are the closest pair and the smallest marks still legible? |
| Highlight a treatment or target | Reserve stronger chroma for the focal group. Use quieter context colors. | Can labels, markers or line patterns still identify the target in grayscale? |
| Show ordered magnitude | Move lightness consistently with value. Keep the legend and endpoints stable across panels. | Are there flat areas or abrupt boundaries in a smooth field? |
| Show signed differences | Give the center a defensible value such as zero or a clinical reference. Balance the lightness spans on both sides. | Can the reader see the sign and compare equal magnitudes on opposite sides? |
| Show a heatmap | Choose sequential or diverging behavior from the meaning of the data. | Are missing values distinct from low values and the midpoint? |

Aesthetics also depend on the relative areas of the marks, their surroundings, the output medium and the intended hierarchy. Use the closest catalog profile as a starting point. Compare at least two actual plots, with the same data, axes, size and legend. A neutral background helps judge the swatches. Assess print and color vision separately.

## Checks for contributors

Run `npm run audit:palettes`. Add `-- --details` to see individual usage flags with the relevant colors and suggested actions. Run `npm test` and `npm run typecheck` alongside the audit. CI and the Pages workflow use the blocking result.

1. The audit rejects missing or duplicate IDs, invalid six-digit hex values, fewer than two swatches, diverging scales with fewer than three, new repeated swatches, exact duplicates and duplicates with a different order. Categorical research designs with common plot intent and different counts are blocked below a symmetric mean nearest-neighbor OKLab distance of 0.065. See [the audit implementation](../src/lib/palette-audit.ts).
2. Five inherited categorical sets preserve their source swatches. Lagoon, Lorikeet, Seaside Fair, Aquarium and IGV have explicit ID and repeat-list exceptions. Their status is `repeat`, and their capacity counts unique hex values. The checker keeps repeated input visible.
3. Figure checks issue advice. `clear` means every applicable check was met. `review` indicates at least one possible issue. These are editorial thresholds. Individual swatches, the original data and the intended presentation still matter.

| Measure | Rule |
| --- | --- |
| Categorical separation | Minimum Euclidean OKLab distance ≥ 0.08 across all pairs. Minimum ≥ 0.045 under each of the existing protanopia, deuteranopia and tritanopia simulations. |
| Essential categorical marks | Lowest relative luminance contrast ≥ 3 against white `#FFFFFF`, light `#F7F7F7` or dark `#171717`, as specified for the figure. An edge or label may be appropriate. |
| Sequential endpoints | Absolute difference in OKLab lightness ≥ 0.35. Either direction is valid. |
| Diverging center | Each half moves toward a common light or dark center. Minimum lightness span 0.16 per side. For even counts, use the two inner stops. |
| Diverging balance | Shorter lightness span ≥ 60% of the longer span. Opposite endpoints ≥ 0.08 apart in OKLab. |
| Order and rhythm | Ignore reversals of at most 0.01 in lightness. The population standard deviation of adjacent OKLab distances should be ≤ 45% of the mean distance between stops. This assumes equally spaced samples. |
| Heatmap | Use diverging checks when the average central lightness is more than 0.10 higher or lower than both endpoints. Otherwise use sequential checks. Override this inference in the checker by picking an explicit scale. |

The [W3C discussion of non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) describes the role of essential marks and adjacent colors. A palette alone cannot establish WCAG conformance. The [Matplotlib colormap guide](https://matplotlib.org/stable/users/explain/colors/colormaps.html) explains lightness and the choice of scale. SciPalette's [color vision score](../src/lib/color-vision.ts) considers additional average distances and penalties. Grayscale compares all pairs, which can flag adjacent stops on a useful continuous ramp.

## What the survey measures

We used [Matthew A. Petroff's public survey data](https://github.com/mpetroff/accessible-color-cycles/tree/a7e0fcfed28f4ba6393a6e99bc7ab8694e5253fe/survey-results) under [CC0](https://github.com/mpetroff/accessible-color-cycles#license). See the [survey](https://colorcyclesurvey.mpetroff.net/) and [paper](https://arxiv.org/abs/2107.02270). These are our descriptive calculations on the published choices.

- Use the two color sets `c1` and `c2`, the chosen set `sp` (1 or 2) and a session identifier `id`. Disregard the ordering task. Exclude eight identical pairs after sorting. The remaining 22,415 comparisons cover 2,209 sessions. Sessions can overlap across sizes and do not establish a count of distinct people.
- Compare the feature of the selected set with that of the alternative. Ignore ties within 1e-12. The direction is lower for chroma SD and higher for the other four features. In a sensitivity check for evenness, retain only comparisons with absolute difference in mean chroma at most 0.01.
- Count each choice once, or average the within-session choice fractions with equal weight for each contributing session. For the latter show the mean ± 1.96 times the sample SD of session fractions divided by the square root of the number of sessions.
- The survey was opt-in and the sets had already been screened for color separation. A common set can appear many times. The displayed intervals omit dependence across shared stimuli, ordering effects, self-selection and multiple comparisons. These associations cannot isolate causal effects or predict a universal aesthetic preference.

| Set size | Comparisons | Sessions | More even chroma selected | Equal session weight |
| --- | ---: | ---: | ---: | ---: |
| 6 | 10,341 | 2,034 | 54.20% | 54.26% |
| 8 | 10,371 | 2,034 | 54.31% | 53.73% |
| 10 | 1,703 | 346 | 53.14% | 55.42% |
| All | 22,415 | 2,209 | 54.17% | 53.79% |

Within the 7,097 comparisons of similar average chroma, the more even set won 3,881 choices (54.69%). A separate [YouGov table](https://docs.cdn.yougov.com/iftwmz6zvn/International-Favourite-Colour-Website.pdf#page=1) concerns single named colors. Its results are displayed separately and do not enter the models.

## Clustering and reproduction

For each set we compute mean OKLab lightness, mean chroma (length of the OKLab a,b vector), lightness range, population SD of chroma and chroma-weighted circular variance of hue. The last equals one minus the length of the mean a,b vector divided by mean chroma. For all-neutral sets the value is zero. Equal weight goes to each swatch, including repeated stops. Order does not affect these features.

Standardize each feature using the collection's population mean and SD. Constant features contribute zero. Fit k-means++ with seed 1987, twelve deterministic initializations per candidate and at most 100 iterations. Keep the converged fit with the lowest within-group sum of squared distances. Choose the candidate with the highest full-data mean silhouette in standardized space.

- The reference model uses 870 library entries. Three groups gave the highest silhouette (0.215) among two through seven, close to two groups (0.213). Display names describe the centers. Only two of the five dimensions appear in the map.
- Only 11 eligible survey pairs cross the reference groups. We therefore fit a second model on 20,397 distinct survey sets without looking at the votes. Two groups gave the highest silhouette (0.177) among two through five. Both fits show considerable overlap. The example pairs minimize the sum of distances to each group's own center within each set size. Their display order is illustrative.
- The survey groups met in 10,681 comparisons. The one with lower average chroma, lower chroma SD and wider hue spread won 5,559. Same-group choices still contribute to feature results. No survey response is assigned to a specific library entry.

Ordinary tests and builds use the [versioned aggregate](../src/data/preference-study.json). Adding palettes projects them onto the frozen reference model so the browser never has to fit the data. For an intentional refit, use Node 22.13+ with built-in SQLite, install the project dependencies, and save the [pinned database](https://github.com/mpetroff/accessible-color-cycles/blob/a7e0fcfed28f4ba6393a6e99bc7ab8694e5253fe/survey-results/results.db) outside the repository.

```sh
npm run analyze:preferences -- /path/to/results.db
npm test
npm run audit:palettes
npm run typecheck
npm run build
npm run test:build
npm run test:e2e
```

The generator checks the database SHA-256, opens it read-only and writes only aggregates, fitted centers and representative color sets. Never bundle the raw database or session IDs. Review the selected numbers of groups, center ordering, labels, page text and tests when refitting. The build publishes `/analysis/study.json` and `/analysis/profiles.json`. Join the profile data to `/palettes/catalog.json` by stable ID.
