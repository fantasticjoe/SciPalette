import test from "node:test";
import assert from "node:assert/strict";
import { getPalettesByTag } from "../src/lib/palettes";
import { groupByResearchUse } from "../src/lib/research";
import { getPaletteSourceGroup } from "../src/lib/attribution";
import { paletteFeatures } from "../src/lib/palette-clusters";
import { hexToRgb, rgbToOklch } from "../src/lib/art2pal/color";
import { getGrayscaleContrastReport } from "../src/lib/grayscale-contrast";

const muted = getPalettesByTag("muted-journals");

test("Muted Journals covers each research use with three independent low-chroma designs", () => {
  assert.equal(muted.length, 30);
  assert.equal(muted.filter(p => p.category === "categorical").length, 22);
  assert.equal(muted.filter(p => p.tags.includes("print")).length, 8);
  assert.equal(muted.filter(p => p.background === "dark").length, 4);
  for (const group of groupByResearchUse(muted)) {
    assert.equal(group.items.length, 3, group.label);
  }
  for (const p of muted) {
    assert.equal(getPaletteSourceGroup(p.source), "muted-journals", p.name);
    assert.ok(p.tags.includes("journal-inspired") && p.tags.includes("low-chroma"), p.name);
    assert.ok(paletteFeatures(p.colors).chroma <= 0.078, p.name);
    if (p.category === "categorical") {
      assert.equal(p.tags.includes("print"), getGrayscaleContrastReport(p.colors).passes, p.name);
    }
    for (const color of p.colors) {
      const rgb = hexToRgb(color);
      assert.ok(rgbToOklch(rgb).C <= 0.09, p.name + " " + color);
      // A deep shade can still look saturated even at low OKLCH chroma.
      const hi = Math.max(rgb.r, rgb.g, rgb.b);
      const lo = Math.min(rgb.r, rgb.g, rgb.b);
      const saturation = hi === lo ? 0 : (hi - lo) / (255 - Math.abs(hi + lo - 255));
      assert.ok(saturation <= 0.375, p.name + " " + color);
    }
  }
});
