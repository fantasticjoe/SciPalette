import test from "node:test";
import assert from "node:assert/strict";
import { analyzePreferences } from "../src/lib/preference-study";
import { fitClusters, paletteFeatures } from "../src/lib/palette-clusters";
import study from "../src/data/preference-study.json";
import { assignCluster, featureKeys } from "../src/lib/palette-clusters";

const dark = "010101,020202,030303,040404,050505,060606";
const light = "EEEEEE,F0F0F0,F2F2F2,F4F4F4,F6F6F6,F8F8F8";
const near = "010101,030303,040404,050505,060606,070707";
const model = fitClusters([dark, light, near].map(str => paletteFeatures(str.split(","))), 2);
const vote = { id: "session-A", c1: dark, c2: light, sp: 2 };

test("the set choice uses sp, corrects for presentation side and weights each session once", () => {
  const result = analyzePreferences([
    vote, { ...vote, c1: light, c2: dark, sp: 1 }, { ...vote, id: "session-B", sp: 1 },
    { ...vote, c2: dark }, { ...vote, c2: dark.split(",").reverse().join(",") },
  ], model);
  const { all, sizes } = result;
  assert.equal(result.excluded, 2);
  assert.equal(all.choices, 3);
  assert.equal(all.sessions, 2);
  assert.equal(all.features.lightness.wins, 2);
  assert.equal(all.features.lightness.choices, 3);
  assert.equal(all.features.lightness.sessionRate, 0.5);
  assert.equal(all.features.chroma.choices, 0);
  assert.equal(all.features.chroma.sessionRate, null);
  assert.equal(all.clusters[1].wins, 2);
  assert.equal(all.clusters[0].wins, 1);
  assert.equal(all.clusters[0].choices, all.clusters[1].choices);
  assert.deepEqual(sizes[6], all);
  assert.ok(!JSON.stringify(result).includes("session-A"));
});

test("same cluster choices still count for feature analysis, and malformed votes fail explicitly", () => {
  const { all } = analyzePreferences([{ ...vote, c2: near }], model);
  assert.equal(all.within, 1);
  assert.equal(all.clusters[0].choices, 0);
  assert.equal(all.features.lightness.wins, 1);
  for (const bad of [{...vote, c1:"ff0000"}, {...vote, sp:0}, {...vote, c2:light + ",aaaaaa,dddddd"}, {...vote,id:""}]) {
    assert.throws(() => analyzePreferences([bad], model));
  }
});

test("lower chroma dispersion wins are counted in the intended direction", () => {
  const vivid = "E03075,217ACF,A47744,DDDDEE,14DD22,AA7700";
  const { all } = analyzePreferences([{ ...vote, c1: vivid }], model);
  assert.equal(all.features.chromaSD.wins, 1);
  assert.equal(all.features.chroma.wins, 0);
});

test("published survey totals reconcile across set sizes and count only cross-group exposures", () => {
  const { all, sizes, surveyFit } = study;
  assert.equal(all.choices, 22415);
  assert.equal(all.sessions, 2209);
  assert.equal(study.excluded, 8);
  assert.equal(all.features.chromaSD.wins, 12142);
  assert.equal(all.features.chromaSD.sessionRate.toFixed(4), "0.5379");
  assert.equal(surveyFit.catalogCrossChoices, 11);
  assert.equal(surveyFit.uniqueSets, 20397);
  assert.equal(surveyFit.model.centers.length, 2);
  assert.ok(surveyFit.model.centers[1].chromaSD < surveyFit.model.centers[0].chromaSD);
  assert.ok(surveyFit.model.centers[1].hueSpread > surveyFit.model.centers[0].hueSpread);
  for (const group of [all, ...Object.values(sizes)]) {
    assert.equal(group.clusters.reduce((n, c) => n + c.wins, 0), group.choices - group.within);
    assert.ok(group.clusters.every(c => c.choices + group.within === group.choices));
    for (const key of featureKeys) {
      const tally = group.features[key];
      assert.ok(tally.wins <= tally.choices && tally.choices <= group.choices);
      assert.ok(tally.sessionRate - tally.sessionHalfWidth >= 0.4 && tally.sessionRate + tally.sessionHalfWidth <= 0.6);
    }
  }
  for (const key of featureKeys) {
    for (const metric of ["wins", "choices"] as const) {
      assert.equal(Object.values(sizes).reduce((n, g) => n + g.features[key][metric], 0), all.features[key][metric]);
    }
  }
  for (const [size, example] of Object.entries(surveyFit.examples)) {
    assert.ok(example.sets.every(set => set.length === Number(size)));
    assert.deepEqual(example.sets.map(set => assignCluster(paletteFeatures(set), surveyFit.model).index), [0, 1]);
  }
});
