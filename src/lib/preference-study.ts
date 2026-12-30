import { assignCluster, featureKeys, paletteFeatures, type ClusterModel, type Feature, type Features } from "./palette-clusters";

interface Vote { id: string; c1: string; c2: string; sp: number }
interface Counts { choices: number; wins: number }
interface Counter extends Counts { bySession: Map<string, Counts> }
export interface ChoiceSummary extends Counts {
  sessions: number;
  sessionRate: number | null;
  sessionHalfWidth: number | null;
}

export const surveySizes = [6, 8, 10] as const;
type Size = typeof surveySizes[number];
const counter = (): Counter => ({ choices: 0, wins: 0, bySession: new Map() });

function record(tally: Counter, id: string, won: boolean) {
  const session = tally.bySession.get(id) ?? { choices: 0, wins: 0 };
  session.choices++;
  tally.choices++;
  if (won) { session.wins++; tally.wins++; }
  tally.bySession.set(id, session);
}

function summarize({ choices, wins, bySession }: Counter): ChoiceSummary {
  const rates = [...bySession.values()].map(s => s.wins / s.choices);
  const sessions = rates.length;
  const rate = rates.reduce((a, b) => a + b, 0) / (sessions || 1);
  const squared = rates.reduce((total, v) => total + (v - rate) ** 2, 0);
  return {
    choices, wins, sessions, sessionRate: sessions ? rate : null,
    // Normal approximation for the mean of session-level shares, not independent clicks.
    sessionHalfWidth: sessions > 1 ? 1.96 * Math.sqrt(squared / (sessions * (sessions - 1))) : null,
  };
}

function bucket(k: number) {
  return {
    position: counter(),
    features: Object.fromEntries(featureKeys.map(key => [key, counter()])) as Record<Feature, Counter>,
    similarMeanChroma: counter(),
    clusters: Array.from({ length: k }, counter),
    within: 0,
  };
}

function finish(tally: ReturnType<typeof bucket>) {
  return {
    choices: tally.position.choices,
    sessions: tally.position.bySession.size,
    firstSetWins: tally.position.wins,
    features: Object.fromEntries(featureKeys.map(key => [key, summarize(tally.features[key])])) as Record<Feature, ChoiceSummary>,
    similarMeanChroma: summarize(tally.similarMeanChroma),
    clusters: tally.clusters.map(summarize),
    within: tally.within,
  };
}

interface Entry { key: string; size: number; features: Features; group: number }

export function analyzePreferences(rows: Iterable<Vote>, model: ClusterModel) {
  const cache = new Map<string, Entry>();
  function entry(raw: string): Entry {
    const found = cache.get(raw);
    if (found) return found;
    const colors = raw.toUpperCase().split(",").sort();
    if (colors.some(c => !/^[A-F0-9]{6}$/.test(c))) throw new Error("Invalid survey color.");
    const features = paletteFeatures(colors);
    const result = { key: colors.join(","), size: colors.length, features, group: assignCluster(features, model).index };
    cache.set(raw, result);
    return result;
  }

  const all = bucket(model.centers.length);
  const bySize = new Map(surveySizes.map(size => [size, bucket(model.centers.length)]));
  let excluded = 0;
  for (const { id, c1, c2, sp } of rows) {
    const first = entry(c1);
    const second = entry(c2);
    const size = bySize.get(first.size as Size);
    if (!id || !size || first.size !== second.size || (sp !== 1 && sp !== 2)) {
      throw new Error("Invalid set choice. Check the survey version and schema.");
    }
    if (first.key === second.key) { excluded++; continue; }
    const [winner, other] = sp === 1 ? [first, second] : [second, first];
    for (const tally of [all, size]) {
      record(tally.position, id, sp === 1);
      for (const key of featureKeys) {
        const difference = winner.features[key] - other.features[key];
        if (Math.abs(difference) <= 1e-12) continue;
        const wins = key === "chromaSD" ? difference < 0 : difference > 0;
        record(tally.features[key], id, wins);
        if (key === "chromaSD" && Math.abs(winner.features.chroma - other.features.chroma) <= 0.01) {
          record(tally.similarMeanChroma, id, wins);
        }
      }
      if (winner.group === other.group) tally.within++;
      else {
        record(tally.clusters[winner.group], id, true);
        record(tally.clusters[other.group], id, false);
      }
    }
  }
  const sizes = Object.fromEntries(surveySizes.map(s => [s, finish(bySize.get(s)!)])) as Record<Size, ReturnType<typeof finish>>;
  return { excluded, all: finish(all), sizes };
}
