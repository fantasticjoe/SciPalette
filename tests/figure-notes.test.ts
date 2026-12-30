import assert from "node:assert/strict";
import test from "node:test";
import { palettes, getPalettesByTag } from "../src/lib/palettes";
import { evaluatePaletteQuality, surfaces } from "../src/lib/palette-quality";
import { getPaletteColorDistance } from "../src/lib/palette-deduplication";
import { getPaletteSourceGroup } from "../src/lib/attribution";
import { calculateContrastRatio, hexToRgb } from "../src/lib/art2pal/color";
import { getGrayscaleContrastReport } from "../src/lib/grayscale-contrast";
import { primaryResearchUse } from "../src/lib/research";
import { filterPalettes } from "../src/lib/palette-utils";

const notes = getPalettesByTag("figure-notes");

test("ten Figure Notes designs are discoverable by source and Chinese keyword", () => {
  assert.equal(notes.length, 10);
  assert.equal(new Set(notes.map(primaryResearchUse)).size, 8);
  for (const term of ["小红书", "顶刊配色", "Xiaohongshu"]) {
    const hits = filterPalettes(term, "all", "all", false, "all", "figure-notes", { journalOnly: true });
    assert.deepEqual(hits.map(p => p.id), notes.map(p => p.id));
  }
  for (const p of notes) assert.equal(getPaletteSourceGroup(p.source), "figure-notes", p.name);
});

test("each new design is distinct and legible on its intended surface", () => {
  assert.equal(notes.filter(p => p.category === "categorical").length, 8);
  for (const p of notes) {
    assert.ok(p.colorblindSafe && primaryResearchUse(p), p.name);
    assert.equal(evaluatePaletteQuality(p).status, "clear", p.name);
    if (p.category === "categorical") {
      assert.ok(p.colorblindReport.minimumDistance >= 0.06, p.name);
      const bg = hexToRgb(surfaces[p.background]);
      assert.ok(p.colors.every(c => calculateContrastRatio(hexToRgb(c), bg) >= 3.2), p.name);
      assert.equal(p.tags.includes("print"), getGrayscaleContrastReport(p.colors).passes, p.name);
    }
    for (const other of palettes) {
      if (other !== p) assert.ok(getPaletteColorDistance(p.colors, other.colors) > 0.045, p.name + " / " + other.name);
    }
  }
});
