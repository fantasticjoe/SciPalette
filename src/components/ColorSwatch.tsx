import { hexToRgb } from "../lib/palette-format";
import { CopyButton } from "./CopyButton";

interface ColorSwatchProps {
  color: string;
  showDetails?: boolean;
}

export function ColorSwatch({ color, showDetails = false }: ColorSwatchProps) {
  const rgb = hexToRgb(color);

  return (
    <div className="group">
      <div
        className="h-24 w-full rounded-md border border-line shadow-sm transition-transform duration-300 group-hover:-translate-y-0.5"
        style={{ backgroundColor: color }}
        title={color}
      />
      {showDetails && (
        <div className="mt-3 space-y-1">
          <div className="flex flex-wrap items-center justify-between gap-1">
            <span className="font-mono text-sm font-semibold text-ink">{color}</span>
            <CopyButton text={color} className="px-2 py-1 text-xs sm:opacity-0 sm:transition-opacity sm:group-hover:opacity-100 sm:focus-visible:opacity-100" />
          </div>
          {rgb && (
            <p className="font-mono text-xs text-muted">
              RGB({rgb.r}, {rgb.g}, {rgb.b})
            </p>
          )}
        </div>
      )}
    </div>
  );
}
