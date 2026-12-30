// Explicit offline regeneration only. Normal builds consume the public aggregate.
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import clusters from "../.tmp/tests/src/lib/palette-clusters.js";
import survey from "../.tmp/tests/src/lib/preference-study.js";
import catalog from "../.tmp/tests/src/lib/palettes/index.js";

const path = process.argv[2];
if (!path) throw new Error("Pass the path to Petroff's results.db. See docs/PALETTE_QUALITY.md.");
const source = {
  study: "Matthew A. Petroff, Accessible Color Sequences for Data Visualization",
  url: "https://github.com/mpetroff/accessible-color-cycles/blob/a7e0fcfed28f4ba6393a6e99bc7ab8694e5253fe/survey-results/results.db",
  license: "CC0-1.0",
  sha256: "4019a52889c7da3f3f8d895ae116de2dc68d023b460eece0f6fbb52f241230b6",
};
const digest = contents => createHash("sha256").update(contents).digest("hex");
if (digest(readFileSync(path)) !== source.sha256) throw new Error("Unexpected database. Check the source version.");

const { assignCluster, paletteFeatures, fitClusters, silhouette } = clusters;
function fit(rows, candidates) {
  const fits = candidates.map(k => {
    const model = fitClusters(rows, k);
    const score = silhouette(rows, model);
    console.log(`n=${rows.length}, k=${k}, silhouette=${score.toFixed(4)}`);
    return { k, model, score };
  });
  const selected = fits.reduce((best, fit) => fit.score > best.score ? fit : best);
  return { silhouettes: Object.fromEntries(fits.map(f => [f.k, f.score])), model: selected.model };
}

const rows = catalog.palettes.map(p => paletteFeatures(p.colors));
const reference = {
  paletteCount: rows.length,
  colorsSha256: digest(JSON.stringify(catalog.palettes.map(({ id, colors }) => [id, colors]).sort())),
  ...fit(rows, [2, 3, 4, 5, 6, 7]),
};

// Compare like with like. The survey only offered pre-screened categorical sets.
// Each distinct set gets one vote in the unsupervised fit, regardless of exposure.
function fitSurvey(votes) {
  const unique = new Map();
  const key = raw => raw.split(",").sort().join(",");
  const pairs = votes.map(v => [key(v.c1), key(v.c2)]).filter(([a, b]) => a !== b);
  for (const pair of pairs) {
    for (const id of pair) {
      if (!unique.has(id)) unique.set(id, paletteFeatures(id.split(",")));
    }
  }
  const fitResult = fit([...unique.values()], [2, 3, 4, 5]);
  const labels = new Map([...unique].map(([id, row]) => [id, {
    ...assignCluster(row, fitResult.model), catalog: assignCluster(row, reference.model).index,
  }]));
  // Illustrations are observed pairs nearest the two centroids. Never select by winner.
  const examples = {};
  let catalogCrossChoices = 0;
  for (const [a, b] of pairs) {
    const x = labels.get(a);
    const y = labels.get(b);
    if (x.catalog !== y.catalog) catalogCrossChoices++;
    if (x.index === y.index) continue;
    const size = a.split(",").length;
    const distance = x.distance + y.distance;
    if (!examples[size] || examples[size].distance > distance) {
      const sides = x.index < y.index ? [a, b] : [b, a];
      examples[size] = { distance, sets: sides.map(raw => raw.split(",").map(c => "#" + c.toUpperCase())) };
    }
  }
  return { uniqueSets: unique.size, catalogCrossChoices, ...fitResult, examples };
}

const db = new DatabaseSync(path, { readOnly: true });
try {
  const votes = db.prepare("SELECT id, c1, c2, sp FROM picks ORDER BY rowid").all();
  const surveyFit = fitSurvey(votes);
  const results = survey.analyzePreferences(votes, surveyFit.model);
  const aggregate = { source, reference, surveyFit, ...results };
  writeFileSync("src/data/preference-study.json", JSON.stringify(aggregate, null, 2) + "\n");
  console.log(`${results.all.choices} eligible choices in ${results.all.sessions} sessions. ${results.excluded} identical pairs excluded.`);
  console.log("Wrote src/data/preference-study.json");
} finally {
  db.close();
}
