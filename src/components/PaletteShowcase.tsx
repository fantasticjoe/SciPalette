import { palettes } from "../lib/palettes";
import { getFeaturedPaletteGroups } from "../lib/homepage";
import { FeaturedPaletteSections } from "./FeaturedPaletteSections";

export default function PaletteShowcase() {
  return (
    <>
      <FeaturedPaletteSections groups={getFeaturedPaletteGroups(palettes)} />
      <div className="text-center">
        <a href="/palettes/" className="sp-button-secondary px-5 py-3 text-sm">
          Browse all {palettes.length} palettes
        </a>
      </div>
    </>
  );
}
