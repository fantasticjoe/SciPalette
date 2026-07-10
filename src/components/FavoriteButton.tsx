import { useEffect, useState } from "react";
import { Star } from "lucide-react";
import { isFavorite, toggleFavorite, subscribeFavorites } from "../lib/favorites";

interface FavoriteButtonProps {
  paletteId: string;
  /** "icon" for a compact star (cards), "full" for a labeled button (detail page). */
  variant?: "icon" | "full";
  className?: string;
}

export function FavoriteButton({ paletteId, variant = "icon", className }: FavoriteButtonProps) {
  // Start false so server and first client render agree; sync after mount.
  const [active, setActive] = useState(false);

  useEffect(() => {
    setActive(isFavorite(paletteId));
    return subscribeFavorites(() => setActive(isFavorite(paletteId)));
  }, [paletteId]);

  const handleClick = (event: React.MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();
    setActive(toggleFavorite(paletteId));
  };

  const label = active ? "Remove from favorites" : "Add to favorites";

  if (variant === "full") {
    return (
      <button
        type="button"
        onClick={handleClick}
        aria-pressed={active}
        className={`sp-button-secondary px-4 py-2 text-sm ${active ? "border-[rgb(191_160_90_/_0.5)] bg-[rgb(191_160_90_/_0.16)] text-[#6f6246]" : ""} ${className ?? ""}`}
      >
        <Star className="h-4 w-4" fill={active ? "currentColor" : "none"} aria-hidden="true" />
        {active ? "Saved" : "Save"}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={active}
      aria-label={label}
      title={label}
      className={`inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#dadcd6] bg-[rgb(248_245_236_/_0.92)] text-[#4f6d5f] shadow-sm transition-colors hover:bg-[rgb(191_160_90_/_0.16)] ${active ? "border-[rgb(191_160_90_/_0.5)] bg-[rgb(191_160_90_/_0.16)] text-[#6f6246]" : ""} ${className ?? ""}`}
    >
      <Star className="h-4 w-4" fill={active ? "currentColor" : "none"} aria-hidden="true" />
    </button>
  );
}
