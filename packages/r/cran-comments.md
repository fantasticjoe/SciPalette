## Submission summary

New submission of `scipalette` — curated scientific color palettes with OKLab
resampling and optional ggplot2 scales. As of prep, the name is available on CRAN.

## R CMD check results

`R CMD check --as-cran` (R 4.6.0, macOS):

0 errors | 0 warnings | 1 note

The single NOTE is the standard new-submission note:

```
* checking CRAN incoming feasibility ... NOTE
Maintainer: 'Zhouyue Zhu <joe.zyzhu@gmail.com>'
New submission
```

## Test environments

- local: macOS, R 4.6.0 — `R CMD check --as-cran` → 0 errors, 0 warnings, 1 note.

Before submitting, also run winbuilder / R-hub for broader coverage:
`devtools::check_win_devel()` and the R-hub GitHub Action.

## Dependencies

- Imports: `jsonlite` only.
- Suggests: `ggplot2` (used by the scale helpers, guarded with
  `requireNamespace()`).
- No reverse dependencies (new package).

## Notes for reviewers

Palette color values are attributed to their upstream collections; see the package
README and the project's Credits page (https://scipalette.fantasticjoe.com/credits/).
