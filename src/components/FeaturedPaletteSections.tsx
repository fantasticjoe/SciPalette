import { ArrowUpRight } from "lucide-react";
import type { FeaturedPaletteGroups } from "../lib/homepage";

const sections = [
  {
    key: "journalPalettes",
    title: "Journal styles",
    description: "Independent palettes for volcano plots, expression maps and survival curves.",
  },
  {
    key: "singleCellPalettes",
    title: "Single-cell analysis",
    description: "Optimized for UMAP, t-SNE, and cluster annotation.",
  },
  {
    key: "colorblindSafePalettes",
    title: "Colorblind-safe palettes",
    description: "These palettes passed our color vision simulation. Check the preview at your intended figure size.",
  },
  {
    key: "heatmapPalettes",
    title: "Heatmap gradients",
    description: "Sequential and diverging palettes for expression and correlation matrices.",
  },
] as const;

export function FeaturedPaletteSections({ groups }: { groups: FeaturedPaletteGroups }) {
  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-12 sm:px-6 lg:px-8">
      {sections.map(({ key, title, description }) => groups[key].length > 0 && (
        <section key={key} id={key === "colorblindSafePalettes" ? "accessible" : undefined}>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-2xl font-semibold">{title}</h2>
            {key === "journalPalettes" && (
              <a className="text-sm font-semibold text-accent hover:underline" href="/palettes/?journal=1">
                All journal styles
              </a>
            )}
          </div>
          <p className="mt-1 text-muted">{description}</p>
          <div className="mt-5 grid gap-7 md:grid-cols-3 md:gap-5">
            {groups[key].slice(0, 3).map(palette => (
              <a key={palette.id} href={`/palettes/${palette.id}/`} className="group min-w-0 rounded-md">
                <div className="flex h-24 overflow-hidden rounded-md">
                  {palette.colors.slice(0, 12).map((color, index) => (
                    <span className="flex-1" style={{ backgroundColor: color }} title={color} key={index} />
                  ))}
                </div>
                <h3 className="mt-3 flex items-center justify-between gap-2 text-lg font-semibold group-hover:text-accent-strong group-hover:underline">
                  {palette.name}
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-accent group-hover:text-accent-strong" aria-hidden="true" />
                </h3>
                <p className="mt-1 line-clamp-2 text-sm leading-6 text-muted">{palette.description}</p>
              </a>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
