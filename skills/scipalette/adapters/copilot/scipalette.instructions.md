---
applyTo: "**/*.py,**/*.R,**/*.r,**/*.ipynb,**/*.jl,**/*.js,**/*.ts"
---

# Scientific color palettes (SciPalette)

When writing or editing plotting/visualization code (matplotlib, seaborn, plotly,
ggplot2, D3, Vega, …) or choosing colors for charts, heatmaps, UMAP, or categorical
groups, do not invent hex codes or use rainbow/jet. Query the bundled SciPalette
library (800+ curated, colorblind-aware palettes) via its standard-library CLI and
paste the result. Set the path to wherever `skills/scipalette` was copied:

```bash
SCIPALETTE_CLI="/ABS/PATH/skills/scipalette/scripts/palette.py"
python3 "$SCIPALETTE_CLI" recommend --plot umap --n 8 --colorblind-safe
python3 "$SCIPALETTE_CLI" get "Okabe-Ito" --format python   # or r | css | hex
python3 "$SCIPALETTE_CLI" list --category diverging --colorblind-safe
python3 "$SCIPALETTE_CLI" search-color "#4E79A7"
python3 "$SCIPALETTE_CLI" resample "Viridis Heatmap" 7 --format python
```

Match the palette category to the data (`categorical`, `sequential`, `diverging`)
and prefer `--colorblind-safe` for publication figures.
