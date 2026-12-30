import { useMemo, useState } from "react";
import {
  type ColorVisionMode,
  colorVisionModes,
  simulatePaletteColorVision,
} from "../lib/color-vision";
import { PlotPreview, previewLabels, type previewPaletteFor, type PreviewType } from "./PlotPreview";

interface ColorVisionPreviewProps {
  palette: ReturnType<typeof previewPaletteFor>;
  previewType: PreviewType;
}

export function ColorVisionPreview({ palette, previewType }: ColorVisionPreviewProps) {
  const [mode, setMode] = useState<ColorVisionMode>("normal");
  const simulatedColors = useMemo(() => simulatePaletteColorVision(palette.colors, mode), [palette.colors, mode]);
  const activeMode = colorVisionModes.find((item) => item.id === mode) ?? colorVisionModes[0];

  return (
    <section className="border-y border-line py-10" aria-labelledby="color-vision-preview-title">
      <div className="mb-6 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.08em] text-secondary">Accessibility preview</p>
          <h2 id="color-vision-preview-title" className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-ink">
            Color vision simulation
          </h2>
          <p className="mt-3 max-w-3xl text-[1rem] leading-7 text-secondary">
            Compare colors under different simulations. Exported values always use the original colors.
          </p>
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Color vision simulation mode">
          {colorVisionModes.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setMode(item.id)}
              className={
                item.id === mode
                  ? "sp-button-primary px-3 py-2 text-sm"
                  : "sp-button-secondary px-3 py-2 text-sm"
              }
              aria-pressed={item.id === mode}
              title={item.description}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-[0.92fr_1.08fr]">
        <div className="sp-panel-muted p-4">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {simulatedColors.map((color, index) => (
              <div key={`${mode}-${color}-${index}`}>
                <div className="h-20 border border-line" style={{ backgroundColor: color }} title={color} />
                <p className="mt-2 font-mono text-xs font-bold text-ink">{color}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="sp-panel-muted p-4">
          <div className="mb-3 flex items-center justify-between gap-4">
            <h3 className="text-sm font-bold text-ink">{activeMode.label} preview</h3>
            <span className="text-xs font-bold uppercase tracking-[0.12em] text-muted">{previewLabels[previewType]}</span>
          </div>
          <PlotPreview palette={palette} type={previewType} colors={simulatedColors} />
        </div>
      </div>
    </section>
  );
}
