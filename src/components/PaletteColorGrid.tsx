import { ColorSwatch } from "./ColorSwatch";

interface PaletteColorGridProps {
  colors: string[];
}

/**
 * Single hydration island wrapping every swatch on a palette detail page —
 * hydrating one grid is much cheaper than one island per color.
 */
export function PaletteColorGrid({ colors }: PaletteColorGridProps) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
      {colors.map((color, index) => (
        <ColorSwatch color={color} showDetails key={`${index}-${color}`} />
      ))}
    </div>
  );
}
