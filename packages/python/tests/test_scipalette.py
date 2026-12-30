"""Tests for the scipalette package."""

from __future__ import annotations

import re

import pytest

import scipalette

HEX_RE = re.compile(r"^#[0-9A-Fa-f]{6}$")


def test_package_imports() -> None:
    assert hasattr(scipalette, "palettes")
    assert hasattr(scipalette, "get_palette")
    assert scipalette.__version__ == "0.1.0"


def test_palette_count() -> None:
    assert len(scipalette.palettes) >= 940
    assert len({p["id"] for p in scipalette.palettes}) == len(scipalette.palettes)
    assert "survival" in scipalette.get_palette("NEJM style · Survival curves")["tags"]


def test_research_collections() -> None:
    assert scipalette.get_colors("Petroff cycle 6")[0].upper() == "#5790FC"
    thermal = scipalette.get_colors("cmocean · thermal")
    assert len(thermal) == 9 and thermal[0].upper() == "#042333"
    assert "matched" in scipalette.get_palette("NEJM style · Matched cohorts")["tags"]
    studies = [p for p in scipalette.palettes if "figure-studies" in p["tags"]]
    assert len(studies) == 30
    assert len([p for p in scipalette.palettes if "muted-journals" in p["tags"]]) == 30
    assert scipalette.get_colors("Gauge stations") == ["#182553", "#1F5E58", "#AB8748"]
    assert "小红书" in scipalette.get_palette("Mint lineages")["tags"]
    assert scipalette.get_colors("Slate & clay") == ["#32405B", "#9D7368"]
    assert scipalette.get_colors("Lineage atlas")[0] == "#00397F"
    assert scipalette.get_palette("Cell labels on charcoal")["background"] == "dark"


def test_get_palette_by_id() -> None:
    first = scipalette.palettes[0]
    pid = first["id"]
    found = scipalette.get_palette(pid)
    assert found["id"] == pid
    assert found is first


def test_get_palette_by_name() -> None:
    first = scipalette.palettes[0]
    name = first["name"]
    found = scipalette.get_palette(name)
    assert found["id"] == first["id"]
    # Case-insensitive name lookup.
    found_lower = scipalette.get_palette(name.lower())
    assert found_lower["id"] == first["id"]


def test_get_colors_returns_hex_list() -> None:
    first = scipalette.palettes[0]
    colors = scipalette.get_colors(first["id"])
    assert isinstance(colors, list)
    assert len(colors) >= 1
    for c in colors:
        assert isinstance(c, str)
        assert c.startswith("#")


def test_resample_returns_n_valid_hex() -> None:
    first = scipalette.palettes[0]
    out = scipalette.resample(first["name"], 12)
    assert len(out) == 12
    for c in out:
        assert HEX_RE.match(c), f"invalid hex: {c!r}"


def test_resample_endpoints_match_palette() -> None:
    first = scipalette.palettes[0]
    colors = [c.upper() for c in scipalette.get_colors(first["id"])]
    out = scipalette.resample(first["id"], 12)
    # First and last resampled colors should match the palette endpoints.
    assert out[0].upper() == colors[0]
    assert out[-1].upper() == colors[-1]


def test_resample_single_color() -> None:
    first = scipalette.palettes[0]
    out = scipalette.resample(first["id"], 1)
    assert len(out) == 1
    assert HEX_RE.match(out[0])


def test_resample_rejects_zero() -> None:
    first = scipalette.palettes[0]
    with pytest.raises(ValueError):
        scipalette.resample(first["id"], 0)


def test_list_palettes_category_filter() -> None:
    all_pals = scipalette.list_palettes()
    assert len(all_pals) == len(scipalette.palettes)
    cat = scipalette.palettes[0]["category"]
    filtered = scipalette.list_palettes(category=cat)
    assert len(filtered) >= 1
    assert all(p["category"].lower() == cat.lower() for p in filtered)


def test_get_palette_unknown_raises_keyerror() -> None:
    with pytest.raises(KeyError):
        scipalette.get_palette("this-id-does-not-exist-xyz")


# ---------------------------------------------------------------------------
# matplotlib helpers (skipped if matplotlib is not installed)
# ---------------------------------------------------------------------------


def test_to_listed_cmap() -> None:
    pytest.importorskip("matplotlib")
    from matplotlib.colors import ListedColormap

    first = scipalette.palettes[0]
    cmap = scipalette.to_listed_cmap(first["id"])
    assert isinstance(cmap, ListedColormap)
    assert cmap.N == len(first["colors"])


def test_to_linear_cmap() -> None:
    pytest.importorskip("matplotlib")
    from matplotlib.colors import LinearSegmentedColormap

    first = scipalette.palettes[0]
    cmap = scipalette.to_linear_cmap(first["id"], n=64)
    assert isinstance(cmap, LinearSegmentedColormap)
    assert cmap.N == 64


def test_register_cmaps() -> None:
    pytest.importorskip("matplotlib")
    import matplotlib.pyplot as plt

    names = scipalette.register_cmaps(prefix="scitest:")
    assert len(names) >= 1
    # A registered colormap should be retrievable by name.
    sample = f"scitest:{scipalette.palettes[0]['name']}"
    assert sample in names
    cmap = plt.get_cmap(sample)
    assert cmap is not None
