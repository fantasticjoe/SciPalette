# scipalette adapters — beyond Claude Code

The palette engine (`../scripts/palette.py` + `../data/palettes.json`) is
agent-agnostic: any agent that can run a shell command or speak MCP can use it.
These adapters wire it into other agent ecosystems. Pick the one(s) your tools use.

Everywhere below, `/ABS/PATH/skills/scipalette` is wherever you copied this skill
directory.

| Adapter | For | Install |
| --- | --- | --- |
| [`mcp/`](./mcp) | **Any MCP client** — Cursor, Cline, Windsurf, Zed, Continue, Claude Code | Add the server to the client's MCP config — see [mcp/README.md](./mcp/README.md) |
| [`AGENTS.md`](./AGENTS.md) | **Codex CLI, Aider, Gemini CLI, Jules** and other `AGENTS.md` readers | Append its content to your project's `AGENTS.md` |
| [`cursor/scipalette.mdc`](./cursor/scipalette.mdc) | **Cursor** (rules) | Copy to `.cursor/rules/scipalette.mdc` |
| [`copilot/scipalette.instructions.md`](./copilot/scipalette.instructions.md) | **GitHub Copilot** | Copy to `.github/instructions/scipalette.instructions.md` |

## Which should I use?

- **MCP server** is the highest-leverage option: one server, structured tools,
  works across many agents at once. Prefer it when your agent supports MCP.
- The **rules/instructions files** (AGENTS.md, Cursor `.mdc`, Copilot
  `.instructions.md`) are lightweight — they just teach the agent to call the
  `palette.py` CLI. Use them for agents that read those conventions but don't (or
  you'd rather not) run an MCP server.

They're not mutually exclusive; you can install several. After adding an adapter,
restart/reload the agent.

## Editing the path

The rules/instructions files reference `SCIPALETTE_CLI="/ABS/PATH/.../palette.py"`.
Replace `/ABS/PATH` with the real absolute path before use. The MCP config
likewise takes an absolute path to `mcp/server.py`.
