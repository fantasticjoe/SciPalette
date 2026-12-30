import { useEffect, useMemo, useState } from "react";
import { filterPalettes, searchPalettesByColor } from "../lib/palette-utils";
import { scenarioOptions } from "../lib/research";
import { sourceOptions } from "../lib/filter-options";
import { profiles } from "../lib/palette-profiles";
import { PaletteFilters, defaultFilters } from "./PaletteFilters";
import { PaletteLibrarySection } from "./PaletteLibrarySection";

interface LibraryIndex {
  hiddenIds: string[];
  clearIds: string[];
  profileIds: Record<string, string[]>;
}

export default function PaletteBrowser({ hiddenIds, clearIds, profileIds }: LibraryIndex) {
  const [filters, setFilters] = useState(defaultFilters);
  const hidden = useMemo(() => new Set(hiddenIds), [hiddenIds]);
  const clear = useMemo(() => new Set(clearIds), [clearIds]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (!["scenario", "accessibility", "journal", "qc", "profile", "source"].some(key => params.has(key))) return;
    const scenario = scenarioOptions.find(option => option.value === params.get("scenario"));
    setFilters({
      ...defaultFilters,
      colorblindOnly: params.get("accessibility") === "colorblind-safe",
      journalOnly: params.get("journal") === "1",
      checksOnly: params.get("qc") === "clear",
      source: sourceOptions.find(option => option.value === params.get("source"))?.value ?? "all",
      profile: profiles.find(item => item.value === params.get("profile"))?.value ?? "all",
      scenario: scenario?.value ?? "all",
    });
  }, []);

  function changeFilters(next: typeof filters) {
    setFilters(next);
    // Keep linked facets stable on refresh without putting free-text queries in the URL.
    const url = new URL(window.location.href);
    const facets = {
      source: next.source !== "all" ? next.source : "",
      scenario: next.scenario !== "all" ? next.scenario : "",
      journal: next.journalOnly ? "1" : "",
      qc: next.checksOnly ? "clear" : "",
      profile: next.profile !== "all" ? next.profile : "",
      accessibility: next.colorblindOnly ? "colorblind-safe" : "",
    };
    for (const [key, value] of Object.entries(facets)) {
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    }
    if (url.href !== window.location.href) window.history.replaceState(window.history.state, "", url);
  }

  const filteredPalettes = useMemo(() => {
    const { searchQuery, category, plotType, colorblindOnly, colorCount, source, hideSimilar, colorQuery } = filters;
    let matches = filterPalettes(searchQuery, category, plotType, colorblindOnly, colorCount, source, filters);
    if (hideSimilar) matches = matches.filter(p => !hidden.has(p.id));
    if (filters.checksOnly) matches = matches.filter(p => clear.has(p.id));
    if (filters.profile !== "all") {
      const selected = new Set(profileIds[filters.profile]);
      matches = matches.filter(p => selected.has(p.id));
    }
    return colorQuery.trim() ? searchPalettesByColor(matches, colorQuery.trim()) : matches;
  }, [filters, hidden, clear, profileIds]);

  return (
    <PaletteLibrarySection filteredPalettes={filteredPalettes}>
      <PaletteFilters filters={filters} onChange={changeFilters} />
    </PaletteLibrarySection>
  );
}
