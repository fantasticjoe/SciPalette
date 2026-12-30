import { readFileSync, writeFileSync } from "node:fs";

const read = file => JSON.parse(readFileSync(file, "utf8"));
const catalog = read("dist/palettes/catalog.json");
// Package lookup by name predates 272 changes to the website display names.
const legacyNames = read("scripts/legacy-palette-names.json");
const targets = {
  python: "packages/python/src/scipalette/data/palettes.json",
  r: "packages/r/inst/extdata/palettes.json",
  skill: "skills/scipalette/data/palettes.json",
};

const target = process.argv[2];
if (target && !Object.hasOwn(targets, target)) throw new Error(`Unknown catalog target: ${target}`);
const palettes = catalog.palettes.map(p => ({ ...p, name: legacyNames[p.id] ?? p.name }));
if (new Set(palettes.map(p => p.name)).size !== palettes.length) {
  throw new Error("Duplicate offline palette name");
}

for (const [key, file] of Object.entries(targets)) {
  if (target && target !== key) continue;
  const compact = key === "skill";
  const records = compact ? palettes.map(({ url, ...rest }) => rest) : palettes;
  const data = JSON.stringify({ ...catalog, palettes: records }, null, 2);
  writeFileSync(file, (compact ? data.replace(/^ +/gm, "") : data) + "\n");
  console.log(`Wrote ${palettes.length} palettes to ${file}`);
}
