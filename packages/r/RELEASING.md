# Releasing `scipalette` to CRAN

The package is prepared and validated — the submission itself is a manual CRAN
web step and requires you (the maintainer). As of prep, the name **`scipalette`
is available on CRAN**.

## Status (verified during prep)

- `R CMD check --as-cran` (R 4.6.0) → **0 errors, 0 warnings, 1 note** (the
  standard "New submission" note). See `cran-comments.md`.
- Only `jsonlite` is imported; `ggplot2` is Suggested and guarded.

## Release steps

From the repo root:

```r
# 1. (optional) refresh bundled data from the site catalog
#    (shell) npm run build && Rscript packages/r/scripts/generate_data.R

# 2. bump Version in packages/r/DESCRIPTION and update cran-comments.md
```

```bash
# 3. build the tarball
R CMD build packages/r

# 4. re-check as CRAN would (must stay 0 errors / 0 warnings; the new-submission NOTE is fine)
R CMD check --as-cran scipalette_0.1.0.tar.gz

# 5. (recommended) broader checks before submitting
#    R:  devtools::check_win_devel()      # win-builder
#        rhub::rhub_check()               # or the R-hub GitHub Action
```

## Submit

Submit the tarball through the CRAN web form:

- <https://cran.r-project.org/submit.html>

or, from R, `devtools::release()` (walks you through checks + submission).

You'll receive a confirmation email — follow its link to confirm. CRAN reviewers
may email back; address any requested changes and resubmit. Review the policies
first: <https://cran.r-project.org/web/packages/policies.html>.

## After acceptance

- Tag it: `git tag r-v0.1.0 && git push --tags`.
- Bump `Version` for the next cycle.
