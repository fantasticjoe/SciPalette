#!/usr/bin/env python3
"""
SciPalette skill CLI — query publication-ready scientific color palettes.

Pure standard library (no dependencies). Reads the bundled palette catalog and
prints ready-to-paste colors or plotting code.

Commands:
  list        Filter/browse palettes
  get         Get one palette's colors (hex / python / r / css / json)
  recommend   Suggest palettes for a plot type + constraints
  search-color  Find palettes containing a color near a given hex
  resample    Sample a sequential/diverging ramp to exactly N colors

Run `palette.py <command> -h` for options.
"""
import argparse
import json
import math
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
DATA_PATH = os.path.join(HERE, "..", "data", "palettes.json")


# ---------------------------------------------------------------- data loading
def load_palettes():
    with open(DATA_PATH, encoding="utf-8") as handle:
        return json.load(handle)["palettes"]


# --------------------------------------------------------------- color helpers
def _linearize(channel):
    value = max(0, min(255, channel)) / 255
    return value / 12.92 if value <= 0.04045 else ((value + 0.055) / 1.055) ** 2.4


def _delinearize(value):
    value = max(0.0, min(1.0, value))
    channel = 12.92 * value if value <= 0.0031308 else 1.055 * value ** (1 / 2.4) - 0.055
    return round(channel * 255)


def hex_to_rgb(hex_color):
    text = hex_color.strip().lstrip("#")
    if len(text) == 3:
        text = "".join(ch * 2 for ch in text)
    if not re.fullmatch(r"[0-9a-fA-F]{6}", text):
        raise ValueError(f"Invalid HEX color: {hex_color!r}")
    return (int(text[0:2], 16), int(text[2:4], 16), int(text[4:6], 16))


def rgb_to_hex(rgb):
    return "#" + "".join(format(max(0, min(255, round(c))), "02X") for c in rgb)


def rgb_to_oklab(rgb):
    r, g, b = (_linearize(c) for c in rgb)
    l = 0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b
    m = 0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b
    s = 0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b
    lr, mr, sr = l ** (1 / 3), m ** (1 / 3), s ** (1 / 3)
    return (
        0.2104542553 * lr + 0.793617785 * mr - 0.0040720468 * sr,
        1.9779984951 * lr - 2.428592205 * mr + 0.4505937099 * sr,
        0.0259040371 * lr + 0.7827717662 * mr - 0.808675766 * sr,
    )


def oklab_to_rgb(lab):
    L, a, b = lab
    lr = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3
    mr = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3
    sr = (L - 0.0894841775 * a - 1.291485548 * b) ** 3
    return (
        _delinearize(4.0767416621 * lr - 3.3077115913 * mr + 0.2309699292 * sr),
        _delinearize(-1.2684380046 * lr + 2.6097574011 * mr - 0.3413193965 * sr),
        _delinearize(-0.0041960863 * lr - 0.7034186147 * mr + 1.707614701 * sr),
    )


def oklab_distance(a, b):
    return math.dist(a, b)


# ----------------------------------------------------------------- palette ops
def find_palette(palettes, key):
    needle = key.strip().lower()
    for palette in palettes:
        if palette["id"].lower() == needle:
            return palette
    for palette in palettes:
        if palette["name"].lower() == needle:
            return palette
    matches = [p for p in palettes if needle in p["name"].lower()]
    if len(matches) == 1:
        return matches[0]
    if matches:
        names = ", ".join(p["name"] for p in matches[:12])
        raise SystemExit(f"Ambiguous name {key!r}. Matches: {names}")
    raise SystemExit(f"No palette matching {key!r}. Browse with: palette.py list")


def resample(colors, n):
    n = int(n)
    if n < 1:
        raise SystemExit("n must be >= 1")
    if not colors:
        return []
    if len(colors) == 1:
        return [colors[0].upper()] * n
    stops = [rgb_to_oklab(hex_to_rgb(c)) for c in colors]
    last = len(stops) - 1
    out = []
    for i in range(n):
        t = 0.0 if n == 1 else i / (n - 1)
        pos = t * last
        lo = int(math.floor(pos))
        hi = min(lo + 1, last)
        f = pos - lo
        lab = tuple(stops[lo][k] + (stops[hi][k] - stops[lo][k]) * f for k in range(3))
        out.append(rgb_to_hex(oklab_to_rgb(lab)))
    return out


def slug(name):
    return re.sub(r"_+", "_", re.sub(r"[^a-z0-9]+", "_", name.lower())).strip("_") or "palette"


