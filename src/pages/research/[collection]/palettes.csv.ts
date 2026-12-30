import type { APIRoute } from "astro";
import { studyPaths, type StudyCollection } from "../../../lib/figure-studies";
import { studyCsv } from "../../../lib/study-csv";

export const getStaticPaths = studyPaths;

export const GET: APIRoute<StudyCollection> = ({ props: { studyRecords } }) => {
  const includeReferences = studyRecords.some(p => p.reference);
  const width = Math.max(...studyRecords.map(p => p.colors.length));
  const header = [
    "id", "name", "scenario", "category", "scale", "background", "surface", "print", "count",
    ...Array.from({ length: width }, (_, i) => `color${i + 1}`),
    "recommendedFor", "description", "source",
    ...(includeReferences ? ["noteTitle", "noteAuthor", "noteUrl", "paperDoi"] : []),
  ];
  const rows = studyRecords.map(p => [
    p.id, p.name, p.scenario, p.category, p.scale, p.background, p.surface, p.print, p.colors.length,
    ...Array.from({ length: width }, (_, i) => p.colors[i] ?? ""),
    p.recommendedFor.join("|"), p.description, p.source ?? "",
    ...(includeReferences ? [p.reference?.title ?? "", p.reference?.author ?? "", p.reference?.url ?? "", p.reference?.doi ?? ""] : []),
  ]);
  return studyCsv(header, rows);
};
