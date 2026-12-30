import { assignCluster, paletteFeatures, type ClusterModel } from "./palette-clusters";

// Ordered by increasing mean lightness in the frozen reference model.
export const profiles = [
  { value: "wide", label: "Wide tonal range", color: "#3066A0", description: "The widest range of lightness and more closely related hues." },
  { value: "vivid", label: "Vivid & varied", color: "#B34B20", description: "The strongest average chroma and the broadest mix of hues." },
  { value: "soft", label: "Light & soft", color: "#187764", description: "The lightest colors, with lower chroma and a narrower tonal range." },
] as const;

export type ProfileKey = typeof profiles[number]["value"];

export function getPaletteProfile(colors: string[], reference: ClusterModel) {
  const features = paletteFeatures(colors);
  const { index, distance } = assignCluster(features, reference);
  return { profile: profiles[index], features, distance };
}
