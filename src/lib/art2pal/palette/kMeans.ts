import { oklabToRgb, rgbToHex, rgbToOklab, rgbToOklch, type RgbColor } from "../color";
import type { KMeansCluster } from "./types";

type KMeansOptions = {
  k?: number;
  maxIterations?: number;
  seed?: number;
};

function seededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 0x100000000;
  };
}

/**
 * k-means++ seeding over flat OKLab coordinates. Keeps a running minimum
 * squared distance per point so seeding costs O(k*n) instead of O(k^2*n).
 */
function initializeCenters(points: Float64Array, pointCount: number, k: number, seed: number, centers: Float64Array): void {
  const random = seededRandom(seed);
  const first = Math.floor(random() * pointCount) * 3;
  centers[0] = points[first];
  centers[1] = points[first + 1];
  centers[2] = points[first + 2];

  const minSquared = new Float64Array(pointCount).fill(Number.POSITIVE_INFINITY);

  for (let added = 1; added < k; added += 1) {
    const lastL = centers[(added - 1) * 3];
    const lastA = centers[(added - 1) * 3 + 1];
    const lastB = centers[(added - 1) * 3 + 2];

    let total = 0;
    for (let i = 0; i < pointCount; i += 1) {
      const dL = points[i * 3] - lastL;
      const da = points[i * 3 + 1] - lastA;
      const db = points[i * 3 + 2] - lastB;
      const squared = dL * dL + da * da + db * db;
      if (squared < minSquared[i]) {
        minSquared[i] = squared;
      }
      total += minSquared[i];
    }

    let threshold = random() * total;
    let selected = pointCount - 1;
    for (let i = 0; i < pointCount; i += 1) {
      threshold -= minSquared[i];
      if (threshold <= 0) {
        selected = i;
        break;
      }
    }

    centers[added * 3] = points[selected * 3];
    centers[added * 3 + 1] = points[selected * 3 + 1];
    centers[added * 3 + 2] = points[selected * 3 + 2];
  }
}

export function kMeansOklab(pixels: RgbColor[], options: KMeansOptions = {}): KMeansCluster[] {
  const k = Math.max(1, Math.min(options.k ?? 32, pixels.length));
  const maxIterations = options.maxIterations ?? 40;
  const seed = options.seed ?? 42;
  const pointCount = pixels.length;

  if (pointCount === 0) {
    return [];
  }

  // Flat coordinate arrays keep the hot distance loops allocation-free.
  const points = new Float64Array(pointCount * 3);
  for (let i = 0; i < pointCount; i += 1) {
    const lab = rgbToOklab(pixels[i]);
    points[i * 3] = lab.L;
    points[i * 3 + 1] = lab.a;
    points[i * 3 + 2] = lab.b;
  }

  const centers = new Float64Array(k * 3);
  initializeCenters(points, pointCount, k, seed, centers);

  const assignments = new Int32Array(pointCount).fill(-1);
  const sums = new Float64Array(k * 3);
  const counts = new Int32Array(k);

  for (let iteration = 0; iteration < maxIterations; iteration += 1) {
    let changed = false;
    sums.fill(0);
    counts.fill(0);

    for (let i = 0; i < pointCount; i += 1) {
      const L = points[i * 3];
      const a = points[i * 3 + 1];
      const b = points[i * 3 + 2];
      let nearestIndex = 0;
      let nearestDistance = Number.POSITIVE_INFINITY;

      for (let centerIndex = 0; centerIndex < k; centerIndex += 1) {
        const dL = L - centers[centerIndex * 3];
        const da = a - centers[centerIndex * 3 + 1];
        const db = b - centers[centerIndex * 3 + 2];
        const squared = dL * dL + da * da + db * db;
        if (squared < nearestDistance) {
          nearestDistance = squared;
          nearestIndex = centerIndex;
        }
      }

      if (assignments[i] !== nearestIndex) {
        changed = true;
        assignments[i] = nearestIndex;
      }
      sums[nearestIndex * 3] += L;
      sums[nearestIndex * 3 + 1] += a;
      sums[nearestIndex * 3 + 2] += b;
      counts[nearestIndex] += 1;
    }

    for (let centerIndex = 0; centerIndex < k; centerIndex += 1) {
      if (counts[centerIndex] > 0) {
        centers[centerIndex * 3] = sums[centerIndex * 3] / counts[centerIndex];
        centers[centerIndex * 3 + 1] = sums[centerIndex * 3 + 1] / counts[centerIndex];
        centers[centerIndex * 3 + 2] = sums[centerIndex * 3 + 2] / counts[centerIndex];
      }
    }

    if (!changed) {
      break;
    }
  }

  const finalCounts = new Int32Array(k);
  for (let i = 0; i < pointCount; i += 1) {
    finalCounts[assignments[i]] += 1;
  }

  const clusters: KMeansCluster[] = [];
  for (let centerIndex = 0; centerIndex < k; centerIndex += 1) {
    const count = finalCounts[centerIndex];
    if (count === 0) {
      continue;
    }
    const center = {
      L: centers[centerIndex * 3],
      a: centers[centerIndex * 3 + 1],
      b: centers[centerIndex * 3 + 2],
    };
    const rgb = oklabToRgb(center);
    const lch = rgbToOklch(rgb);
    clusters.push({
      center,
      lch,
      rgb,
      hex: rgbToHex(rgb),
      count,
      weight: count / pixels.length,
      lightness: lch.L,
      chroma: lch.C,
      hue: lch.h,
    });
  }

  return clusters.sort((a, b) => b.weight - a.weight);
}
