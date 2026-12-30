import { useMemo, useState } from "react";
import { CheckCircle2, ListChecks, Sparkles } from "lucide-react";
import { categoryOptions, colorCountOptions, plotTypeOptions } from "../lib/filter-options";
import { scenarioOptions, type Scenario } from "../lib/research";
import {
  getPaletteRecommendations,
  recommendationPresets,
  type PaletteRecommendationInput,
  type RecommendationColorCount,
} from "../lib/palette-recommendations";
import type { Palette, PaletteCategory, PlotType } from "../lib/types";

const presetOptions = [
  { id: "singleCellClusters", label: "Single-cell clusters" },
  { id: "expressionHeatmap", label: "Expression heatmap" },
  { id: "clinicalGroups", label: "Clinical groups" },
  { id: "survivalCurves", label: "Survival curves" },
] as const;

const backgroundOptions: Array<{ value: Palette["background"] | "any"; label: string }> = [
  { value: "any", label: "Any background" },
  { value: "white", label: "White" },
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
];

export function PaletteRecommendationPanel() {
  const [input, setInput] = useState<PaletteRecommendationInput>(recommendationPresets.singleCellClusters);

  const recommendations = useMemo(() => getPaletteRecommendations(input, 3), [input]);

  const updateInput = <K extends keyof PaletteRecommendationInput>(key: K, value: PaletteRecommendationInput[K]) => {
    setInput((current) => ({ ...current, [key]: value }));
  };

  const applyPreset = (preset: keyof typeof recommendationPresets) => {
    setInput(recommendationPresets[preset]);
  };

  return (
    <section className="sp-panel-muted p-5 sm:p-6" aria-labelledby="palette-recommendation-title">
      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.08em] text-secondary">
            <ListChecks className="h-3.5 w-3.5" aria-hidden="true" />
            Local palette recommendation
          </p>
          <h1 id="palette-recommendation-title" className="mt-2 text-2xl font-semibold leading-tight tracking-[-0.02em] text-ink">
            Describe the figure and get local recommendations.
          </h1>
          <p className="mt-3 text-[1rem] leading-7 text-secondary">
            Runs locally with transparent scientific heuristics. No prompt, figure, or selection leaves the browser.
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {presetOptions.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => applyPreset(preset.id)}
                className="sp-button-subtle px-3 py-2 text-xs"
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                {preset.label}
              </button>
            ))}
          </div>

          <Control label="Research use" className="mt-5 block">
            <select
              value={input.scenario ?? "all"}
              onChange={(event) => updateInput("scenario", event.target.value as Scenario)}
              className="sp-control px-3 py-2.5 text-sm font-semibold"
            >
              {scenarioOptions.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
            </select>
          </Control>

          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <Control label="Plot type">
              <select
                value={input.plotType}
                onChange={(event) => updateInput("plotType", event.target.value as PlotType | "all")}
                className="sp-control px-3 py-2.5 text-sm font-semibold"
              >
                {plotTypeOptions.map((option) => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
            </Control>

            <Control label="Palette family">
              <select
                value={input.category}
                onChange={(event) => updateInput("category", event.target.value as PaletteCategory | "all")}
                className="sp-control px-3 py-2.5 text-sm font-semibold"
              >
                {categoryOptions.map((option) => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
            </Control>

            <Control label="Color count">
              <select
                value={input.colorCount}
                onChange={(event) => updateInput("colorCount", event.target.value as RecommendationColorCount)}
                className="sp-control px-3 py-2.5 text-sm font-semibold"
              >
                {colorCountOptions.map((option) => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
            </Control>

            <Control label="Background">
              <select
                value={input.background}
                onChange={(event) => updateInput("background", event.target.value as Palette["background"] | "any")}
                className="sp-control px-3 py-2.5 text-sm font-semibold"
              >
                {backgroundOptions.map((option) => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
            </Control>
          </div>

          <label className="mt-3 sp-control flex cursor-pointer items-center gap-3 px-3 py-2.5 text-sm font-semibold transition hover:bg-tint">
            <input
              type="checkbox"
              checked={input.journalOnly ?? false}
              onChange={(event) => updateInput("journalOnly", event.target.checked)}
              className="h-4 w-4 accent-accent"
            />
            <span>Journal styles only</span>
          </label>
          <label className="mt-3 sp-control flex cursor-pointer items-center gap-3 px-3 py-2.5 text-sm font-semibold transition hover:bg-tint">
            <input
              type="checkbox"
              checked={input.colorblindOnly}
              onChange={(event) => updateInput("colorblindOnly", event.target.checked)}
              className="h-4 w-4 rounded border-line accent-accent focus:ring-2 focus:ring-accent"
            />
            <span>Require colorblind-safe palettes</span>
          </label>

          <Control label="Research intent" className="mt-3 block">
            <textarea
              value={input.intent}
              onChange={(event) => updateInput("intent", event.target.value)}
              rows={3}
              className="sp-control min-h-24 resize-y px-3 py-2.5 text-sm font-semibold leading-6 placeholder:text-muted"
              placeholder="Example: UMAP clusters for single-cell immune annotation"
            />
          </Control>
        </div>

        <div className="grid content-start gap-3" aria-live="polite">
          {recommendations.length === 0 && (
            <p className="py-4 text-secondary">No palettes match these requirements. Try a broader research use or clear a checkbox.</p>
          )}
          {recommendations.map(({ palette, score, reasons }, index) => (
            <article key={palette.id} className="border border-line bg-white p-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.06em] text-secondary">Recommendation {index + 1}</p>
                  <h2 className="mt-1 text-xl font-semibold leading-tight text-ink">{palette.name}</h2>
                </div>
                <span className="sp-chip w-fit px-2.5 py-1 text-xs">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  {Math.round(score)} fit
                </span>
              </div>

              <div className="mt-4 flex h-12 overflow-hidden border border-line">
                {palette.colors.map((color) => (
                  <div key={color} className="flex-1" style={{ backgroundColor: color }} title={color} />
                ))}
              </div>

              <ul className="mt-4 grid gap-2 text-sm leading-6 text-secondary">
                {reasons.map((reason) => (
                  <li key={reason} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-accent" aria-hidden="true" />
                    <span>{reason}</span>
                  </li>
                ))}
              </ul>

              <a href={`/palettes/${palette.id}/`} className="mt-4 inline-flex text-sm font-bold text-accent hover:text-accent-strong">
                View palette details
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Control({
  label,
  children,
  className,
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label className={className}>
      <span className="mb-2 block text-xs font-bold uppercase tracking-[0.06em] text-secondary">{label}</span>
      {children}
    </label>
  );
}
