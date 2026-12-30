import type { Palette } from "./types";

export const scenarioOptions = [
  { value: "all", label: "All research uses" },
  { value: "clinical", label: "Clinical groups" },
  { value: "survival", label: "Survival curves" },
  { value: "single-cell", label: "Single-cell analysis" },
  { value: "spatial", label: "Spatial data" },
  { value: "differential", label: "Differential analysis" },
  { value: "expression", label: "Expression & abundance" },
  { value: "association", label: "Correlation & association" },
  { value: "imaging", label: "Imaging & microscopy" },
  { value: "time-series", label: "Time series" },
  { value: "environment", label: "Climate & ecology" },
] as const;

export type Scenario = (typeof scenarioOptions)[number]["value"];

const uses = scenarioOptions.filter(option => option.value !== "all");
const scenarios = new Set<string>(uses.map(item => item.value));

/** Source tags list the primary use first. Keep survival panels together across specialties. */
export function primaryResearchUse({ tags }: Pick<Palette, "tags">) {
  if (tags.includes("survival")) return "survival";
  return tags.find((tag): tag is Exclude<Scenario, "all"> => scenarios.has(tag));
}

export function groupByResearchUse(palettes: Palette[]) {
  return uses.map(use => ({
    ...use,
    items: palettes.filter(palette => primaryResearchUse(palette) === use.value),
  }));
}

export interface ResearchFilters {
  scenario?: Scenario;
  journalOnly?: boolean;
}

export function matchesResearchFilters(palette: Palette, filters: ResearchFilters): boolean {
  return (!filters.journalOnly || isJournalPalette(palette)) && matchesScenario(palette, filters.scenario ?? "all");
}

export function matchesScenario(palette: Palette, scenario: Scenario): boolean {
  if (scenario === "all" || palette.tags.includes(scenario)) return true;
  switch (scenario) {
    case "single-cell":
      return palette.tags.includes("scRNA-seq") ||
        (palette.recommendedFor.includes("umap") && palette.tags.includes("clusters"));
    case "differential":
      return palette.recommendedFor.includes("volcano") || palette.tags.includes("logFC");
    case "association":
      return palette.tags.includes("correlation");
    case "imaging":
      return palette.tags.includes("microscopy");
    case "time-series":
      return palette.tags.includes("longitudinal");
    default:
      return false;
  }
}

export function isJournalPalette(palette: Palette): boolean {
  return palette.tags.includes("journal-inspired") || palette.tags.includes("journal");
}
