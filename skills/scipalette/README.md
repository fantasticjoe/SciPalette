# scipalette — Agent Skill

A self-contained [Agent Skill](https://docs.claude.com/en/docs/claude-code/skills) that lets a coding agent query SciPalette's 800+ scientific color palettes and get paste-ready colors or plotting code while it writes visualization code.

- **Zero dependencies** — one Python standard-library script (`scripts/palette.py`) + bundled data (`data/palettes.json`).
- **No network** — the palette catalog is bundled.

## Install

### Option A — Claude Code plugin (recommended)

This repo is a Claude Code plugin marketplace. Add it once, then install the plugin:

```text
/plugin marketplace add fantasticjoe/SciPalette
/plugin install scipalette@scipalette
```

Update later with `/plugin marketplace update scipalette`. This is the versioned, one-command path and works across all your projects.

### Option B — copy the skill manually

Copy this directory into a skills location that your agent reads:

```bash
# Personal — available in every Claude Code session on this machine:
cp -R skills/scipalette ~/.claude/skills/scipalette

# Or scope it to a single project:
cp -R skills/scipalette /path/to/project/.claude/skills/scipalette
```

Either way, the skill auto-loads; the agent invokes it when it detects color/plotting work (see the `description` in `SKILL.md`). You can also trigger it explicitly, e.g. "use scipalette to pick a colorblind-safe palette for 8 groups."

Verify:

```bash
python3 ~/.claude/skills/scipalette/scripts/palette.py recommend --plot umap --n 10 --colorblind-safe
```

### Other agents (Cursor, Copilot, Codex, MCP, …)

The `palette.py` engine is agent-agnostic. [`adapters/`](./adapters) wires it into
other ecosystems — an **MCP server** (Cursor, Cline, Windsurf, Zed, Continue,
Claude Code), a generic **AGENTS.md** snippet (Codex CLI, Aider, Gemini CLI), a
**Cursor** rule, and **GitHub Copilot** instructions. See
[adapters/README.md](./adapters/README.md).

## Usage

See `SKILL.md` for the full command reference. Quick examples:

```bash
python3 scripts/palette.py get "Okabe-Ito" --format python
python3 scripts/palette.py list --category diverging --colorblind-safe
python3 scripts/palette.py search-color "#4E79A7"
python3 scripts/palette.py resample "Viridis Heatmap" 7 --format python
```

## Refreshing the bundled data

The data is generated from the site catalog. From the repo root:

```bash
npm run build   # regenerates dist/palettes/catalog.json
python3 - <<'PY'
import json
cat = json.load(open("dist/palettes/catalog.json"))
keep = ("id","name","description","category","colors","recommendedFor","tags","colorblindSafe","colorblindScore","background","source")
out = {k: cat[k] for k in ("schemaVersion","generatedAt","count")}
out["palettes"] = [{k: p[k] for k in keep} for p in cat["palettes"]]
json.dump(out, open("skills/scipalette/data/palettes.json","w"), ensure_ascii=False, indent=0)
print("wrote", out["count"], "palettes")
PY
```

Related: [`packages/python`](../../packages/python) is a richer pip-installable package with the same data and native matplotlib helpers.
