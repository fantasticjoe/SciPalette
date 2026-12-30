import test from "node:test";
import assert from "node:assert/strict";
import { materializePalette, palettes, paletteSources } from "../src/lib/palettes";
import { evaluatePaletteColorblindAccessibility } from "../src/lib/color-vision";
import { scenarioOptions, matchesScenario } from "../src/lib/research";
import { getPaletteRecommendations, recommendationPresets } from "../src/lib/palette-recommendations";
import { getPaletteSourceGroup } from "../src/lib/attribution";
import { filterPalettes } from "../src/lib/palette-utils";
import { findPaletteDuplicates } from "../src/lib/palette-deduplication";

test("palette reports are evaluated on demand and shared by all accessibility fields", () => {
  const source = paletteSources[0];
  let reads = 0;
  const colors = new Proxy(source.colors, {
    get(target, key, receiver) {
      if (key === "0") reads++;
      return Reflect.get(target, key, receiver);
    },
  });
  const palette = materializePalette("lazy-evaluation", { ...source, colors });
  assert.equal(reads, 0);
  const report = evaluatePaletteColorblindAccessibility(source.colors);
  assert.equal(palette.colorblindSafe, report.safe);
  const firstRead = reads;
  assert.ok(firstRead > 0);
  assert.equal(palette.colorblindScore, report.score);
  assert.deepEqual(palette.colorblindReport, report);
  assert.equal(reads, firstRead);
});

test("pasted search terms ignore surrounding whitespace and case", () => {
  const search = (term: string) => filterPalettes(term, "all", "all", false, "all").map(p => p.id);
  const matches = search("UMAP");
  assert.ok(matches.length > 0);
  assert.deepEqual(search("  uMap\n"), matches);
});

test("duplicate checks read each palette's colors once instead of once per pair", () => {
  let reads = 0;
  const sample = palettes.slice(0, 20).map(palette => Object.defineProperty({ ...palette }, "colors", {
    get() {
      reads++;
      return palette.colors;
    },
  }));
  const expected = findPaletteDuplicates(palettes.slice(0, sample.length));
  const result = findPaletteDuplicates(sample);
  assert.equal(reads, sample.length);
  assert.deepEqual(result, expected);
});

test("journal-inspired figures and sampled scientific maps identify provenance and use cases", () => {
  const journal = palettes.filter(p => p.tags.includes("journal-inspired"));
  const scientific = palettes.filter(p => p.tags.includes("scientific-colour-maps"));
  assert.ok(journal.length >= 36, "missing journal adaptations");
  assert.ok(scientific.length >= 12, "missing published colour maps");
  const cycles = palettes.filter(p => getPaletteSourceGroup(p.source) === "petroff");
  const ocean = palettes.filter(p => getPaletteSourceGroup(p.source) === "cmocean");
  assert.deepEqual(cycles.map(p => p.colors.length), [6, 8, 10]);
  assert.equal(cycles[0].colors[0], "#5790FC");
  assert.ok(ocean.length >= 15 && ocean.every(p => p.colors.length === 9));
  const additions = new Set([...journal, ...scientific, ...cycles, ...ocean]);
  for (const p of additions) {
    assert.ok(scenarioOptions.some(({value}) => value !== "all" && matchesScenario(p, value)), p.name);
    assert.ok(p.colors.every(color => /^#[A-F0-9]{6}$/.test(color)), p.name);
    assert.ok(p.recommendedFor.length > 0);
    assert.ok(p.source && !/official/i.test(p.source));
    assert.equal(new Set(p.colors).size, p.colors.length);
  }
  const duplicates = findPaletteDuplicates(palettes, { nearDuplicateDistance: 0.035 });
  for (const pairs of [duplicates.exact, duplicates.orderInsensitive, duplicates.near]) {
    assert.deepEqual(pairs.filter(pair => pair.palettes.some(p => additions.has(p))).map(p => p.ids), []);
  }
  for (const { value } of scenarioOptions) {
    assert.ok(journal.some(p => matchesScenario(p, value)), value);
  }
});

test("research scenarios intersect with journal style and accessibility filters", () => {
  const survival = filterPalettes("", "all", "line", true, "all", "all", { scenario: "survival", journalOnly: true });
  assert.ok(survival.some(p => p.name.includes("NEJM")));
  assert.ok(survival.every(p => p.tags.includes("survival") && p.colorblindSafe));
  const spatial = filterPalettes("", "all", "all", false, "all", "scientific-maps", { scenario: "spatial" });
  assert.ok(spatial.length > 0 && spatial.every(p => p.tags.includes("spatial")));
  const journals = filterPalettes("", "all", "all", false, "all", "all", { journalOnly: true });
  assert.ok(journals.some(p => p.name === "NPG (Nature)"));
  assert.ok(!journals.some(p => p.name === "GSEA"));
});

test("recommendations respect research use, journal and accessibility requirements together", () => {
  const input = {
    ...recommendationPresets.clinicalGroups,
    scenario: "survival" as const,
    journalOnly: true,
    plotType: "line" as const,
  };
  const matches = getPaletteRecommendations(input, 10);
  assert.deepEqual(matches.map(result => result.palette.name).sort(), [
    "Four survival curves", "Harbor strata", "Ink & lichen", "Iris survival",
    "JCO style · Response groups", "NEJM style · Survival curves",
  ]);
  assert.ok(matches.every(({ palette }) => palette.colorblindSafe));
  for (const scenario of scenarioOptions) {
    const results = getPaletteRecommendations({ ...input, scenario: scenario.value, colorblindOnly: false });
    assert.ok(results.length > 0, scenario.value);
    assert.ok(results.every(({palette}) => matchesScenario(palette, scenario.value)));
  }
});
