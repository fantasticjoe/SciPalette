import { Shuffle } from "lucide-react";
import type { ReactNode } from "react";
import type { Palette } from "../lib/types";
import { CopyButton } from "./CopyButton";
import PaletteGrid from "./PaletteGrid";

interface Props {
  filteredPalettes: Palette[];
  children: ReactNode;
}

export function PaletteLibrarySection({ filteredPalettes, children }: Props) {
  const count = filteredPalettes.length;
  return (
    <section id="palettes" className="mx-auto max-w-7xl space-y-7 px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-semibold tracking-tight">Palette library</h1>
          <p className="mt-2 max-w-2xl text-secondary">
            Filter curated palettes by research use, figure type, accessibility, family, and color count.
          </p>
        </div>
        {count > 0 && (
          <CopyButton
            text={() => {
              const random = filteredPalettes[Math.floor(Math.random() * count)];
              return { value: random.colors.join(", "), success: `Copied ${random.name}` };
            }}
            label="Copy random palette"
            icon={Shuffle}
            className="px-4 py-2.5 text-sm"
          />
        )}
      </div>
      {children}
      <h2 aria-live="polite" aria-atomic="true" className="text-xl font-semibold tabular-nums">
        {count} matching palette{count === 1 ? "" : "s"}
      </h2>
      <PaletteGrid palettes={filteredPalettes} />
    </section>
  );
}
