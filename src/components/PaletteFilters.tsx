import { Search, X } from "lucide-react";
import { categoryOptions, colorCountOptions, plotTypeOptions, sourceOptions, type ColorCountOption } from "../lib/filter-options";
import { scenarioOptions, type Scenario } from "../lib/research";
import { profiles, type ProfileKey } from "../lib/palette-profiles";
import type { PaletteCategory, PlotType } from "../lib/types";

interface Filters {
  searchQuery: string;
  category: PaletteCategory | "all";
  plotType: PlotType | "all";
  colorCount: ColorCountOption;
  source: string;
  profile: ProfileKey | "all";
  scenario: Scenario;
  colorblindOnly: boolean;
  journalOnly: boolean;
  checksOnly: boolean;
  hideSimilar: boolean;
  colorQuery: string;
}

export const defaultFilters: Filters = {
  searchQuery: "", colorQuery: "", category: "all", plotType: "all", source: "all", profile: "all",
  colorCount: "all", scenario: "all", journalOnly: false, checksOnly: false, colorblindOnly: false, hideSimilar: false,
};

const selects = [
  ["scenario", "Research use", scenarioOptions],
  ["plotType", "Plot type", plotTypeOptions],
  ["category", "Category", categoryOptions],
  ["profile", "Color profile", [{ value: "all", label: "All profiles" }, ...profiles]],
  ["colorCount", "Color count", colorCountOptions],
  ["source", "Source", sourceOptions],
] as const;

const toggles = [
  ["journalOnly", "Journal styles"],
  ["checksOnly", "All figure checks met"],
  ["colorblindOnly", "Colorblind-safe only"],
  ["hideSimilar", "Hide near-duplicates"],
] as const;

interface Props {
  filters: Filters;
  onChange: (filters: Filters) => void;
}

export function PaletteFilters({ filters, onChange }: Props) {
  const { colorQuery } = filters;
  const active = (Object.keys(defaultFilters) as (keyof Filters)[]).some(key => filters[key] !== defaultFilters[key]);
  const update = (changes: Partial<Filters>) => onChange({ ...filters, ...changes });

  return (
    <div className="sp-panel-muted p-4 sm:p-5">
      <div className="flex items-center gap-3">
        <div className="relative min-w-0 flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-accent" aria-hidden="true" />
          <input
            type="search"
            aria-label="Search palettes"
            placeholder="Search by name, journal or keyword"
            value={filters.searchQuery}
            onChange={e => update({ searchQuery: e.target.value })}
            className="sp-control py-2.5 pl-10 pr-3 text-base placeholder:text-muted"
          />
        </div>
        <button type="button" onClick={() => onChange(defaultFilters)} disabled={!active}
          className="sp-button-subtle px-3 py-2.5 text-sm disabled:opacity-50">
          <X className="h-4 w-4" aria-hidden="true" /> Clear
        </button>
      </div>
      <div className="my-4 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
        {selects.map(([key, label, options]) => (
          <label key={key} className="min-w-0 text-sm font-semibold">
            {label}
            <select className="sp-control mt-1.5 px-2 py-2.5 font-normal" value={filters[key]}
              onChange={e => update({ [key]: e.target.value })}>
              {options.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
            </select>
          </label>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-4">
        {toggles.map(([key, label]) => (
          <label key={key} className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium">
            <input type="checkbox" checked={filters[key]} onChange={e => update({ [key]: e.target.checked })}
              className="h-4 w-4 accent-accent" />
            {label}
          </label>
        ))}
        <a href="/analysis/#quality" className="text-sm font-semibold text-accent-strong hover:underline">Check criteria</a>
        <div className="flex flex-wrap items-center gap-2 lg:ml-auto">
          <label htmlFor="color-query" className="text-sm font-medium">Find by color</label>
          <input type="color" aria-label="Pick a color to search palettes"
            value={/^#[0-9a-f]{6}$/i.test(colorQuery) ? colorQuery : "#4E79A7"}
            onChange={e => update({ colorQuery: e.target.value.toUpperCase() })}
            className="h-9 w-10 cursor-pointer rounded border border-line bg-transparent p-0.5" />
          <input id="color-query" type="text" value={colorQuery} onChange={e => update({ colorQuery: e.target.value })}
            placeholder="#4E79A7" spellCheck={false} className="sp-control w-24 px-2 py-1.5 font-mono text-sm placeholder:text-muted" />
          {colorQuery && (
            <button type="button" onClick={() => update({ colorQuery: "" })}
              className="sp-button-subtle px-2 py-1.5" aria-label="Clear color search">
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
