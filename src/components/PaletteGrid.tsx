import { useEffect, useState } from "react";
import type { PaletteCardData } from "../lib/types";
import PaletteCard from "./PaletteCard";

interface PaletteGridProps {
  palettes: PaletteCardData[];
  /** How many cards to render before a "show more" control appears. */
  pageSize?: number;
}

const DEFAULT_PAGE_SIZE = 18;

export default function PaletteGrid({ palettes, pageSize = DEFAULT_PAGE_SIZE }: PaletteGridProps) {
  const [visibleCount, setVisibleCount] = useState(pageSize);

  // Reset paging whenever the (filtered) palette set changes.
  useEffect(() => {
    setVisibleCount(pageSize);
  }, [palettes, pageSize]);

  if (palettes.length === 0) {
    return (
      <div className="transition-colors border border-dashed border-edge bg-white py-16 text-center">
        <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-wash">
          <svg className="h-8 w-8 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
          </svg>
        </div>
        <h3 className="mb-2 text-xl font-semibold text-ink">No matching palettes</h3>
        <p className="mx-auto max-w-md text-secondary">
          Relax one filter or search for a plot type such as UMAP, heatmap, or clinical.
        </p>
      </div>
    );
  }

  const visiblePalettes = palettes.slice(0, visibleCount);
  const remaining = palettes.length - visiblePalettes.length;

  return (
    <div>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {visiblePalettes.map((palette) => (
          <PaletteCard key={palette.id} palette={palette} />
        ))}
      </div>

      {remaining > 0 && (
        <div className="mt-10 flex flex-col items-center gap-3">
          <button
            type="button"
            onClick={() => setVisibleCount((count) => count + pageSize)}
            className="sp-button-secondary px-6 py-3 text-sm shadow-sm"
          >
            Show more palettes
          </button>
          <p className="text-sm font-medium text-muted">
            Showing <span className="font-bold text-ink">{visiblePalettes.length}</span> of {palettes.length}
          </p>
        </div>
      )}
    </div>
  );
}
