import assert from "node:assert/strict";
import test from "node:test";
import { hexToRgb, rgbToOklch } from "../src/lib/art2pal/color";
import { figureNotes } from "../src/lib/figure-notes";
import { paletteFeatures } from "../src/lib/palette-clusters";
import { getPaletteColorDistance } from "../src/lib/palette-deduplication";
import { evaluatePaletteQuality, minimumMarkContrast, qualityLimits } from "../src/lib/palette-quality";
import { palettes } from "../src/lib/palettes";
import { referencePalettes } from "../src/lib/reference-palettes";
import { scenarioOptions } from "../src/lib/research";

test("the collected palettes have distinct, traceable source locations", () => {
  const items = referencePalettes;
  assert.equal(items.length, 150);
  assert.equal(new Set(items.map(item => item.id)).size, items.length);
  assert.equal(new Set(items.map(item => item.source.url + "#" + item.position)).size, items.length);
  assert.deepEqual(new Set(items.map(item => item.scenario)), new Set(scenarioOptions.slice(1).map(s => s.value)));
  for (const item of items) {
    assert.match(item.id, /^[a-z0-9]+(-[a-z0-9]+)*$/);
    assert.ok(item.name && item.position && item.source.author && item.source.title);
    if (item.origin !== "paper") assert.match(item.source.url, /^https:\/\/www\.xiaohongshu\.com\/explore\/[0-9a-f]{24}$/);
    assert.ok(item.colors.length >= 2 && item.colors.every(hex => /^#[0-9A-F]{6}$/.test(hex)), item.name);
  }
});

test("batch three links each legend to a published figure and distinguishes actual UMAP panels", () => {
  const figures = referencePalettes.filter(p => p.origin === "paper");
  assert.equal(figures.length, 50);
  assert.equal(new Set(figures.map(p => p.source.doi)).size, 23);
  for (const p of figures) {
    assert.equal(p.batch, 3);
    assert.match(p.source.doi, /^10\.1038\/s\d{5}-\d{3}-\d{5}-[0-9a-z]$/);
    assert.equal(p.source.url, "https://doi.org/" + p.source.doi);
    assert.match(p.source.pmcid, /^PMC\d+$/);
    assert.ok(p.source.journal && p.source.year && Number.isInteger(p.page) && p.page > 0);
    assert.match(p.position, /^(Extended Data )?Fig\. \d/);
    assert.equal(new Set(p.colors).size, p.colors.length);
    assert.equal(p.category, "categorical");
    if (p.umap) assert.equal(p.scenario, "single-cell");
  }
  const embeddings = figures.filter(p => p.umap);
  assert.equal(embeddings.length, 27);
  assert.equal(embeddings.filter(p => p.colors.length >= 10).length, 19);
  assert.deepEqual(embeddings.filter(p => p.colors.length >= 20).map(p => p.colors.length).sort(), [20, 20, 30, 36]);
  const atlas = embeddings.find(p => p.id === "endometrial-cell-states")!;
  assert.equal(atlas.source.doi, "10.1038/s41588-024-01873-w");
  assert.equal(atlas.position, "Fig. 1c");
  assert.equal(atlas.page, 3);
  assert.deepEqual([0, 15, 16, 30, 31, 33, 34, 35].map(i => atlas.colors[i]),
    ["#196C95", "#D1D3D4", "#9C928A", "#A4A7A8", "#FEE4CC", "#FAB88E", "#C3E3D0", "#ACC2B7"]);
  assert.equal(atlas.quality, "review");
  assert.equal(embeddings.find(p => p.id === "epithelial-identities")!.position, "Fig. 3a, c");
  assert.equal(embeddings.find(p => p.id === "dermal-fibroblasts")!.colors[7], "#8881A4");
  assert.deepEqual(figures.find(p => p.id === "skin-microenvironment")!.colors.slice(5, 8),
    ["#8B81A9", "#000000", "#8C2B26"]);
  assert.ok(figures.find(p => p.id === "hippocampal-domains")!.colors.includes("#000000"));
});

test("the second collection favors lower chroma and a wider range of source accounts", () => {
  const first = referencePalettes.filter(item => item.batch === 1);
  const next = referencePalettes.filter(item => item.batch === 2);
  const authors = new Set(first.map(item => item.source.author));
  assert.equal(first.length, 50);
  assert.equal(next.length, 50);
  assert.equal(first.filter(item => item.muted).length, 3);
  assert.equal(first.filter(item => item.lowChroma).length, 17);
  assert.ok(next.every(item => !authors.has(item.source.author)));
  const accounts = new Set(next.map(item => item.source.author));
  assert.equal(accounts.size, 32);
  assert.equal(new Set(next.map(item => item.source.url)).size, 36);
  for (const account of accounts) {
    assert.ok(next.filter(item => item.source.author === account).length <= 4, account);
  }
  assert.deepEqual(new Set(next.map(item => item.scenario)), new Set(scenarioOptions.slice(1).map(s => s.value)));
  assert.equal(next.filter(item => item.origin === "research").length, 10);
  assert.equal(next.filter(item => item.origin === "design").length, 40);
  assert.equal(next.filter(item => item.lowChroma).length, 47);
  assert.equal(next.filter(item => item.muted).length, 16);
});

test("references pass the relevant checks using the printed order and stated surface", () => {
  for (const item of referencePalettes) {
    const report = evaluatePaletteQuality(item);
    const mean = paletteFeatures(item.colors).chroma;
    assert.equal(item.lowChroma, mean <= 0.078, item.name);
    const subdued = item.colors.every(hex => {
      const rgb = hexToRgb(hex);
      const high = Math.max(rgb.r, rgb.g, rgb.b);
      const low = Math.min(rgb.r, rgb.g, rgb.b);
      const saturation = high === low ? 0 : (high - low) / Math.min(high + low, 510 - high - low);
      return rgbToOklch(rgb).C <= 0.09 && saturation <= 0.375;
    });
    assert.equal(item.muted, item.lowChroma && subdued, item.name);
    if (item.origin === "paper") {
      assert.equal(item.background, "white");
      assert.notEqual(report.status, "repeat", item.name);
      assert.equal(item.quality, report.status);
      assert.deepEqual(item.flags, report.checks.filter(c => !c.pass).map(c => c.key));
      continue;
    }
    assert.equal(report.status, "clear", item.name);
    if (item.category === "categorical") {
      assert.ok(minimumMarkContrast(item.colors, item.background).min >= qualityLimits.markContrast, item.name);
    }
  }
});

test("references are distinct from each other, the five reading notes and the catalog", () => {
  const known = [...palettes.map(p => p.colors), ...figureNotes.map(note => note.samples)];
  for (const [i, item] of referencePalettes.entries()) {
    for (const colors of known) {
      assert.ok(getPaletteColorDistance(item.colors, colors) >= 0.03, item.name);
    }
    for (const other of referencePalettes.slice(0, i)) {
      const variant = item.category === "categorical" && other.category === "categorical"
        && item.colors.length !== other.colors.length;
      const distance = getPaletteColorDistance(item.colors, other.colors);
      assert.ok(distance >= (variant ? 0.065 : 0.03), item.name + " / " + other.name);
    }
  }
});
