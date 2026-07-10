import { useMemo, useState } from "react";
import type { Palette } from "../lib/types";
import { resamplePalette } from "../lib/palette-resample";
import { Check, Copy } from "lucide-react";

interface ColorResamplerProps {
  palette: Pick<Palette, "colors">;
}

const MIN_COLORS = 2;
const MAX_COLORS = 20;

export function ColorResampler({ palette }: ColorResamplerProps) {
  const initial = Math.min(Math.max(palette.colors.length, MIN_COLORS), MAX_COLORS);
  const [count, setCount] = useState(initial);
  const [copied, setCopied] = useState(false);

  const resampled = useMemo(() => resamplePalette(palette.colors, count), [palette.colors, count]);

  const handleCopy = () => {
    navigator.clipboard.writeText(resampled.join(", "));
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section className="sp-panel sp-lift border-[#dadcd6] bg-[rgb(251_249_242_/_0.78)] p-6 sm:p-8" aria-labelledby="resample-title">
      <div className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:items-start">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#4f6d5f]">Continuous sampling</p>
          <h2 id="resample-title" className="font-display mt-2 text-4xl font-bold tracking-[-0.02em] text-[#212c33]">
            Resample to N colors
          </h2>
          <p className="mt-3 text-[1rem] leading-7 text-[rgb(33_44_51_/_0.72)]">
            Pull an exact number of evenly spaced colors from this ramp, interpolated perceptually in OKLab. Useful when a
            figure needs a specific number of bins, levels, or groups.
          </p>
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-4">
            <label htmlFor="resample-count" className="text-xs font-bold uppercase tracking-[0.14em] text-[rgb(33_44_51_/_0.66)]">
              Colors
            </label>
            <input
              id="resample-count"
              type="range"
              min={MIN_COLORS}
              max={MAX_COLORS}
              value={count}
              onChange={(e) => setCount(Number(e.target.value))}
              className="h-2 min-w-[160px] flex-1 cursor-pointer accent-[#4f6d5f]"
            />
            <span className="font-display w-8 text-right text-2xl font-bold tabular-nums text-[#212c33]">{count}</span>
          </div>

          <div className="mt-5 flex h-16 overflow-hidden rounded-md border border-[#dadcd6]">
            {resampled.map((color, index) => (
              <div key={index} className="flex-1" style={{ backgroundColor: color }} title={color} />
            ))}
          </div>

          <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1">
            {resampled.map((color, index) => (
              <span key={index} className="font-mono text-xs text-[rgb(33_44_51_/_0.7)]">{color}</span>
            ))}
          </div>

          <button type="button" onClick={handleCopy} className="sp-button-secondary mt-5 px-4 py-2.5 text-sm">
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copied ? "Copied" : "Copy colors"}
          </button>
        </div>
      </div>
    </section>
  );
}
