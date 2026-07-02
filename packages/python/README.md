# scipalette

Curated scientific color palettes for matplotlib and plotting, packaged for
Python. Ships the full **SciPalette** catalog (800 palettes) with a tiny API for
looking up palettes, extracting colors, resampling to any number of stops, and
building matplotlib colormaps.

> **Status: built locally, not yet published.** This package is currently
> built from source only. It is **not** on PyPI, so `pip install scipalette`
> will not work yet. Use the from-source instructions below.

## Install (from source)

From the repository root:

```bash
# Core package (no plotting dependency)
pip install -e packages/python

# With matplotlib helpers
pip install -e "packages/python[mpl]"
```

You can also install directly from a path with the extra:

```bash
pip install "scipalette[mpl] @ file:///absolute/path/to/SciPalette/packages/python"
```

matplotlib is an **optional** dependency. The lookup/resample functions work
without it; the colormap helpers (`to_listed_cmap`, `to_linear_cmap`,
`register_cmaps`) require the `mpl` extra and raise a clear `ImportError`
otherwise.

## Usage

### Look up palettes and colors

```python
import scipalette

# Every palette is a dict (id, name, description, category, colors, ...)
print(len(scipalette.palettes))           # 800

# Filter by category
categorical = scipalette.list_palettes(category="categorical")

# Look up by exact id or case-insensitive name
pal = scipalette.get_palette("Nature Muted 8")
print(pal["id"], pal["colors"])

# Just the hex colors
colors = scipalette.get_colors("Nature Muted 8")
# ['#4E79A7', '#F28E2B', '#E15759', ...]
```

### Resample to an arbitrary number of colors

`resample` returns exactly `n` hex colors sampled evenly along the palette,
using linear interpolation in sRGB between stops (endpoints inclusive):

```python
scipalette.resample("Nature Muted 8", 5)
# ['#4E79A7', '#E5654E', '#68AC80', '#DEB55E', '#FF9DA7']

scipalette.resample("Nature Muted 8", 12)   # upsample to 12 colors
```

### matplotlib colormaps

```python
import matplotlib.pyplot as plt
import numpy as np
import scipalette

# Discrete (categorical) colormap
listed = scipalette.to_listed_cmap("Nature Muted 8")

# Smooth (sequential) colormap with 256 levels
linear = scipalette.to_linear_cmap("Nature Muted 8", n=256)

plt.imshow(np.random.rand(10, 10), cmap=linear)
plt.colorbar()

# Use the discrete colors directly as a color cycle
plt.rcParams["axes.prop_cycle"] = plt.cycler(
    color=scipalette.get_colors("Nature Muted 8")
)
```

### Register every palette as a named colormap

```python
import matplotlib.pyplot as plt
import scipalette

scipalette.register_cmaps(prefix="sci:")     # registers all 800 palettes
cmap = plt.get_cmap("sci:Nature Muted 8")    # now available by name
```

## Regenerating the bundled data

The palette data shipped with this package lives in
`src/scipalette/data/palettes.json`. It is generated from the repo's canonical
catalog at `dist/palettes/catalog.json`.

1. Refresh the catalog from the repository root (regenerates
   `dist/palettes/catalog.json`):

   ```bash
   npm run build
   ```

2. Regenerate the bundled Python data:

   ```bash
   python packages/python/scripts/generate_data.py
   ```

   It prints how many palettes were written.

## Development

```bash
cd packages/python
python3 -m venv .venv
.venv/bin/pip install -e ".[mpl]" pytest
.venv/bin/python -m pytest -q
```

## License

MIT © Zhouyue Zhu / SciPalette. See [LICENSE](./LICENSE).
