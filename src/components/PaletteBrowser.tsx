import { useEffect, useMemo, useState } from "react";
import { palettes } from "../lib/palettes";
import { filterPalettes, getRandomPalette, getSimilarityRepresentativeIds } from "../lib/palette-utils";
import type { PaletteCategory, PlotType } from "../lib/types";
import { PaletteLibrarySection } from "./PaletteLibrarySection";

export default function PaletteBrowser() {
  const [searchQuery, setSearchQuery] = useState("");
  const [category, setCategory] = useState<PaletteCategory | "all">("all");
  const [plotType, setPlotType] = useState<PlotType | "all">("all");
  const [colorblindOnly, setColorblindOnly] = useState(false);
  const [colorCount, setColorCount] = useState("all");
  const [source, setSource] = useState("all");
  const [hideSimilar, setHideSimilar] = useState(false);
  const [copiedPaletteName, setCopiedPaletteName] = useState<string | null>(null);

  useEffect(() => {
    setColorblindOnly(new URLSearchParams(window.location.search).get("accessibility") === "colorblind-safe");
  }, []);

  const filteredPalettes = useMemo(() => {
    const base = filterPalettes(searchQuery, category, plotType, colorblindOnly, colorCount, source);
    if (!hideSimilar) return base;
    const representatives = getSimilarityRepresentativeIds();
    return base.filter((palette) => representatives.has(palette.id));
  }, [searchQuery, category, plotType, colorblindOnly, colorCount, source, hideSimilar]);

  const hasActiveFilters =
    Boolean(searchQuery) ||
    category !== "all" ||
    plotType !== "all" ||
    colorblindOnly ||
    colorCount !== "all" ||
    source !== "all" ||
    hideSimilar;

  const resetFilters = () => {
    setSearchQuery("");
    setCategory("all");
    setPlotType("all");
    setColorblindOnly(false);
    setColorCount("all");
    setSource("all");
    setHideSimilar(false);
  };

  const handleRandomPalette = () => {
    const random = getRandomPalette();
    navigator.clipboard.writeText(random.colors.join(", "));
    setCopiedPaletteName(random.name);
    window.setTimeout(() => setCopiedPaletteName(null), 2200);
  };

  return (
    <>
      <PaletteLibrarySection
        className="sp-reveal"
        filteredPalettes={filteredPalettes}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        category={category}
        onCategoryChange={setCategory}
        plotType={plotType}
        onPlotTypeChange={setPlotType}
        colorblindOnly={colorblindOnly}
        onColorblindOnlyChange={setColorblindOnly}
        colorCount={colorCount}
        onColorCountChange={setColorCount}
        source={source}
        onSourceChange={setSource}
        hideSimilar={hideSimilar}
        onHideSimilarChange={setHideSimilar}
        hasActiveFilters={hasActiveFilters}
        onResetFilters={resetFilters}
        copiedPaletteName={copiedPaletteName}
        onCopyRandomPalette={handleRandomPalette}
      />
    </>
  );
}
