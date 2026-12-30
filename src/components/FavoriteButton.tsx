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
        className={`sp-button-secondary px-4 py-2 text-sm ${active ? "border-amber-300 bg-amber-50 text-gold" : ""} ${className ?? ""}`}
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
      className={`inline-flex h-8 w-8 items-center justify-center rounded-md border shadow-sm transition-colors hover:bg-amber-50 ${active ? "border-amber-300 bg-amber-50 text-gold" : "border-line bg-white text-secondary"} ${className ?? ""}`}
    >
      <Star className="h-4 w-4" fill={active ? "currentColor" : "none"} aria-hidden="true" />
    </button>
  );
}
