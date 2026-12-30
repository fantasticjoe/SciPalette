import test from "node:test";
import assert from "node:assert/strict";
import { assignCluster, fitClusters, paletteFeatures, featureKeys, silhouette } from "../src/lib/palette-clusters";
import { palettes } from "../src/lib/palettes";
import { profiles } from "../src/lib/palette-profiles";
import study from "../src/data/preference-study.json";
import { catalogProfiles } from "../src/lib/catalog-analysis";
import { createHash } from "node:crypto";

test("the color features are invariant to set order and achromatic sets have no hue spread", () => {
  const colors = ["#111111", "#C07020", "#124CFF", "#F0EECA"];
  assert.deepEqual(paletteFeatures(colors), paletteFeatures([...colors].reverse()));
  const grayscale = paletteFeatures(["#FFFFFF", "#000000"]);
  assert.ok(Math.abs(grayscale.lightness - 0.5) < 1e-5);
  assert.ok(Math.abs(grayscale.span - 1) < 1e-5);
  assert.equal(grayscale.hueSpread, 0);
  assert.equal(grayscale.chroma, 0);
  assert.throws(() => paletteFeatures([]), RangeError);
});

test("k-means handles constant columns, ignores input order and recovers two distinct groups", () => {
  const rows = [0, 0.01, 0.99, 1].map(lightness => ({ lightness, chroma: 0, span: 0, chromaSD: 0, hueSpread: 0 }));
  const model = fitClusters(rows, 2);
  assert.deepEqual(model, fitClusters([...rows].reverse(), 2));
  assert.deepEqual(rows.map(row => assignCluster(row, model).index), [0, 0, 1, 1]);
  assert.ok(silhouette(rows, model) > 0.98);
  assert.throws(() => fitClusters(rows, 5), RangeError);
  assert.throws(() => fitClusters([rows[0], rows[0]], 2), RangeError);
  assert.throws(() => fitClusters([{...rows[0], span: NaN}, rows[1]], 2), RangeError);
});

test("each catalog palette is assigned once and each centroid is the mean of its members", () => {
  const rows = palettes.map(p => paletteFeatures(p.colors));
  const model = fitClusters(rows, 4);
  const assignments = rows.map(row => assignCluster(row, model));
  assert.ok(assignments.every(a => a.index >= 0 && a.index < 4 && Number.isFinite(a.distance)));
  model.centers.forEach((center, index) => {
    const members = rows.filter((_, i) => assignments[i].index === index);
    assert.ok(members.length > 0);
    for (const key of featureKeys) {
      const mean = members.reduce((total, row) => total + row[key], 0) / members.length;
      assert.ok(Math.abs(center[key] - mean) < 1e-9);
    }
  });
});

test("the frozen reference model and profile descriptions match a reproducible catalog fit", () => {
  const { reference } = study;
  assert.equal(reference.model.centers.length, profiles.length);
  const [wide, vivid, soft] = reference.model.centers;
  assert.ok(wide.span > vivid.span && wide.span > soft.span);
  assert.ok(vivid.chroma > wide.chroma && vivid.chroma > soft.chroma);
  assert.ok(soft.lightness > wide.lightness && soft.lightness > vivid.lightness);
  assert.ok(catalogProfiles.every(p => profiles.some(g => p.cluster === g.value)));
  // New collections append to the catalog. Validate the original training set before refitting.
  const baseline = palettes.slice(0, reference.paletteCount);
  const hash = createHash("sha256").update(JSON.stringify(baseline.map(({ id, colors }) => [id, colors]).sort())).digest("hex");
  assert.equal(hash, reference.colorsSha256, "the reference catalog changed");
  const rows = baseline.map(p => paletteFeatures(p.colors));
  const refit = fitClusters(rows, profiles.length);
  refit.centers.forEach((center, i) => {
    for (const key of featureKeys) assert.ok(Math.abs(center[key] - reference.model.centers[i][key]) < 1e-9);
  });
  assert.ok(Math.abs(silhouette(rows, refit) - reference.silhouettes[3]) < 1e-8);
});