# --------------------------------------------------------------------- formats
def format_palette(palette, style):
    colors = palette["colors"]
    name = palette["name"]
    var = slug(name)
    if style == "hex":
        return " ".join(colors)
    if style == "json":
        return json.dumps(palette, ensure_ascii=False, indent=2)
    if style == "css":
        lines = [f"  --{var}-{i + 1}: {c};" for i, c in enumerate(colors)]
        return ":root {\n" + "\n".join(lines) + "\n}"
    if style == "python":
        arr = "[" + ", ".join(f'"{c}"' for c in colors) + "]"
        head = f'# SciPalette: {name} ({palette["category"]}, {len(colors)} colors)\n{var} = {arr}'
        if palette["category"] in ("sequential", "diverging", "heatmap"):
            head += (
                "\nfrom matplotlib.colors import LinearSegmentedColormap\n"
                f'{var}_cmap = LinearSegmentedColormap.from_list("{var}", {var})'
            )
        else:
            head += (
                "\nimport matplotlib as mpl\n"
                f'mpl.rcParams["axes.prop_cycle"] = mpl.cycler(color={var})'
            )
        return head
    if style == "r":
        vec = "c(" + ", ".join(f'"{c}"' for c in colors) + ")"
        head = f'# SciPalette: {name} ({palette["category"]})\n{var} <- {vec}'
        if palette["category"] in ("sequential", "diverging", "heatmap"):
            head += f"\n# ggplot2: scale_color_gradientn(colours = {var})"
        else:
            head += f"\n# ggplot2: scale_color_manual(values = {var})"
        return head
    raise SystemExit(f"Unknown format: {style}")


def palette_row(palette):
    cb = "cb-safe" if palette["colorblindSafe"] else "-"
    return f'{palette["name"][:34]:34}  {palette["category"][:11]:11}  {len(palette["colors"]):>2}  {cb:8}  {palette.get("source") or ""}'


# -------------------------------------------------------------------- commands
def cmd_list(palettes, args):
    result = palettes
    if args.category:
        result = [p for p in result if p["category"] == args.category]
    if args.plot:
        result = [p for p in result if args.plot in p["recommendedFor"]]
    if args.colorblind_safe:
        result = [p for p in result if p["colorblindSafe"]]
    if args.min_colors:
        result = [p for p in result if len(p["colors"]) >= args.min_colors]
    if args.max_colors:
        result = [p for p in result if len(p["colors"]) <= args.max_colors]
    if args.source:
        needle = args.source.lower()
        result = [p for p in result if needle in (p.get("source") or "").lower()]
    if args.search:
        needle = args.search.lower()
        result = [
            p
            for p in result
            if needle in p["name"].lower()
            or needle in p["description"].lower()
            or any(needle in t.lower() for t in p["tags"])
        ]
    total = len(result)
    if args.limit:
        result = result[: args.limit]
    if args.format == "json":
        print(json.dumps(result, ensure_ascii=False, indent=2))
        return
    if args.format == "names":
        print("\n".join(p["name"] for p in result))
        return
    print(f"{total} palette(s) match" + (f", showing {len(result)}" if len(result) < total else "") + ":\n")
    print(f'{"NAME":34}  {"CATEGORY":11}  {"N":>2}  {"CVD":8}  SOURCE')
    for palette in result:
        print(palette_row(palette))


def cmd_get(palettes, args):
    palette = find_palette(palettes, args.name)
    print(format_palette(palette, args.format))


def cmd_recommend(palettes, args):
    def score(palette):
        value = 0.0
        if args.plot and args.plot in palette["recommendedFor"]:
            value += 3
        if args.category and palette["category"] == args.category:
            value += 2
        if args.colorblind_safe and palette["colorblindSafe"]:
            value += 2
        value += palette["colorblindScore"] * 0.5
        if args.n:
            if palette["category"] == "categorical":
                value += 1 if len(palette["colors"]) >= args.n else -2
            else:
                value += 0.5
        return value

    result = list(palettes)
    if args.category:
        result = [p for p in result if p["category"] == args.category]
    if args.colorblind_safe:
        result = [p for p in result if p["colorblindSafe"]]
    if args.plot:
        result = [p for p in result if p["recommendedFor"]]
    if args.n and args.category == "categorical":
        result = [p for p in result if len(p["colors"]) >= args.n]
    result.sort(key=score, reverse=True)
    result = result[: args.limit]
    if args.format == "json":
        print(json.dumps(result, ensure_ascii=False, indent=2))
        return
    print(f"Top {len(result)} recommendation(s):\n")
    print(f'{"NAME":34}  {"CATEGORY":11}  {"N":>2}  {"CVD":8}  SOURCE')
    for palette in result:
        print(palette_row(palette))
    if result:
        print("\nGet colors with:  palette.py get " + json.dumps(result[0]["name"]) + " --format python")


