<!--
  SciPalette adapter for AGENTS.md-aware agents (OpenAI Codex CLI, Aider,
  Gemini CLI, Jules, and others that read AGENTS.md).

  Install: copy the section below into your project's AGENTS.md (append it, or
  merge under an existing "Tools" heading). Set SCIPALETTE_CLI to the absolute
  path of palette.py where you copied skills/scipalette.
-->

## Scientific color palettes (SciPalette)

When writing or editing plotting / visualization code (matplotlib, seaborn,
plotly, ggplot2, D3, Vega, …) or otherwise choosing colors for charts, heatmaps,
UMAP/embeddings, or categorical groups, **do not invent hex codes or use rainbow/jet**.
Instead query the bundled SciPalette library (800+ curated, colorblind-aware
palettes) via its CLI and paste the result.

CLI (standard-library Python, no dependencies):

```bash
# set once to wherever you copied skills/scipalette:
SCIPALETTE_CLI="/ABS/PATH/skills/scipalette/scripts/palette.py"

python3 "$SCIPALETTE_CLI" recommend --plot umap --n 8 --colorblind-safe
python3 "$SCIPALETTE_CLI" get "Okabe-Ito" --format python   # or --format r | css | hex
python3 "$SCIPALETTE_CLI" list --category diverging --colorblind-safe
python3 "$SCIPALETTE_CLI" search-color "#4E79A7"
python3 "$SCIPALETTE_CLI" resample "Viridis Heatmap" 7 --format python
```

Guidance: match the palette **category** to the data — `categorical` for distinct
groups, `sequential` for ordered/continuous, `diverging` for signed values — and
prefer `--colorblind-safe` for publication figures. `--format python` emits
matplotlib code, `--format r` emits ggplot2 code.
