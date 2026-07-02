# SciPalette MCP server

Exposes the palette library as [MCP](https://modelcontextprotocol.io) tools, so
**any MCP-compatible agent** (Cursor, Cline, Windsurf, Zed, Continue, Claude
Code, …) can query palettes while writing plotting code. It reuses the shared
engine in `../../scripts/palette.py` — no duplicated data or logic.

**Tools:** `recommend`, `get_palette`, `list_palettes`, `search_color`, `resample`.

## Requirements

Python ≥ 3.10 and the `mcp` package. The simplest zero-install runner is
[`uv`](https://docs.astral.sh/uv/):

```bash
uv run --with mcp python /ABS/PATH/skills/scipalette/adapters/mcp/server.py
```

Or install into a venv and point the client at that Python:

```bash
python3 -m venv ~/.scipalette-mcp && ~/.scipalette-mcp/bin/pip install mcp
```

## Configure your client

All clients use the same shape. Replace `/ABS/PATH` with the absolute path to
this repo (or wherever you copied `skills/scipalette`).

Using `uv` (recommended — no venv to manage):

```json
{
  "mcpServers": {
    "scipalette": {
      "command": "uv",
      "args": ["run", "--with", "mcp", "python",
               "/ABS/PATH/skills/scipalette/adapters/mcp/server.py"]
    }
  }
}
```

Using a venv Python:

```json
{
  "mcpServers": {
    "scipalette": {
      "command": "/ABS/PATH/.scipalette-mcp/bin/python",
      "args": ["/ABS/PATH/skills/scipalette/adapters/mcp/server.py"]
    }
  }
}
```

Where each client reads it:

| Client | Config location |
| --- | --- |
| **Claude Code** | `claude mcp add scipalette -- uv run --with mcp python /ABS/PATH/.../server.py`, or add the block to `.mcp.json` |
| **Cursor** | `.cursor/mcp.json` (project) or `~/.cursor/mcp.json` (global) |
| **Windsurf** | `~/.codeium/windsurf/mcp_config.json` |
| **Cline / Roo** | the extension's `cline_mcp_settings.json` |
| **Zed** | `settings.json` → `context_servers` |
| **Continue** | `~/.continue/config.json` → `mcpServers` |

After adding it, restart/reload the client. The agent will call the tools
automatically when it needs colors; you can also ask it to "use scipalette to
recommend a colorblind-safe palette for 8 UMAP clusters."

## Test locally

```bash
uv run --with mcp mcp dev /ABS/PATH/skills/scipalette/adapters/mcp/server.py
```

(the MCP Inspector opens; try the `recommend` and `get_palette` tools.)
