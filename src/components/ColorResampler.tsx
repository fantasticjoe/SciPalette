import { CopyButton } from "./CopyButton";
import { useMemo, useState } from "react";
import type { Palette } from "../lib/types";
import { resamplePalette } from "../lib/palette-resample";

interface ColorResamplerProps {
  palette: Pick<Palette, "colors">;
}

const MIN_COLORS = 2;
const MAX_COLORS = 20;

export function ColorResampler({ palette }: ColorResamplerProps) {
  const initial = Math.min(Math.max(palette.colors.length, MIN_COLORS), MAX_COLORS);
  const [count, setCount] = useState(initial);

  const resampled = useMemo(() => resamplePalette(palette.colors, count), [palette.colors, count]);

  return (
    <section className="sp-panel border-line bg-white p-6 sm:p-8" aria-labelledby="resample-title">
      <div className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:items-start">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.08em] text-secondary">Continuous sampling</p>
          <h2 id="resample-title" className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-ink">
            Resample to N colors
          </h2>
          <p className="mt-3 text-[1rem] leading-7 text-secondary">
            Pull an exact number of evenly spaced colors from this ramp, interpolated perceptually in OKLab. Useful when a
            figure needs a specific number of bins, levels, or groups.
          </p>
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-4">
            <label htmlFor="resample-count" className="text-xs font-bold uppercase tracking-[0.06em] text-secondary">
              Colors
            </label>
            <input
              id="resample-count"
              type="range"
              min={MIN_COLORS}
              max={MAX_COLORS}
              value={count}
              onChange={(e) => setCount(Number(e.target.value))}
              className="h-2 min-w-[160px] flex-1 cursor-pointer accent-accent"
            />
            <span className="w-8 text-right text-xl font-semibold tabular-nums text-ink">{count}</span>
          </div>

          <div className="mt-5 flex h-16 overflow-hidden rounded-md border border-line">
            {resampled.map((color, index) => (
              <div key={index} className="flex-1" style={{ backgroundColor: color }} title={color} />
            ))}
          </div>

          <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1">
            {resampled.map((color, index) => (
              <span key={index} className="font-mono text-xs text-secondary">{color}</span>
            ))}
          </div>

          <CopyButton text={resampled.join(", ")} label="Copy colors" className="mt-5 px-4 py-2.5 text-sm" />
        </div>
      </div>
    </section>
  );
}
