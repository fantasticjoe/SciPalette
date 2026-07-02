"""SciPalette: curated scientific color palettes for matplotlib and plotting.

This package bundles the SciPalette catalog (800 palettes) and exposes a small
API for looking up palettes, extracting their colors, resampling them to an
arbitrary number of stops, and converting them into matplotlib colormaps.

matplotlib is an *optional* dependency. The core lookup/resample functions work
without it; the colormap helpers import matplotlib lazily and raise a clear
:class:`ImportError` if it is not installed. Install the extra with::

    pip install "scipalette[mpl]"

Example
-------
>>> import scipalette
>>> pal = scipalette.get_palette("Nature Muted 8")
>>> scipalette.get_colors(pal["id"])[:2]
['#4E79A7', '#F28E2B']
>>> len(scipalette.resample("Nature Muted 8", 12))
12
"""

from __future__ import annotations

import json
from importlib import resources
from typing import TYPE_CHECKING, Any, Dict, List, Optional

if TYPE_CHECKING:  # pragma: no cover - typing only
    from matplotlib.colors import LinearSegmentedColormap, ListedColormap

__all__ = [
    "__version__",
    "palettes",
    "list_palettes",
    "get_palette",
    "get_colors",
    "resample",
    "to_listed_cmap",
    "to_linear_cmap",
    "register_cmaps",
]

__version__ = "0.1.0"

# ---------------------------------------------------------------------------
# Data loading
# ---------------------------------------------------------------------------


def _load_palettes() -> List[Dict[str, Any]]:
    """Load the bundled palette catalog shipped as package data."""
    data_file = resources.files(__package__).joinpath("data/palettes.json")
    with data_file.open("r", encoding="utf-8") as fh:
        payload = json.load(fh)
    return list(payload.get("palettes", []))


#: The loaded list of palette dictionaries. Each dict has keys such as
#: ``id``, ``name``, ``description``, ``category``, ``colors`` (list of hex
#: strings), ``recommendedFor``, ``tags``, ``colorblindSafe``,
#: ``colorblindScore``, ``background``, ``source`` and ``url``.
palettes: List[Dict[str, Any]] = _load_palettes()


# ---------------------------------------------------------------------------
# Core lookup API
# ---------------------------------------------------------------------------


def list_palettes(category: Optional[str] = None) -> List[Dict[str, Any]]:
    """Return all palettes, optionally filtered by ``category``.

    Parameters
    ----------
    category:
        If given, only palettes whose ``category`` matches (case-insensitively)
        are returned. If ``None`` (default), every palette is returned.

    Returns
    -------
    list of dict
        A new list of palette dictionaries.
    """
    if category is None:
        return list(palettes)
    wanted = category.strip().lower()
    return [p for p in palettes if str(p.get("category", "")).lower() == wanted]


def get_palette(name_or_id: str) -> Dict[str, Any]:
    """Look up a single palette by its ``id`` or ``name``.

    Matching is performed by exact ``id`` first, then by case-insensitive
    ``name``.

    Parameters
    ----------
    name_or_id:
        The palette ``id`` (e.g. ``"sp-mfaoogfvb5tr"``) or its human-readable
        ``name`` (e.g. ``"Nature Muted 8"``).

    Returns
    -------
    dict
        The matching palette dictionary.

    Raises
    ------
    KeyError
        If no palette matches the given id or name.
    """
    # Exact id match.
    for p in palettes:
        if p.get("id") == name_or_id:
            return p

    # Case-insensitive name match.
    wanted = name_or_id.strip().lower()
    for p in palettes:
        if str(p.get("name", "")).strip().lower() == wanted:
            return p

    raise KeyError(
        f"No palette found matching id or name {name_or_id!r}. "
        f"Use scipalette.list_palettes() to see the {len(palettes)} available "
        "palettes (match by 'id' or 'name')."
    )


def get_colors(name_or_id: str) -> List[str]:
    """Return the list of hex color strings for a palette.

    Parameters
    ----------
    name_or_id:
        The palette ``id`` or ``name`` (see :func:`get_palette`).

    Returns
    -------
    list of str
        Hex color strings such as ``"#4E79A7"``.
    """
    return list(get_palette(name_or_id).get("colors", []))


# ---------------------------------------------------------------------------
# Resampling (sRGB linear interpolation)
# ---------------------------------------------------------------------------


def _hex_to_rgb(value: str) -> tuple[float, float, float]:
    """Convert a ``#RRGGBB`` (or ``#RGB``) hex string to floats in [0, 1]."""
    s = value.lstrip("#")
    if len(s) == 3:
        s = "".join(ch * 2 for ch in s)
    if len(s) != 6:
        raise ValueError(f"Invalid hex color: {value!r}")
    r = int(s[0:2], 16) / 255.0
    g = int(s[2:4], 16) / 255.0
    b = int(s[4:6], 16) / 255.0
    return (r, g, b)


def _rgb_to_hex(rgb: tuple[float, float, float]) -> str:
    """Convert floats in [0, 1] to an uppercase ``#RRGGBB`` hex string."""
    def channel(x: float) -> int:
        return max(0, min(255, int(round(x * 255.0))))

    r, g, b = rgb
    return f"#{channel(r):02X}{channel(g):02X}{channel(b):02X}"


