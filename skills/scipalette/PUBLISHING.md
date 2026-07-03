# Publishing the `scipalette` Claude Code plugin

The repository is already a working plugin marketplace, so anyone can install it
today without any submission:

```text
/plugin marketplace add fantasticjoe/SciPalette
/plugin install scipalette@scipalette
```

To also list it in Anthropic's **public community marketplace** (so users can
`/plugin install scipalette@claude-community`), submit it for review.

## Status (verified during prep)

- `claude plugin validate .` (marketplace manifest) → **passed**.
- `claude plugin validate ./skills/scipalette` (plugin manifest) → **passed**.

## Submit to the community marketplace

1. Run the local check (the review pipeline runs the same one):
   ```bash
   claude plugin validate ./skills/scipalette
   ```
2. Submit via one of the in-app forms:
   - **claude.ai**: <https://claude.ai/admin-settings/directory/submissions/plugins/new>
     (requires a Team or Enterprise org with directory-management access)
   - **Console** (for individual authors): <https://platform.claude.com/plugins/submit>
3. Review runs `claude plugin validate` plus automated safety screening. Approved
   plugins are pinned to a commit SHA in
   [`anthropics/claude-plugins-community`](https://github.com/anthropics/claude-plugins-community);
   the public catalog syncs nightly, so there can be a short delay before it's
   installable.
4. After approval:
   ```text
   /plugin marketplace add anthropics/claude-plugins-community
   /plugin install scipalette@claude-community
   ```

## Versioning

Bump `version` in both `skills/scipalette/.claude-plugin/plugin.json` and the
plugin entry in `.claude-plugin/marketplace.json` for each release. If you omit
the version, the git commit SHA is used and every commit counts as a new version.
CI on the community catalog bumps the pinned SHA automatically as you push.

## Refreshing the bundled data

```bash
npm run build   # regenerates dist/palettes/catalog.json
# then regenerate skills/scipalette/data/palettes.json (see skills/scipalette/README.md)
```
