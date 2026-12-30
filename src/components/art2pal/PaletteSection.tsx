import type { GeneratedPalette } from "../../lib/art2pal/palette";
import type { PaletteExportFormat } from "../../lib/art2pal/export";
import { ExportPanel } from "./ExportPanel";
import { PaletteSwatch } from "./PaletteSwatch";

type PaletteSectionProps = {
  palette: GeneratedPalette;
  format: PaletteExportFormat;
  onFormatChange: (format: PaletteExportFormat) => void;
  onCopy: (value: string) => void;
};

export function PaletteSection({ palette, format, onFormatChange, onCopy }: PaletteSectionProps) {
  return (
    <section className="sp-panel min-w-0 rounded-lg p-5">
      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.08em] text-secondary">{palette.usage}</p>
          <h3 className="mt-1 text-2xl font-semibold tracking-[-0.02em] text-ink">{palette.name}</h3>
          <p className="mt-1 max-w-2xl text-sm leading-6 text-secondary">{palette.description}</p>
        </div>
        <p className="shrink-0 whitespace-nowrap text-sm font-semibold text-muted">{palette.colors.length} colors</p>
      </div>
      <div className="grid min-w-0 grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {palette.colors.map((color, index) => (
          <PaletteSwatch color={color} onCopy={onCopy} key={`${palette.id}-${index}-${color}`} />
        ))}
      </div>
      <ExportPanel colors={palette.colors} palette={palette} format={format} onFormatChange={onFormatChange} onCopy={onCopy} />
    </section>
  );
}
