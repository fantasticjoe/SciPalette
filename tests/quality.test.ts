import test from "node:test";
import assert from "node:assert/strict";
import { evaluatePaletteQuality } from "../src/lib/palette-quality";
import { palettes } from "../src/lib/palettes";
import { auditPalettes } from "../src/lib/palette-audit";
import { parseCheckerColors, parseHexColors } from "../src/lib/palette-parse";
import { paletteCapacity } from "../src/lib/filter-options";
import { filterPalettes, findClosestPalettesByColors } from "../src/lib/palette-utils";
import type { Palette } from "../src/lib/types";

const check = (category: Palette["category"], colors: string[], background: Palette["background"] = "white") =>
  evaluatePaletteQuality({ category, colors, background });

test("categorical checks identify the affected swatches and change with the surface", () => {
  const light = ["#FFDE8C", "#88E0FF"];
  const white = check("categorical", light);
  assert.equal(white.status, "review");
  const surface = white.checks.find(c => c.key === "background");
  assert.equal(surface?.pass, false);
  assert.ok(surface?.hint.includes("#"));
  assert.ok(check("categorical", light, "dark").checks.find(c => c.key === "background")?.pass);
  const close = check("categorical", ["#002233", "#002234", "#FFAB23"]);
  assert.equal(close.checks.find(c => c.key === "separation")?.pass, false);
  assert.ok(close.checks.some(c => c.key === "simulation" && !c.pass));
  assert.ok(close.checks.find(c => c.key === "separation")?.hint.includes("#002234"));
});

test("a ramp can touch white and can run in either direction, but turns deserve review", () => {
  const colors = ["#171717", "#555555", "#999999", "#CCCCCC", "#FFFFFF"];
  for (const ramp of [colors, colors.toReversed()]) {
    const report = check("sequential", ramp);
    assert.equal(report.status, "clear");
    assert.equal(report.checks.some(c => c.key === "background"), false);
  }
  assert.ok(check("sequential", ["#000000", "#CCCCCC", "#666666", "#FFFFFF"])
    .checks.some(c => c.key === "order" && !c.pass));
  assert.ok(check("sequential", ["#161616", "#222222", "#252525"]).checks.some(c => c.key === "span" && !c.pass));
});

test("diverging and heatmap rules recognize light and dark centers, including even palettes", () => {
  for (const colors of [
    ["#08306B", "#6BAED6", "#F7F7F7", "#FC9272", "#99000D"],
    ["#9EB0FF", "#303359", "#110F09", "#80331D", "#FFADAD"],
    ["#08306B", "#CBDADF", "#FFDDD7", "#99000D"],
  ]) {
    const report = check("diverging", colors);
    assert.equal(report.checks.find(c => c.key === "center")?.pass, true);
    assert.equal(check("heatmap", colors).mode, "diverging");
  }
  assert.equal(check("heatmap", ["#000000", "#666666", "#FFFFFF"]).mode, "sequential");
  assert.equal(check("diverging", ["#000000", "#666666", "#FFFFFF"]).checks.find(c => c.key === "center")?.pass, false);
});

test("audit blocks malformed palettes before distance checks and limits legacy repeat exceptions", () => {
  const one = palettes[0];
  for (const colors of [[], ["#112233"], ["#111111", "invalid"], ["#12ABEF", "#12abef"]]) {
    const report = auditPalettes([{ ...one, colors }]);
    assert.equal(report.passed, false);
    assert.match(report.issues[0].message, new RegExp(one.name));
  }
  const legacy = palettes.find(p => p.name === "Lagoon")!;
  assert.ok(auditPalettes([legacy]).passed);
  assert.equal(evaluatePaletteQuality(legacy).status, "repeat");
  assert.equal(auditPalettes([{...legacy, colors: [...legacy.colors, "#205EA7"]}]).passed, false);
  assert.equal(auditPalettes([{...legacy, id: "another"}]).passed, false);
  assert.equal(auditPalettes([one, {...palettes[1], id: one.id}]).passed, false);
  assert.equal(auditPalettes([{ ...one, category: "diverging", colors: ["#111111", "#FFFFFF"] }]).passed, false);
  assert.equal(paletteCapacity(legacy), 8);
  assert.ok(!filterPalettes("Lagoon", "categorical", "all", false, "9-12").includes(legacy));
});

test("checker alternatives stay in the selected family", () => {
  const results = findClosestPalettesByColors(["#FFFFFF", "#123456", "#204060"], 4, "diverging");
  assert.equal(results.length, 4);
  assert.ok(results.every(({ palette }) => palette.category === "diverging"));
});

test("the checker can preserve repeated stops while ordinary import still deduplicates", () => {
  const input = "#112233, #FFFFFF, #123";
  assert.deepEqual(parseHexColors(input), ["#112233", "#FFFFFF"]);
  assert.deepEqual(parseCheckerColors(input, "#FFFFFF").colors, ["#112233", "#FFFFFF", "#112233"]);
});

test("checker measures displayed colors after transparency and warns when it reaches the limit", () => {
  const raw = "#00000080, #1230, #FFFFFF, #abc";
  const white = parseCheckerColors(raw, "#FFFFFF");
  assert.deepEqual(white.colors, ["#7F7F7F", "#FFFFFF", "#FFFFFF", "#AABBCC"]);
  assert.ok(white.hasAlpha && !white.truncated);
  assert.equal(check("categorical", white.colors).status, "repeat");
  assert.deepEqual(parseCheckerColors(raw, "#171717").colors.slice(0, 2), ["#0B0B0B", "#171717"]);
  assert.equal(parseCheckerColors("#ABC ".repeat(40), "#FFFFFF").truncated, false);
  assert.equal(parseCheckerColors("#ABC ".repeat(41), "#FFFFFF").truncated, true);
  assert.equal(parseCheckerColors("2024 add", "#171717").colors.length, 0);
});

test("the library has actionable, finite quality evidence for every entry", () => {
  const all = palettes.map(evaluatePaletteQuality);
  assert.equal(all.filter(q => q.status === "repeat").length, 5);
  for (const report of all) {
    assert.ok(report.checks.length >= 3);
    assert.ok(report.checks.every(c => c.hint && !/NaN|Infinity/.test(c.value)));
    assert.equal(report.status === "clear", report.checks.every(c => c.pass));
  }
});
