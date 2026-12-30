import { getPalettesByTag } from "./palettes";
import { groupByResearchUse, primaryResearchUse } from "./research";
import { figureNoteFor, figureNotes, noteReference, type FigureNote } from "./figure-notes";
import type { Palette } from "./types";
import { evaluatePaletteQuality, surfaces } from "./palette-quality";

const collections = [
  {
    slug: "figure-studies",
    name: "Figure Studies",
    title: "Figure Studies – 30 original palettes for scientific plots | SciPalette",
    description: "Compare 30 color palettes on sample survival curves, single-cell plots and heatmaps. Check grayscale and color vision simulations, then download the original colors.",
  },
  {
    slug: "muted-journals",
    name: "Muted Journals",
    title: "Muted Journals – 30 low-saturation palettes for research figures | SciPalette",
    description: "Compare muted, journal-inspired colors on sample figures for ten research tasks. See how each palette looks in grayscale and download the original HEX values.",
  },
  {
    slug: "figure-notes",
    name: "Figure Notes",
    title: "Figure Notes – Journal palette ideas from Xiaohongshu | SciPalette",
    description: "Explore ten scientific color palettes inspired by five Xiaohongshu posts. Compare source swatches, simulated figures and downloadable colors for your own research.",
  },
] as const;

interface StudyGroup {
  value: string;
  label: string;
  items: Palette[];
  note?: FigureNote;
}

// Build each gallery and its exports from the same ordering and original stops.
function buildCollection(info: (typeof collections)[number]) {
  const studies = getPalettesByTag(info.slug);
  if (info.slug === "figure-notes") {
    // Each pair begins with the example closest to the reference, then a different task.
    for (const p of studies) {
      if (!figureNoteFor(p)) throw new Error(`Missing source note for ${p.name}`);
    }
  } else {
    studies.sort((a, b) =>
      a.colors.length - b.colors.length || Number(a.background === "dark") - Number(b.background === "dark")
    );
  }
  const studyGroups: StudyGroup[] = info.slug === "figure-notes"
    ? figureNotes.map(note => ({
        note,
        value: note.key,
        label: note.label,
        items: studies.filter(p => p.tags.includes(note.key)),
      }))
    : groupByResearchUse(studies);

  const studyRecords = studyGroups.flatMap(({ items, note }) =>
    items.map(p => {
      const scenario = primaryResearchUse(p);
      if (!scenario) throw new Error(`Missing research use for ${p.name}`);
      return {
        id: p.id,
        name: p.name,
        scenario,
        category: p.category,
        scale: evaluatePaletteQuality(p).mode,
        background: p.background,
        surface: surfaces[p.background],
        print: p.tags.includes("print"),
        colors: p.colors,
        recommendedFor: p.recommendedFor,
        description: p.description,
        source: p.source,
        reference: note && noteReference(note),
      };
    })
  );

  return { ...info, studyGroups, studyRecords };
}

export type StudyCollection = ReturnType<typeof buildCollection>;

export function studyPaths() {
  return collections.map(info => ({
    params: { collection: info.slug },
    props: buildCollection(info),
  }));
}
