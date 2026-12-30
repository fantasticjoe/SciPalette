import type { APIRoute } from "astro";
import { referencePaths, type ReferenceExport } from "../../../../../lib/reference-palettes";
import { studyCsv } from "../../../../../lib/study-csv";

export const getStaticPaths = referencePaths;

export const GET: APIRoute<ReferenceExport> = ({ props: { items } }) => {
  const width = Math.max(...items.map(p => p.colors.length));
  const withFigures = items.some(p => p.origin === "paper");
  const extra = withFigures ? ["doi", "pmcid", "journal", "year", "pdfPage", "umap", "quality", "flags"] : [];
  const header = [
    "id", "name", "scenario", "category", "background", "lowChroma", "muted", "count",
    ...Array.from({ length: width }, (_, i) => "color" + (i + 1)),
    "noteTitle", "noteAuthor", "noteUrl", "position", "batch", "origin", ...extra,
  ];
  const rows = items.map(p => [
    p.id, p.name, p.scenario, p.category, p.background, p.lowChroma, p.muted, p.colors.length,
    ...Array.from({ length: width }, (_, i) => p.colors[i] ?? ""),
    p.source.title, p.source.author, p.source.url, p.position, p.batch, p.origin,
    ...(p.origin === "paper"
      ? [p.source.doi, p.source.pmcid, p.source.journal, p.source.year, p.page, p.umap, p.quality, p.flags.join("|")]
      : extra.map(() => "")),
  ]);
  return studyCsv(header, rows);
};
