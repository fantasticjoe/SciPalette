import test from "node:test";
import assert from "node:assert/strict";
import { parseHexColors } from "../src/lib/palette-parse";
import {
  buildSequentialRamp,
  buildDivergingRamp,
  rampQualityReport,
  MIN_RAMP_STEPS,
  MAX_RAMP_STEPS,
} from "../src/lib/color-ramp";
import { encodeShareIds, decodeShareIds } from "../src/lib/favorites";
import {
  journalThemes,
  getJournalTheme,
  generateMatplotlibTheme,
  generateGgplotTheme,
} from "../src/lib/journal-themes";

test("parseHexColors extracts hex codes from messy pasted input", () => {
  assert.deepEqual(parseHexColors("#4E79A7, #F28E2B, #59A14F"), ["#4E79A7", "#F28E2B", "#59A14F"]);
  // Bare (no-hash) 6-digit runs, mixed case, and Python-list punctuation.
  assert.deepEqual(parseHexColors('palette = ["4e79a7", "f28e2b"]'), ["#4E79A7", "#F28E2B"]);
});

test("parseHexColors expands shorthand and drops alpha and duplicates", () => {
  assert.deepEqual(parseHexColors("#abc"), ["#AABBCC"]);
  assert.deepEqual(parseHexColors("#4E79A7FF"), ["#4E79A7"]);
  assert.deepEqual(parseHexColors("#4E79A7 #4e79a7 #4E79A7"), ["#4E79A7"]);
});

test("parseHexColors ignores bare short numbers that are not colors", () => {
  // "2024" and "add" are not prefixed hex, so they must not be treated as colors.
  assert.deepEqual(parseHexColors("in 2024 we add features"), []);
});

test("buildSequentialRamp is monotonically lighter-to-darker and clamps steps", () => {
  const ramp = buildSequentialRamp("#206543", 7);
  assert.equal(ramp.length, 7);
  assert.ok(ramp.every((color) => /^#[0-9A-F]{6}$/.test(color)));

  const report = rampQualityReport(ramp, "sequential");
  assert.ok(report.lightnessOrdered);

  assert.equal(buildSequentialRamp("#206543", 1).length, MIN_RAMP_STEPS);
  assert.equal(buildSequentialRamp("#206543", 99).length, MAX_RAMP_STEPS);
});

test("buildDivergingRamp peaks light in the middle and separates the two hues", () => {
  const ramp = buildDivergingRamp("#315B8C", "#8F3C2F", 7);
  assert.equal(ramp.length, 7);

  const report = rampQualityReport(ramp, "diverging");
  assert.ok(report.lightnessOrdered, "diverging ramp should rise to a light midpoint then fall");
  assert.ok(report.minAdjacentDelta > 0);
  assert.equal(report.cvdMinAdjacentDelta.length, 3);
});

test("encode/decode favorite ids round-trips and rejects malformed tokens", () => {
  const ids = ["sp-abc123", "sp-def456"];
  const encoded = encodeShareIds(ids);
  assert.equal(encoded, "abc123.def456");
  assert.deepEqual(decodeShareIds(encoded), ids);

  assert.deepEqual(decodeShareIds(null), []);
  assert.deepEqual(decodeShareIds("abc123.abc123"), ["sp-abc123"], "duplicates collapse");
  assert.deepEqual(decodeShareIds("bad!token.sp-nope"), [], "non-matching tokens dropped");
});

test("journal themes expose complete metadata and code generators", () => {
  assert.ok(journalThemes.length >= 5);
  for (const theme of journalThemes) {
    assert.ok(theme.colors.length >= 6, `${theme.id} needs a usable cycle`);
    assert.ok(theme.colors.every((color) => /^#[0-9A-F]{6}$/.test(color)));
    assert.ok(theme.baseFontPt >= 5 && theme.baseFontPt <= 10);
    assert.ok(theme.doubleColumnMm > theme.singleColumnMm);
  }

  const nature = getJournalTheme("nature");
  assert.ok(nature);
  const mpl = generateMatplotlibTheme(nature!);
  assert.match(mpl, /axes\.prop_cycle/);
  assert.match(mpl, /#E64B35/);

  const gg = generateGgplotTheme(nature!);
  assert.match(gg, /scale_colour_nature/);
  assert.match(gg, /scale_fill_nature/);
});
