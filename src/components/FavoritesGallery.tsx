import { CopyButton } from "./CopyButton";
import { useEffect, useMemo, useState } from "react";
import { Link2, Star, Trash2 } from "lucide-react";
import { palettes } from "../lib/palettes";
import { toPaletteCardData } from "../lib/palette-format";
import type { PaletteCardData } from "../lib/types";
import PaletteCard from "./PaletteCard";
import {
  getFavoriteIds,
  clearFavorites,
  addFavorites,
  subscribeFavorites,
  encodeShareIds,
  decodeShareIds,
} from "../lib/favorites";

const cardById = new Map<string, PaletteCardData>(palettes.map((palette) => [palette.id, toPaletteCardData(palette)]));

export default function FavoritesGallery() {
  const [ids, setIds] = useState<string[]>([]);
  const [sharedIds, setSharedIds] = useState<string[]>([]);

  useEffect(() => {
    const shared = decodeShareIds(new URLSearchParams(window.location.search).get("ids")).filter((id) => cardById.has(id));
    setSharedIds(shared);
    setIds(getFavoriteIds());
    return subscribeFavorites(() => setIds(getFavoriteIds()));
  }, []);

  const viewingShared = sharedIds.length > 0;
  const shownIds = viewingShared ? sharedIds : ids;
  const cards = useMemo(() => shownIds.map((id) => cardById.get(id)).filter((card): card is PaletteCardData => Boolean(card)), [shownIds]);

  return (
    <div className="space-y-8">
      <section>
        <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.08em] text-secondary">
          <Star className="h-4 w-4" aria-hidden="true" />
          Favorites
        </p>
        <h1 className="mt-3 text-4xl font-semibold leading-none tracking-[-0.02em] text-ink sm:text-5xl">
          {viewingShared ? "A shared palette collection." : "Your saved palettes."}
        </h1>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-secondary">
          {viewingShared
            ? "Someone shared this collection with you. Add any of them to your own favorites, saved locally in this browser."
            : "Star palettes anywhere on the site and they collect here — stored locally in this browser, no account needed. Share the set with a link."}
        </p>
      </section>

      {viewingShared && (
        <div className="sp-panel flex flex-col gap-3 rounded-lg p-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm font-semibold text-secondary">{cards.length} shared palette(s).</p>
          <div className="flex gap-2">
            <button type="button" onClick={() => addFavorites(sharedIds)} className="sp-button-primary px-4 py-2 text-sm">
              <Star className="h-4 w-4" />
              Add all to my favorites
            </button>
            <a href="/favorites/" className="sp-button-secondary px-4 py-2 text-sm">View my favorites</a>
          </div>
        </div>
      )}

      {!viewingShared && cards.length > 0 && (
        <div className="flex flex-wrap gap-2">
          <CopyButton text={() => ({ value: `${window.location.origin}${window.location.pathname}?ids=${encodeShareIds(ids)}`, success: "Link copied" })} label="Copy share link" icon={Link2} className="px-4 py-2 text-sm" />
          <button type="button" onClick={clearFavorites} className="sp-button-subtle border-transparent bg-[rgb(176_91_71_/_0.1)] px-4 py-2 text-sm text-danger hover:bg-[rgb(176_91_71_/_0.16)]">
            <Trash2 className="h-4 w-4" />
            Clear all
          </button>
        </div>
      )}

      {cards.length === 0 ? (
        <div className="transition-colors border border-dashed border-edge bg-white py-16 text-center">
          <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-amber-50">
            <Star className="h-8 w-8 text-gold" aria-hidden="true" />
          </div>
          <h2 className="mb-2 text-xl font-semibold text-ink">No favorites yet</h2>
          <p className="mx-auto max-w-md text-secondary">
            Browse the library and tap the star on any palette to collect it here.
          </p>
          <a href="/palettes/" className="sp-button-primary mt-6 inline-flex px-5 py-2.5 text-sm">Browse palettes</a>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {cards.map((palette) => (
            <PaletteCard key={palette.id} palette={palette} />
          ))}
        </div>
      )}
    </div>
  );
}
