import type { QualityReport } from "../lib/palette-quality";
import type { ClusterModel } from "../lib/palette-clusters";
import { getPaletteProfile } from "../lib/palette-profiles";
import { Check, TriangleAlert } from "lucide-react";

function LightnessTrace({ values }: { values: number[] }) {
  const points = values.map((l, i) => [4 + i * 292 / (values.length - 1), 4 + 64 * (1 - l)]);
  return (
    <figure className="mt-4 max-w-sm">
      <figcaption className="text-sm font-medium text-secondary">Lightness from first to last color</figcaption>
      <svg className="mt-2 w-full" viewBox="0 0 300 72" role="img" aria-label={`OKLab lightness: ${values.map(v => v.toFixed(2)).join(", ")}`}>
        {[4, 36, 68].map(y => <path key={y} d={`M4 ${y}H296`} stroke="var(--color-line)" />)}
        <polyline points={points.map(p => p.join(",")).join(" ")} stroke="var(--color-accent)" strokeWidth="2" fill="none" />
        {points.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3" fill="var(--color-accent-strong)" />)}
      </svg>
    </figure>
  );
}

interface QualityProps {
  report: QualityReport;
  colors: string[];
  reference: ClusterModel;
  compact?: boolean;
}

export function PaletteQuality({ report, colors, reference, compact = false }: QualityProps) {
  const { checks, mode, lightness } = report;
  const flagged = checks.filter(check => !check.pass);
  const { profile, features } = getPaletteProfile(colors, reference);
  const measures = [
    ["Mean lightness", features.lightness], ["Lightness range", features.span],
    ["Mean chroma", features.chroma], ["Chroma SD", features.chromaSD], ["Hue spread", features.hueSpread],
  ] as const;
  return (
    <section id="quality" className={`sp-panel grid grid-cols-1 gap-5 p-4 ${compact ? "sm:p-6" : "sm:p-8 lg:grid-cols-[0.72fr_1.28fr] lg:gap-8"}`} aria-labelledby="quality-title">
      <div>
        <h2 id="quality-title" className="text-2xl font-semibold tracking-[-0.02em] text-ink">Figure quality checks</h2>
        <p className="mt-2 text-sm leading-6 text-secondary" aria-live={compact ? "polite" : undefined}>
          <strong className="font-semibold capitalize">{mode}</strong> · {flagged.length
            ? `${flagged.length} of ${checks.length} checks to review`
            : `All ${checks.length} checks met`}
        </p>
        {mode !== "categorical" && <LightnessTrace values={lightness} />}
        <a className="mt-3 inline-block text-sm font-semibold text-accent-strong underline underline-offset-4" href="/analysis/#quality">How to read these checks</a>
        <details className="mt-4 border-t border-line pt-3 text-sm leading-6 text-secondary">
          <summary className="font-semibold text-ink">Color profile · {profile.label}</summary>
          <p className="mt-2">This is the closest group on the <a href="/analysis/#clusters" className="text-accent-strong underline">palette map</a>.</p>
          <dl className="my-3">
            {measures.map(([key, value]) => (
              <div className="flex justify-between gap-3" key={key}>
                <dt>{key}</dt><dd className="font-mono text-ink">{value.toFixed(3)}</dd>
              </div>
            ))}
          </dl>
          <p>{mode === "categorical"
            ? "A lower chroma SD means more even color intensity. Keep it similar for equal groups, or use a stronger color to draw attention to a focal group."
            : "A changing chroma can help show magnitude. Check the lightness trace first when judging a continuous scale."}</p>
          <a href={`/palettes/?profile=${profile.value}`} className="mt-2 inline-block font-semibold text-accent-strong underline">Browse this profile</a>
        </details>
      </div>
      <ul className="divide-y divide-line">
        {checks.map(({ key, label, value, pass, hint }) => (
          <li key={key} className="py-3 first:pt-0 last:pb-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-semibold">
              {pass ? <Check className="h-4 w-4 text-accent-strong" aria-hidden="true" /> : <TriangleAlert className="h-4 w-4 text-gold" aria-hidden="true" />}
              <span><span className="sr-only">{pass ? "Met. " : "Review. "}</span>{label}</span>
              <span className="ml-auto font-mono tabular-nums">{value}</span>
            </div>
            {!pass && <p className="mt-1 pl-6 text-sm leading-6 text-secondary">{hint}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}
