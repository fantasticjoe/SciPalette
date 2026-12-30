import type { PaletteCardData } from "../lib/types";
import { BadgeList } from "./BadgeList";
import { CopyButton } from "./CopyButton";
import { FavoriteButton } from "./FavoriteButton";
import { CheckCircle2, Code2, Eye } from "lucide-react";
import { generatePythonCode, generateRCode } from "../lib/palette-format";

interface PaletteCardProps {
  palette: PaletteCardData;
}

export default function PaletteCard({ palette }: PaletteCardProps) {
  return (
    <article className="sp-panel flex h-full min-w-0 flex-col overflow-hidden transition-colors hover:border-edge">
      <a href={`/palettes/${palette.id}/`} aria-label={`View ${palette.name}`} className="block p-3 pb-0 focus-visible:-outline-offset-2">
        <div className="flex h-20 overflow-hidden rounded-md">
          {palette.colors.map((color, index) => (
            <div
              key={index}
              className="min-w-0 flex-1"
              style={{ backgroundColor: color }}
              title={color}
            />
          ))}
        </div>
      </a>

      <div className="flex flex-1 flex-col p-4">
        <div>
          <div className="mb-2 flex items-start justify-between gap-3">
            <h3 className="text-xl font-semibold leading-tight text-ink">
              {palette.name}
            </h3>
            <FavoriteButton paletteId={palette.id} className="shrink-0" />
          </div>
          <div className="mb-3 flex flex-wrap items-center gap-2 text-xs text-muted">
            <span className="whitespace-nowrap">{palette.colors.length} colors</span>
            <span className="capitalize">{palette.category}</span>
            <span>{palette.background} background</span>
            {palette.colorblindSafe && (
              <span className="sp-chip shrink-0 px-2 py-0.5 text-xs" title={`Colorblind score: ${palette.colorblindScore}/100`}>
                <CheckCircle2 className="h-3.5 w-3.5" />
                {palette.colorblindReport.level} {palette.colorblindScore}
              </span>
            )}
          </div>
          <p className="mb-3 line-clamp-2 text-sm leading-6 text-secondary">{palette.description}</p>
        </div>

        {palette.recommendedFor.length > 0 && (
          <BadgeList items={palette.recommendedFor.slice(0, 3)} />
        )}

        <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
          <a
            href={`/palettes/${palette.id}/`}
            className="sp-button-primary px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
          >
            <Eye className="h-4 w-4" />
            View Details
          </a>
          <CopyButton text={palette.colors.join(", ")} className="flex-1 px-2 py-2 text-sm" />
        </div>

        <div className="mt-3 flex gap-2 border-t border-line pt-3">
          <CopyButton text={() => ({ value: generatePythonCode(palette.colors) })} label="Python" icon={Code2}
            title="Copy Python code" className="flex-1 px-2 py-2 text-xs" />
          <CopyButton text={() => ({ value: generateRCode(palette.colors) })} label="R" icon={Code2}
            title="Copy R code" className="flex-1 px-2 py-2 text-xs" />
        </div>
      </div>
    </article>
  );
}
