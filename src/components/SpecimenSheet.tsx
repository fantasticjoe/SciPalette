import { useEffect, useState } from "react";
import { Shuffle } from "lucide-react";
import type { Palette } from "../lib/types";

interface SpecimenSheetProps {
  palettes: Palette[];
  paletteCount: number;
  categoryCount: number;
  accessibleCount: number;
}

export default function SpecimenSheet({
  palettes,
  paletteCount,
  categoryCount,
  accessibleCount,
}: SpecimenSheetProps) {
  // Start deterministic (matches SSR), then pick a random palette on mount so
  // every visit differs. The shuffle button re-rolls on demand.
  const [index, setIndex] = useState(0);

  const roll = () =>
    setIndex((current) => {
      if (palettes.length < 2) return current;
      let next = current;
      while (next === current) next = Math.floor(Math.random() * palettes.length);
      return next;
    });

  useEffect(() => {
    roll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const palette = palettes[index] ?? palettes[0];
  if (!palette) return null;

  return (
    <div className="sp-panel relative rounded-lg p-5">
      <div className="border border-[rgb(79_109_95_/_0.18)] bg-[#f8f5ec] p-5">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#4f6d5f]">Specimen sheet</p>
            <p className="font-display mt-1 text-3xl font-bold leading-none text-[#212c33]">{palette.name}</p>
          </div>
          <div className="flex flex-col items-end gap-2">
            <button
              type="button"
              onClick={roll}
              aria-label="Show a random palette"
              className="sp-button-subtle inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-bold"
            >
              <Shuffle className="h-3.5 w-3.5" />
              Shuffle
            </button>
            <p className="max-w-40 text-right text-sm leading-5 text-[rgb(33_44_51_/_0.58)]">
              {palette.colors.length}-color categorical palette
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={roll}
          aria-label="Show a random palette"
          className="grid w-full cursor-pointer grid-cols-6 gap-2 sm:grid-cols-8"
        >
          {palette.colors.slice(0, 12).map((color, position) => (
            <span
              key={position}
              className="h-14 rounded border border-[rgb(33_44_51_/_0.08)] shadow-inner transition-colors duration-300"
              style={{ backgroundColor: color }}
            />
          ))}
        </button>
        <div className="mt-5 grid grid-cols-3 gap-3 border-t border-[#dadcd6] pt-5">
          <div>
            <p className="font-display text-4xl font-bold leading-none text-[#212c33]">{paletteCount}</p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-[rgb(33_44_51_/_0.56)]">palettes</p>
          </div>
          <div>
            <p className="font-display text-4xl font-bold leading-none text-[#212c33]">{categoryCount}</p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-[rgb(33_44_51_/_0.56)]">families</p>
          </div>
          <div>
            <p className="font-display text-4xl font-bold leading-none text-[#212c33]">{accessibleCount}</p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-[rgb(33_44_51_/_0.56)]">accessible</p>
          </div>
        </div>
      </div>
    </div>
  );
}
