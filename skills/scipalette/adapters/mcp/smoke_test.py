#!/usr/bin/env python3
"""
Smoke test for the SciPalette MCP server.

Verifies the server imports (reusing ../../scripts/palette.py), that its five
tools are registered with the MCP server, and that each returns sensible data.

Run locally:  pip install mcp && python3 smoke_test.py
Exits non-zero on any failure (used by CI).
"""
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import server  # noqa: E402

HEX = re.compile(r"^#[0-9A-Fa-f]{6}$")
EXPECTED_TOOLS = {"recommend", "get_palette", "list_palettes", "search_color", "resample"}

failures = []


def check(condition, message):
    if not condition:
        failures.append(message)


# server identity
check(server.mcp.name == "scipalette", "MCP server name should be 'scipalette'")

# recommend
rec = server.recommend(plot="umap", n=10, colorblind_safe=True, limit=3)
check(isinstance(rec, list) and len(rec) > 0, "recommend should return a non-empty list")
check(all(isinstance(r.get("colors"), list) and r["colors"] for r in rec), "recommend items should have colors")

# get_palette + code
g = server.get_palette("Okabe-Ito", fmt="python")
check(len(g["colors"]) >= 8 and all(HEX.match(c) for c in g["colors"]), "get_palette should return valid hex colors")
check("prop_cycle" in g.get("code", ""), "get_palette python format should emit matplotlib code")

# list_palettes filter
lst = server.list_palettes(category="diverging", colorblind_safe=True, limit=5)
check(isinstance(lst, list) and all(p["category"] == "diverging" for p in lst), "list_palettes should honor the category filter")

# search_color
sc = server.search_color("#4E79A7", limit=3)
check(isinstance(sc, list) and len(sc) > 0, "search_color should return matches")

# resample
rs = server.resample("Viridis Heatmap", 7)
check(len(rs["colors"]) == 7 and all(HEX.match(c) for c in rs["colors"]), "resample should return exactly 7 valid colors")

# error handling
try:
    server.get_palette("definitely-not-a-real-palette")
    failures.append("get_palette should raise on an unknown name")
except Exception:
    pass

# tools registered with the MCP server (best effort across mcp versions)
try:
    import asyncio

    tool_names = {t.name for t in asyncio.run(server.mcp.list_tools())}
    check(EXPECTED_TOOLS <= tool_names, f"MCP server should register {sorted(EXPECTED_TOOLS)} (got {sorted(tool_names)})")
except Exception as exc:  # pragma: no cover - introspection API varies by version
    print(f"note: could not introspect registered tools ({exc}); function checks still ran")

if failures:
    print("MCP smoke test FAILED:")
    for item in failures:
        print("  -", item)
    sys.exit(1)

print("MCP smoke test passed: 5 tools OK.")
