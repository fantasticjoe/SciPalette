import { Copy } from "lucide-react";
import { formatPaletteExport, paletteExportFormats, type PaletteExportFormat } from "../../lib/art2pal/export";
import type { GeneratedPalette } from "../../lib/art2pal/palette";

type ExportPanelProps = {
  colors: string[];
  palette?: GeneratedPalette;
  format: PaletteExportFormat;
  onFormatChange: (format: PaletteExportFormat) => void;
  onCopy: (value: string) => void;
};

export function ExportPanel({ colors, palette, format, onFormatChange, onCopy }: ExportPanelProps) {
  const output = formatPaletteExport(colors, format, palette);
  const inputId = `art2pal-export-${colors.join("-").replaceAll("#", "")}`;

  return (
    <div className="mt-4 min-w-0 border-t border-line pt-4">
      <div className="mb-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <label className="w-full text-xs font-bold uppercase tracking-[0.06em] text-muted sm:w-auto" htmlFor={inputId}>
          Export format
          <select
            id={inputId}
            name={inputId}
            className="sp-control mt-1 block w-full px-3 py-2 text-sm normal-case tracking-normal sm:min-w-44"
            value={format}
            onChange={(event) => onFormatChange(event.target.value as PaletteExportFormat)}
          >
            {paletteExportFormats.map((option) => (
              <option value={option.value} key={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
        <button type="button" className="sp-button-secondary px-3 py-2 text-sm" onClick={() => onCopy(output)}>
          <Copy className="h-4 w-4" aria-hidden="true" />
          Copy palette
        </button>
      </div>
      <pre className="max-h-44 max-w-full overflow-auto whitespace-pre-wrap break-words rounded-md border border-line bg-line p-3 text-xs leading-5 text-ink">
        <code>{output}</code>
      </pre>
    </div>
  );
}
