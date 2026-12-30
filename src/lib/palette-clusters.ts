import { hexToRgb, rgbToOklab } from "./art2pal/color";

export const featureKeys = ["lightness", "chroma", "span", "chromaSD", "hueSpread"] as const;
export type Feature = typeof featureKeys[number];
export type Features = Record<Feature, number>;
export type ClusterModel = { mean: Features; scale: Features; centers: Features[] };

const mean = (values: number[]) => values.reduce((sum, v) => sum + v, 0) / values.length;
const sd = (values: number[], center: number) => Math.sqrt(mean(values.map(v => (v - center) ** 2)));
const build = (value: (key: Feature, index: number) => number): Features =>
  Object.fromEntries(featureKeys.map((k, i) => [k, value(k, i)])) as Features;

/** One point per set. Retain repeated stops but ignore the order of presentation. */
export function paletteFeatures(colors: readonly string[]): Features {
  if (!colors.length) throw new RangeError("A color set cannot be empty.");
  const labs = [...colors].sort().map(c => rgbToOklab(hexToRgb(c)));
  const levels = labs.map(l => l.L);
  // The sRGB→OKLab transform leaves a tiny residual on neutral grays.
  const chromas = labs.map(l => Math.hypot(l.a, l.b)).map(c => c < 1e-6 ? 0 : c);
  const chroma = mean(chromas);
  const a = mean(labs.map((l, i) => chromas[i] ? l.a : 0));
  const b = mean(labs.map((l, i) => chromas[i] ? l.b : 0));
  return {
    lightness: mean(levels),
    chroma,
    span: Math.max(...levels) - Math.min(...levels),
    chromaSD: sd(chromas, chroma),
    // Chroma-weighted circular variance. Opposite hues cancel, grays carry no hue.
    hueSpread: chroma ? Math.max(0, 1 - Math.hypot(a, b) / chroma) : 0,
  };
}

function standardize(row: Features, model: Pick<ClusterModel, "mean" | "scale">) {
  return featureKeys.map(k => (row[k] - model.mean[k]) / model.scale[k]);
}

function squaredDistance(a: number[], b: number[]) {
  let sum = 0;
  for (let i = 0; i < a.length; i++) sum += (a[i] - b[i]) ** 2;
  return sum;
}

function closest(point: number[], centers: number[][]) {
  let distance = Infinity;
  let index = -1;
  for (let i = 0; i < centers.length; i++) {
    const d = squaredDistance(point, centers[i]);
    if (d < distance) { distance = d; index = i; }
  }
  return { index, distance };
}

export function assignCluster(row: Features, model: ClusterModel) {
  const match = closest(standardize(row, model), model.centers.map(c => standardize(c, model)));
  return { index: match.index, distance: Math.sqrt(match.distance) };
}

function compareRows(a: Features, b: Features) {
  for (const key of featureKeys) {
    if (a[key] !== b[key]) return a[key] - b[key];
  }
  return 0;
}

function initialize(points: number[][], k: number, random: () => number) {
  // k-means++ chooses each subsequent point with probability proportional to squared distance.
  const centers = [points[Math.floor(random() * points.length)]];
  while (centers.length < k) {
    const weights = points.map(p => closest(p, centers).distance);
    const total = weights.reduce((s, w) => s + w, 0);
    if (!(total > 0)) throw new RangeError("Need k distinct points.");
    let target = random() * total;
    const next = weights.findIndex(weight => (target -= weight) < 0);
    centers.push(points[next]);
  }
  return centers;
}

/** Seeded restarts with fixed input order. Stored centers are in the original units. */
export function fitClusters(input: Features[], k: number): ClusterModel {
  if (!Number.isInteger(k) || k < 2 || input.length < k || input.some(r => featureKeys.some(key => !Number.isFinite(r[key])))) {
    throw new RangeError("Clustering needs at least k finite rows and k ≥ 2.");
  }
  const rows = [...input].sort(compareRows);
  const average = build(key => mean(rows.map(row => row[key])));
  const scale = build(key => sd(rows.map(row => row[key]), average[key]) || 1);
  const points = rows.map(row => standardize(row, { mean: average, scale }));
  let seed = 1987;
  const random = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
  let best: number[][] | undefined;
  let loss = Infinity;
  for (let run = 0; run < 12; run++) {
    let centers = initialize(points, k, random);
    const labels = points.map(() => -1);
    for (let step = 0; step < 100; step++) {
      const sums = centers.map(c => c.map(() => 0));
      const counts = centers.map(() => 0);
      let changed = false;
      let total = 0;
      points.forEach((point, i) => {
        const { index, distance } = closest(point, centers);
        if (index !== labels[i]) changed = true;
        labels[i] = index;
        total += distance;
        counts[index]++;
        for (let j = 0; j < point.length; j++) sums[index][j] += point[j];
      });
      if (counts.includes(0)) break; // Discard a degenerate restart.
      if (!changed) {
        if (total < loss) { best = centers; loss = total; }
        break;
      }
      centers = sums.map((sum, i) => sum.map(value => value / counts[i]));
    }
  }
  if (!best) throw new RangeError("No converged clustering with k populated groups.");
  const centers = best.map(point => build((key, i) => point[i] * scale[key] + average[key])).sort(compareRows);
  return { mean: average, scale, centers };
}

/** Mean silhouette in the full standardized space. Singletons contribute zero. */
export function silhouette(rows: Features[], model: ClusterModel) {
  const points = rows.map(row => standardize(row, model));
  const groups = model.centers.map(() => [] as number[]);
  const labels = rows.map(row => assignCluster(row, model).index);
  labels.forEach((index, i) => groups[index].push(i));
  return mean(points.map((point, i) => {
    const own = labels[i];
    if (groups[own].length === 1) return 0;
    const distances = groups.map((members, g) =>
      members.reduce((sum, j) => sum + Math.sqrt(squaredDistance(point, points[j])), 0) /
        (members.length - (g === own ? 1 : 0)));
    const a = distances[own];
    const b = Math.min(...distances.filter((_, g) => g !== own && groups[g].length));
    return (b - a) / (Math.max(a, b) || 1);
  }));
}