def resample(name_or_id: str, n: int) -> List[str]:
    """Resample a palette to exactly ``n`` colors via linear sRGB interpolation.

    The palette's colors are treated as evenly spaced stops along the range
    ``[0, 1]``. ``n`` output colors are sampled evenly across that full range
    (endpoints inclusive when ``n > 1``), interpolating linearly between the two
    surrounding stops in sRGB space. When ``n == 1`` the first color is
    returned. Interpolation is applied even when ``n <= len(colors)``.

    Parameters
    ----------
    name_or_id:
        The palette ``id`` or ``name`` (see :func:`get_palette`).
    n:
        The number of colors to return. Must be ``>= 1``.

    Returns
    -------
    list of str
        Exactly ``n`` hex color strings of the form ``#RRGGBB``.

    Raises
    ------
    ValueError
        If ``n < 1`` or the palette has no colors.
    KeyError
        If the palette cannot be found.
    """
    if n < 1:
        raise ValueError(f"n must be >= 1, got {n}")

    colors = get_colors(name_or_id)
    if not colors:
        raise ValueError(f"Palette {name_or_id!r} has no colors to resample.")

    stops = [_hex_to_rgb(c) for c in colors]
    m = len(stops)

    if m == 1:
        return [_rgb_to_hex(stops[0]) for _ in range(n)]
    if n == 1:
        return [_rgb_to_hex(stops[0])]

    out: List[str] = []
    last = m - 1
    for i in range(n):
        # Position in [0, 1] across the full palette range.
        t = i / (n - 1)
        pos = t * last
        lo = int(pos)
        if lo >= last:
            out.append(_rgb_to_hex(stops[last]))
            continue
        frac = pos - lo
        a = stops[lo]
        b = stops[lo + 1]
        mixed = (
            a[0] + (b[0] - a[0]) * frac,
            a[1] + (b[1] - a[1]) * frac,
            a[2] + (b[2] - a[2]) * frac,
        )
        out.append(_rgb_to_hex(mixed))
    return out


# ---------------------------------------------------------------------------
# matplotlib helpers (lazy import)
# ---------------------------------------------------------------------------


def _require_matplotlib():
    """Import and return the matplotlib.colors module, or raise a helpful error."""
    try:
        from matplotlib import colors as mcolors
    except ImportError as exc:  # pragma: no cover - exercised only w/o mpl
        raise ImportError(
            "matplotlib is required for this feature. Install it with "
            '`pip install "scipalette[mpl]"` (or `pip install matplotlib`).'
        ) from exc
    return mcolors


def to_listed_cmap(name_or_id: str) -> "ListedColormap":
    """Build a matplotlib :class:`~matplotlib.colors.ListedColormap`.

    The colormap uses the palette's discrete colors verbatim, which is ideal for
    categorical/qualitative data.

    Parameters
    ----------
    name_or_id:
        The palette ``id`` or ``name`` (see :func:`get_palette`).

    Returns
    -------
    matplotlib.colors.ListedColormap

    Raises
    ------
    ImportError
        If matplotlib is not installed.
    """
    mcolors = _require_matplotlib()
    palette = get_palette(name_or_id)
    colors = list(palette.get("colors", []))
    return mcolors.ListedColormap(colors, name=str(palette.get("name", name_or_id)))


def to_linear_cmap(name_or_id: str, n: int = 256) -> "LinearSegmentedColormap":
    """Build a smooth :class:`~matplotlib.colors.LinearSegmentedColormap`.

    The palette's colors are used as evenly spaced control points and blended,
    which is ideal for continuous/sequential data.

    Parameters
    ----------
    name_or_id:
        The palette ``id`` or ``name`` (see :func:`get_palette`).
    n:
        The number of quantization levels (``N``) in the resulting colormap.
        Defaults to ``256``.

    Returns
    -------
    matplotlib.colors.LinearSegmentedColormap

    Raises
    ------
    ImportError
        If matplotlib is not installed.
    """
    mcolors = _require_matplotlib()
    palette = get_palette(name_or_id)
    colors = list(palette.get("colors", []))
    return mcolors.LinearSegmentedColormap.from_list(
        str(palette.get("name", name_or_id)), colors, N=n
    )


def register_cmaps(prefix: str = "sci:") -> List[str]:
    """Register every bundled palette as a matplotlib colormap.

    Each palette is registered as a :class:`ListedColormap` under the name
    ``f"{prefix}{name}"`` so it can be referenced by string, e.g.
    ``plt.get_cmap("sci:Nature Muted 8")``.

    Parameters
    ----------
    prefix:
        String prepended to each palette ``name`` to form the colormap name.
        Defaults to ``"sci:"``.

    Returns
    -------
    list of str
        The names under which colormaps were registered.

    Raises
    ------
    ImportError
        If matplotlib is not installed.
    """
    mcolors = _require_matplotlib()

    # matplotlib>=3.5 exposes matplotlib.colormaps.register; older/newer
    # versions may differ, so fall back to the deprecated cm.register_cmap.
    register = None
    try:
        import matplotlib

        registry = getattr(matplotlib, "colormaps", None)
        if registry is not None and hasattr(registry, "register"):
            def register(cmap, name):  # type: ignore[misc]
                registry.register(cmap, name=name, force=True)
    except Exception:  # pragma: no cover - defensive
        register = None

    if register is None:  # pragma: no cover - very old matplotlib
        from matplotlib import cm

        def register(cmap, name):  # type: ignore[misc]
            cm.register_cmap(name=name, cmap=cmap)

    registered: List[str] = []
    for p in palettes:
        colors = list(p.get("colors", []))
        if not colors:
            continue
        name = f"{prefix}{p.get('name', p.get('id'))}"
        cmap = mcolors.ListedColormap(colors, name=name)
        register(cmap, name)
        registered.append(name)
    return registered