def cmd_search_color(palettes, args):
    try:
        query = rgb_to_oklab(hex_to_rgb(args.hex))
    except ValueError as error:
        raise SystemExit(str(error))
    scored = []
    for palette in palettes:
        nearest = min(oklab_distance(rgb_to_oklab(hex_to_rgb(c)), query) for c in palette["colors"])
        scored.append((nearest, palette))
    scored.sort(key=lambda item: item[0])
    scored = scored[: args.limit]
    if args.format == "json":
        print(json.dumps([p for _, p in scored], ensure_ascii=False, indent=2))
        return
    print(f"Palettes nearest to {args.hex.upper()}:\n")
    print(f'{"NAME":34}  {"CATEGORY":11}  {"N":>2}  {"CVD":8}  SOURCE')
    for _, palette in scored:
        print(palette_row(palette))


def cmd_resample(palettes, args):
    palette = find_palette(palettes, args.name)
    colors = resample(palette["colors"], args.n)
    if args.format == "json":
        print(json.dumps({"name": palette["name"], "n": args.n, "colors": colors}, ensure_ascii=False))
        return
    if args.format == "python":
        arr = "[" + ", ".join(f'"{c}"' for c in colors) + "]"
        print(f'# {palette["name"]} resampled to {args.n}\n{slug(palette["name"])}_{args.n} = {arr}')
        return
    print(" ".join(colors))


# ------------------------------------------------------------------------- main
def build_parser():
    parser = argparse.ArgumentParser(prog="palette.py", description="Query SciPalette scientific color palettes.")
    sub = parser.add_subparsers(dest="command", required=True)

    p_list = sub.add_parser("list", help="Filter/browse palettes")
    p_list.add_argument("--category", choices=["categorical", "sequential", "diverging", "heatmap"])
    p_list.add_argument("--plot", help="bar, line, scatter, umap, heatmap, volcano, boxplot")
    p_list.add_argument("--colorblind-safe", action="store_true")
    p_list.add_argument("--min-colors", type=int)
    p_list.add_argument("--max-colors", type=int)
    p_list.add_argument("--source", help="Substring of the source/collection, e.g. paletteer, ColorLab")
    p_list.add_argument("--search", help="Substring of name/description/tags")
    p_list.add_argument("--limit", type=int, default=40)
    p_list.add_argument("--format", choices=["table", "names", "json"], default="table")

    p_get = sub.add_parser("get", help="Get one palette's colors/code")
    p_get.add_argument("name", help="Palette name or id")
    p_get.add_argument("--format", choices=["hex", "python", "r", "css", "json"], default="hex")

    p_rec = sub.add_parser("recommend", help="Suggest palettes for a plot/constraints")
    p_rec.add_argument("--plot", help="bar, line, scatter, umap, heatmap, volcano, boxplot")
    p_rec.add_argument("--category", choices=["categorical", "sequential", "diverging", "heatmap"])
    p_rec.add_argument("--n", type=int, help="Number of groups/colors needed")
    p_rec.add_argument("--colorblind-safe", action="store_true")
    p_rec.add_argument("--limit", type=int, default=8)
    p_rec.add_argument("--format", choices=["table", "json"], default="table")

    p_sc = sub.add_parser("search-color", help="Find palettes containing a near color")
    p_sc.add_argument("hex", help="Target color, e.g. #4E79A7")
    p_sc.add_argument("--limit", type=int, default=10)
    p_sc.add_argument("--format", choices=["table", "json"], default="table")

    p_rs = sub.add_parser("resample", help="Resample a ramp to exactly N colors")
    p_rs.add_argument("name", help="Palette name or id")
    p_rs.add_argument("n", type=int, help="Number of colors")
    p_rs.add_argument("--format", choices=["hex", "python", "json"], default="hex")

    return parser


def main(argv=None):
    args = build_parser().parse_args(argv)
    palettes = load_palettes()
    dispatch = {
        "list": cmd_list,
        "get": cmd_get,
        "recommend": cmd_recommend,
        "search-color": cmd_search_color,
        "resample": cmd_resample,
    }
    dispatch[args.command](palettes, args)


if __name__ == "__main__":
    main()
