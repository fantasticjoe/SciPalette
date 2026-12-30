#!/usr/bin/env python3
"""
SciPalette MCP server — expose the scientific palette library as MCP tools.

Works with any MCP-compatible agent (Cursor, Cline, Windsurf, Zed, Continue,
Claude Code, ...). Reuses the shared engine in ../../scripts/palette.py, so the
data and color math are never duplicated.

Run:  python3 server.py         (stdio transport)
Deps: pip install "mcp[cli]"    (Python >= 3.10)
"""
import os
import sys
from typing import Any, Dict, List, Optional

# Reuse the shared CLI engine (data loading, lookup, color math, resampling).
_SCRIPTS = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "scripts")
sys.path.insert(0, _SCRIPTS)
import palette as pal  # noqa: E402

try:
    from mcp.server.mcpserver import MCPServer
except ModuleNotFoundError as exc:
    if exc.name != "mcp.server.mcpserver":
        raise
    from mcp.server.fastmcp import FastMCP as MCPServer  # SDK 1.x

mcp = MCPServer("scipalette")

PLOT_TYPES = "bar, line, scatter, umap, heatmap, volcano, boxplot"
CATEGORIES = "categorical, sequential, diverging, heatmap"


def _brief(p: Dict[str, Any]) -> Dict[str, Any]:
    return {
        "id": p["id"],
        "name": p["name"],
        "category": p["category"],
        "colors": p["colors"],
        "colorblindSafe": p["colorblindSafe"],
        "colorblindScore": p["colorblindScore"],
        "source": p.get("source"),
    }


def _find(name_or_id: str) -> Dict[str, Any]:
    try:
        return pal.find_palette(pal.load_palettes(), name_or_id)
    except SystemExit as exc:  # the CLI raises SystemExit; surface as a normal error
        raise ValueError(str(exc))


@mcp.tool()
def recommend(
    plot: Optional[str] = None,
    category: Optional[str] = None,
    n: Optional[int] = None,
    colorblind_safe: bool = False,
    limit: int = 8,
) -> List[Dict[str, Any]]:
    """Recommend scientific palettes for a plot and constraints. Best first step.

    Args:
        plot: plot type to optimize for (one of: bar, line, scatter, umap, heatmap, volcano, boxplot).
        category: palette category (categorical, sequential, diverging, heatmap).
        n: number of groups/colors needed.
        colorblind_safe: keep only colorblind-safe palettes.
        limit: max results.
    """
    pals = pal.load_palettes()
    res = [
        p for p in pals
        if (not category or p["category"] == category) and (not colorblind_safe or p["colorblindSafe"])
    ]
    if n and category == "categorical":
        res = [p for p in res if len(p["colors"]) >= n]

    def score(p: Dict[str, Any]) -> float:
        value = 0.0
        if plot and plot in p["recommendedFor"]:
            value += 3
        if category and p["category"] == category:
            value += 2
        if colorblind_safe and p["colorblindSafe"]:
            value += 2
        value += p["colorblindScore"] * 0.5
        if n:
            value += 1 if (p["category"] == "categorical" and len(p["colors"]) >= n) else 0.5
        return value

    res.sort(key=score, reverse=True)
    return [_brief(p) for p in res[:limit]]


@mcp.tool()
def get_palette(name_or_id: str, fmt: str = "hex") -> Dict[str, Any]:
    """Get one palette's colors, plus optional paste-ready code.

    Args:
        name_or_id: palette name or id (matched by id, then exact name, then unique substring).
        fmt: "hex" (default), or "python" / "r" / "css" to also return a code snippet.
    """
    p = _find(name_or_id)
    out = _brief(p)
    if fmt in ("python", "r", "css"):
        out["code"] = pal.format_palette(p, fmt)
    return out


@mcp.tool()
def list_palettes(
    category: Optional[str] = None,
    colorblind_safe: bool = False,
    min_colors: Optional[int] = None,
    source: Optional[str] = None,
    limit: int = 40,
) -> List[Dict[str, Any]]:
    """Browse/filter palettes.

    Args:
        category: categorical, sequential, diverging, heatmap.
        colorblind_safe: keep only colorblind-safe palettes.
        min_colors: minimum number of colors.
        source: substring of the source/collection (e.g. paletteer, ColorLab).
        limit: max results.
    """
    res = pal.load_palettes()
    if category:
        res = [p for p in res if p["category"] == category]
    if colorblind_safe:
        res = [p for p in res if p["colorblindSafe"]]
    if min_colors:
        res = [p for p in res if len(p["colors"]) >= min_colors]
    if source:
        needle = source.lower()
        res = [p for p in res if needle in (p.get("source") or "").lower()]
    return [_brief(p) for p in res[:limit]]


@mcp.tool()
def search_color(hex: str, limit: int = 10) -> List[Dict[str, Any]]:
    """Find palettes containing a color near a target hex, ranked by closeness.

    Args:
        hex: target color, e.g. "#4E79A7".
        limit: max results.
    """
    try:
        query = pal.rgb_to_oklab(pal.hex_to_rgb(hex))
    except ValueError as exc:
        raise ValueError(str(exc))
    scored = []
    for p in pal.load_palettes():
        nearest = min(pal.oklab_distance(pal.rgb_to_oklab(pal.hex_to_rgb(c)), query) for c in p["colors"])
        scored.append((nearest, p))
    scored.sort(key=lambda item: item[0])
    return [_brief(p) for _, p in scored[:limit]]


@mcp.tool()
def resample(name_or_id: str, n: int) -> Dict[str, Any]:
    """Resample a sequential/diverging ramp to exactly n colors (OKLab interpolation).

    Args:
        name_or_id: palette name or id.
        n: number of colors to return (>= 1).
    """
    p = _find(name_or_id)
    return {"name": p["name"], "n": n, "colors": pal.resample(p["colors"], n)}


if __name__ == "__main__":
    mcp.run()
