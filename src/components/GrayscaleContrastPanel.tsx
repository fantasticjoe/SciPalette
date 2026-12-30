import type { Palette } from "../lib/types";
import { getGrayscaleContrastReport, rgbToGrayscaleLuminance } from "../lib/grayscale-contrast";

interface GrayscaleContrastPanelProps {
  palette: Pick<Palette, "colors" | "category">;
}

function formatRatio(value: number): string {
  if (!Number.isFinite(value)) {
    return "n/a";
  }

  return `${value.toFixed(2)}:1`;
}

function ColorLabel({ color }: { color: string }) {
  return (
    <span className="inline-flex min-w-0 items-center gap-2">
      <span
        className="h-3.5 w-3.5 shrink-0 border border-line"
        style={{ backgroundColor: color }}
        aria-hidden="true"
      />
      <span className="font-mono text-xs text-ink">{color}</span>
    </span>
  );
}

export function GrayscaleContrastPanel({ palette }: GrayscaleContrastPanelProps) {
  const report = getGrayscaleContrastReport(palette.colors);
  const shownPairs = report.failingPairs.slice(0, 4);
  const ramp = palette.category !== "categorical";

  return (
    <section className="sp-panel border-line bg-white p-6 sm:p-8" aria-labelledby="grayscale-contrast-title">
      <div className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:items-start">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.08em] text-secondary">Accessibility check</p>
          <h2 id="grayscale-contrast-title" className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-ink">
            Grayscale contrast check
          </h2>
          <p className="mt-3 text-[1rem] leading-7 text-secondary">
            {ramp
              ? "Nearby shades can merge in print. For continuous scales, check the lightness trace above. For diverging scales, label both sides of the midpoint."
              : "Check whether independent groups remain separable in print. Use symbols or labels for groups that share a similar gray."}
          </p>
        </div>

        <div className="grid gap-5">
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="border border-line bg-white p-4">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-muted">Minimum grayscale ratio</p>
              <p className="mt-2 font-mono text-2xl font-semibold tracking-normal text-ink">{formatRatio(report.minimumRatio)}</p>
            </div>
            <div className="border border-line bg-white p-4">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-muted">Threshold</p>
              <p className="mt-2 font-mono text-2xl font-semibold tracking-normal text-ink">{formatRatio(report.threshold)}</p>
            </div>
            <div className="border border-line bg-white p-4">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-muted">Status</p>
              <p className={`mt-2 text-2xl font-semibold tracking-normal ${ramp ? "text-ink" : report.passes ? "text-accent-strong" : "text-danger"}`}>
                {report.passes ? "Separable" : ramp ? "Similar grays" : "Low contrast"}
              </p>
            </div>
          </div>

          <div className="grid gap-2">
            <div className="grid grid-cols-[7.5rem_1fr_4.5rem] items-end gap-3 text-[0.68rem] font-bold uppercase tracking-[0.12em] text-muted">
              <span>Color</span>
              <span>Grayscale swatch</span>
              <span className="text-right">Luma</span>
            </div>
            {palette.colors.map((color, index) => {
              const luminance = rgbToGrayscaleLuminance(color);
              return (
                <div key={index} className="grid grid-cols-[7.5rem_1fr_4.5rem] items-center gap-3 text-sm font-semibold text-secondary">
                  <ColorLabel color={color} />
                  <div className="h-4 border border-line" style={{ background: `rgb(${luminance} ${luminance} ${luminance})` }} />
                  <span className="text-right font-mono text-xs">{luminance}</span>
                </div>
              );
            })}
          </div>

          {shownPairs.length > 0 && (
            <div className="border-t border-line pt-4">
              <p className="text-xs font-bold uppercase tracking-[0.06em] text-secondary">Closest grayscale pairs</p>
              <div className="mt-3 grid gap-2">
                {shownPairs.map((pair, index) => (
                  <div key={index} className="flex flex-wrap items-center justify-between gap-3 text-sm font-semibold text-secondary">
                    <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <ColorLabel color={pair.first} />
                      <span className="text-muted">/</span>
                      <ColorLabel color={pair.second} />
                    </span>
                    <span>{formatRatio(pair.ratio)}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
