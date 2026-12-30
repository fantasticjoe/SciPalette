import test from "node:test";
import assert from "node:assert/strict";
import { palettes } from "../src/lib/palettes";
import { scenarioOptions } from "../src/lib/research";
import { evaluatePaletteQuality, surfaces } from "../src/lib/palette-quality";
import { paletteFeatures } from "../src/lib/palette-clusters";
import { getPaletteSourceGroup } from "../src/lib/attribution";
import { getGrayscaleContrastReport } from "../src/lib/grayscale-contrast";
import { getPaletteColorDistance } from "../src/lib/palette-deduplication";
import { calculateContrastRatio, hexToRgb, rgbToOklab, oklabDistance } from "../src/lib/art2pal/color";

const originals = palettes.filter(p => p.tags.includes("figure-studies"));
const studies = palettes.filter(p => p.tags.some(t => ["figure-studies", "muted-journals", "figure-notes"].includes(t)));
const categorical = studies.filter(p => p.category === "categorical");

test("Figure Studies provides three distinct designs for each of the ten research tasks", () => {
  assert.equal(originals.length, 30);
  assert.equal(originals.filter(p => p.category === "categorical").length, 22);
  assert.equal(originals.filter(p => p.tags.includes("journal-inspired")).length, 12);
  assert.equal(originals.filter(p => p.tags.includes("print")).length, 6);
  const scenarios = scenarioOptions.map(s => String(s.value)).filter(value => value !== "all");
  for (const value of scenarios) {
    const matches = originals.filter(p => p.tags.find(tag => scenarios.includes(tag)) === value);
    assert.equal(matches.length, 3, value);
  }
  for (const p of originals) assert.equal(getPaletteSourceGroup(p.source), "figure-studies", p.name);
});

test("each new study passes the figure checks and stays distinct across the catalog", () => {
  for (const p of studies) {
    assert.ok(p.recommendedFor.length > 0);
    assert.ok(p.colors.every(c => /^#[0-9A-F]{6}$/.test(c)));
    assert.equal(p.colorblindSafe, true, p.name);
    assert.equal(evaluatePaletteQuality(p).status, "clear", p.name);
    for (const other of palettes) {
      if (p === other) continue;
      assert.ok(getPaletteColorDistance(p.colors, other.colors) >= 0.045, p.name + " / " + other.name);
    }
  }
});

test("new group colors retain separation, balanced chroma and contrast on the stated surface", () => {
  assert.ok(categorical.some(p => p.colors.length >= 8));
  assert.ok(categorical.some(p => p.background === "dark"));
  for (const p of categorical) {
    assert.ok(p.colorblindReport.minimumDistance >= 0.06, p.name);
    const bg = hexToRgb(surfaces[p.background]);
    assert.ok(p.colors.every(c => calculateContrastRatio(hexToRgb(c), bg) >= 3.2), p.name);
    // The neutral middle marks observations outside the two highlighted groups.
    const peerColors = p.recommendedFor.includes("volcano") ? [p.colors[0], p.colors[2]] : p.colors;
    assert.ok(paletteFeatures(peerColors).chromaSD <= 0.022, p.name);
    if (p.tags.includes("print")) assert.ok(getGrayscaleContrastReport(p.colors).passes, p.name);
  }
});

test("new ramps have smooth perceptual steps and strictly ordered lightness on each side", () => {
  const ramps = studies.filter(p => p.category !== "categorical");
  assert.equal(ramps.length, 18);
  for (const p of ramps) {
    assert.equal(p.colors.length, 9);
    const report = evaluatePaletteQuality(p);
    const labs = p.colors.map(c => rgbToOklab(hexToRgb(c)));
    const steps = labs.slice(1).map((lab, i) => oklabDistance(lab, labs[i]));
    assert.ok(Math.min(...steps) >= 0.06, p.name);
    assert.ok(Math.max(...steps) / Math.min(...steps) <= 1.22, p.name);
    const arms = report.mode === "sequential" ? [labs] : [labs.slice(0, 5), labs.slice(4).reverse()];
    for (const arm of arms) {
      const direction = Math.sign(arm.at(-1)!.L - arm[0].L);
      assert.ok(arm.slice(1).every((c, i) => (c.L - arm[i].L) * direction >= 0.045), p.name);
    }
    if (report.mode === "diverging") {
      assert.ok(Math.abs(labs[0].L - labs[8].L) < 0.035, p.name);
      assert.ok(Math.hypot(labs[4].a, labs[4].b) < 0.02, p.name);
    }
  }
});
