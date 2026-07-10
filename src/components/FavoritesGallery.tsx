import { useEffect, useMemo, useState } from "react";
import { Check, Link2, Star, Trash2 } from "lucide-react";
import { palettes } from "../lib/palettes";
import { toPaletteCardData } from "../lib/palette-format";
import type { PaletteCardData } from "../lib/types";
import PaletteCard from "./PaletteCard";
import {
  getFavoriteIds,
  toggleFavorite,
  addFavorites,
  subscribeFavorites,
  encodeShareIds,
  decodeShareIds,
} from "../lib/favorites";

const cardById = new Map<string, PaletteCardData>(palettes.map((palette) => [palette.id, toPaletteCardData(palette)]));

export default function FavoritesGallery() {
  const [ids, setIds] = useState<string[]>([]);
  const [sharedIds, setSharedIds] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const shared = decodeShareIds(new URLSearchParams(window.location.search).get("ids")).filter((id) => cardById.has(id));
    setSharedIds(shared);
    setIds(getFavoriteIds());
    return subscribeFavorites(() => setIds(getFavoriteIds()));
  }, []);

  const viewingShared = sharedIds.length > 0;
  const shownIds = viewingShared ? sharedIds : ids;
  const cards = useMemo(() => shownIds.map((id) => cardById.get(id)).filter((card): card is PaletteCardData => Boolean(card)), [shownIds]);

  const handleShare = async () => {
    const url = `${window.location.origin}${window.location.pathname}?ids=${encodeShareIds(ids)}`;
    await navigator.clipboard.writeText(url);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const handleClear = () => {
    getFavoriteIds().forEach((id) => toggleFavorite(id));
  };

  return (
    <div className="space-y-8">
      <section className="sp-reveal">
        <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#4f6d5f]">
          <Star className="h-4 w-4" aria-hidden="true" />
          Favorites
        </p>
        <h1 className="font-display mt-3 text-5xl font-bold leading-none tracking-[-0.02em] text-[#212c33] sm:text-6xl">
          {viewingShared ? "A shared palette collection." : "Your saved palettes."}
        </h1>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-[rgb(33_44_51_/_0.72)]">
          {viewingShared
            ? "Someone shared this collection with you. Add any of them to your own favorites, saved locally in this browser."
            : "Star palettes anywhere on the site and they collect here — stored locally in this browser, no account needed. Share the set with a link."}
        </p>
      </section>

      {viewingShared && (
        <div className="sp-panel flex flex-col gap-3 rounded-lg p-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm font-semibold text-[rgb(33_44_51_/_0.72)]">{cards.length} shared palette(s).</p>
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
          <button type="button" onClick={handleShare} className="sp-button-secondary px-4 py-2 text-sm">
            {copied ? <Check className="h-4 w-4" /> : <Link2 className="h-4 w-4" />}
            {copied ? "Link copied" : "Copy share link"}
          </button>
          <button type="button" onClick={handleClear} className="sp-button-subtle border-transparent bg-[rgb(176_91_71_/_0.1)] px-4 py-2 text-sm text-[#7a3d2e] hover:bg-[rgb(176_91_71_/_0.16)]">
            <Trash2 className="h-4 w-4" />
            Clear all
          </button>
        </div>
      )}

      {cards.length === 0 ? (
        <div className="sp-fade-border border border-dashed border-[rgb(79_109_95_/_0.3)] bg-[rgb(251_249_242_/_0.72)] py-16 text-center">
          <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-[rgb(191_160_90_/_0.16)]">
            <Star className="h-8 w-8 text-[#6f6246]" aria-hidden="true" />
          </div>
          <h2 className="font-display mb-2 text-2xl font-bold text-[#212c33]">No favorites yet</h2>
          <p className="mx-auto max-w-md text-[rgb(33_44_51_/_0.68)]">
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
