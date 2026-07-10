/**
 * Journal Themes: complete figure-style presets (palette + typography + line
 * weights + sizing) modeled on the house styles of major journals, with
 * ready-to-paste matplotlib rcParams and ggplot2 theme code.
 *
 * These are community approximations for convenience, not official templates.
 * Always confirm exact requirements against a journal's current author guide.
 */

export type JournalTheme = {
  id: string;
  name: string;
  publisher: string;
  /** Categorical color cycle (hex, uppercase). */
  colors: string[];
  baseFontPt: number;
  /** Preferred sans-serif family, first match wins. */
  fontFamily: string[];
  axisLineWidthPt: number;
  singleColumnMm: number;
  doubleColumnMm: number;
  notes: string;
};

export const journalThemes: JournalTheme[] = [
  {
    id: "nature",
    name: "Nature",
    publisher: "Springer Nature",
    colors: ["#E64B35", "#4DBBD5", "#00A087", "#3C5488", "#F39B7F", "#8491B4", "#91D1C2", "#7E6148"],
    baseFontPt: 7,
    fontFamily: ["Helvetica", "Arial", "sans-serif"],
    axisLineWidthPt: 0.5,
    singleColumnMm: 89,
    doubleColumnMm: 183,
    notes: "Nature figures use 5–7 pt sans-serif labels; final artwork ranges 89 mm (single) to 183 mm (double column).",
  },
  {
    id: "science",
    name: "Science",
    publisher: "AAAS",
    colors: ["#3B4992", "#EE0000", "#008B45", "#631879", "#008280", "#BB0021", "#5F559B", "#808180"],
    baseFontPt: 7,
    fontFamily: ["Helvetica", "Arial", "sans-serif"],
    axisLineWidthPt: 0.5,
    singleColumnMm: 55,
    doubleColumnMm: 121,
    notes: "Science uses compact columns (one 55 mm, two 121 mm, full 183 mm) with 6–8 pt Helvetica-style labels.",
  },
  {
    id: "cell",
    name: "Cell",
    publisher: "Cell Press",
    colors: ["#1F77B4", "#FF7F0E", "#2CA02C", "#D62728", "#9467BD", "#8C564B", "#E377C2", "#7F7F7F"],
    baseFontPt: 7,
    fontFamily: ["Arial", "Helvetica", "sans-serif"],
    axisLineWidthPt: 0.5,
    singleColumnMm: 85,
    doubleColumnMm: 174,
    notes: "Cell Press asks for Arial labels around 5–7 pt; columns are 85 mm (single) and 174 mm (double).",
  },
  {
    id: "nejm",
    name: "NEJM",
    publisher: "Massachusetts Medical Society",
    colors: ["#BC3C29", "#0072B5", "#E18727", "#20854E", "#7876B1", "#6F99AD", "#FFDC91", "#EE4C97"],
    baseFontPt: 8,
    fontFamily: ["Arial", "Helvetica", "sans-serif"],
    axisLineWidthPt: 0.6,
    singleColumnMm: 84,
    doubleColumnMm: 174,
    notes: "Clinical figures for NEJM favor slightly larger 8 pt labels for legibility in print.",
  },
  {
    id: "lancet",
    name: "The Lancet",
    publisher: "Elsevier",
    colors: ["#00468B", "#ED0000", "#42B540", "#0099B4", "#925E9F", "#FDAF91", "#AD002A", "#ADB6B6"],
    baseFontPt: 8,
    fontFamily: ["Helvetica", "Arial", "sans-serif"],
    axisLineWidthPt: 0.6,
    singleColumnMm: 76,
    doubleColumnMm: 156,
    notes: "The Lancet uses a deep-blue-led clinical palette with 7–8 pt labels.",
  },
  {
    id: "jama",
    name: "JAMA",
    publisher: "American Medical Association",
    colors: ["#374E55", "#DF8F44", "#00A1D5", "#B24745", "#79AF97", "#6A6599", "#80796B"],
    baseFontPt: 8,
    fontFamily: ["Arial", "Helvetica", "sans-serif"],
    axisLineWidthPt: 0.6,
    singleColumnMm: 86,
    doubleColumnMm: 178,
    notes: "JAMA's muted clinical palette pairs with 8 pt Arial labels.",
  },
];

export function getJournalTheme(id: string): JournalTheme | undefined {
  return journalThemes.find((theme) => theme.id === id);
}

const MM_PER_INCH = 25.4;

function mmToInches(mm: number): string {
  return (mm / MM_PER_INCH).toFixed(2);
}

export function generateMatplotlibTheme(theme: JournalTheme): string {
  const cycle = theme.colors.map((color) => `'${color}'`).join(", ");
  const family = theme.fontFamily.map((name) => `'${name}'`).join(", ");
  return `# ${theme.name} figure style (matplotlib) — community approximation
import matplotlib as mpl
from cycler import cycler

mpl.rcParams.update({
    "figure.figsize": (${mmToInches(theme.singleColumnMm)}, ${mmToInches(theme.singleColumnMm * 0.75)}),  # single column
    "figure.dpi": 300,
    "font.family": "sans-serif",
    "font.sans-serif": [${family}],
    "font.size": ${theme.baseFontPt},
    "axes.titlesize": ${theme.baseFontPt + 1},
    "axes.labelsize": ${theme.baseFontPt},
    "axes.linewidth": ${theme.axisLineWidthPt},
    "axes.spines.top": False,
    "axes.spines.right": False,
    "axes.prop_cycle": cycler(color=[${cycle}]),
    "xtick.labelsize": ${theme.baseFontPt - 1},
    "ytick.labelsize": ${theme.baseFontPt - 1},
    "legend.fontsize": ${theme.baseFontPt - 1},
    "legend.frameon": False,
    "savefig.dpi": 300,
    "savefig.bbox": "tight",
})`;
}

export function generateGgplotTheme(theme: JournalTheme): string {
  const values = theme.colors.map((color) => `"${color}"`).join(", ");
  return `# ${theme.name} figure style (ggplot2) — community approximation
library(ggplot2)

theme_${theme.id} <- function(base_size = ${theme.baseFontPt}) {
  theme_classic(base_size = base_size, base_family = "${theme.fontFamily[0]}") +
    theme(
      axis.line = element_line(linewidth = ${theme.axisLineWidthPt} / .pt),
      axis.text = element_text(size = base_size - 1, colour = "black"),
      legend.key.size = unit(3, "mm"),
      legend.title = element_text(size = base_size),
      plot.title = element_text(size = base_size + 1, face = "bold")
    )
}

scale_colour_${theme.id} <- function(...) scale_colour_manual(values = c(${values}), ...)
scale_fill_${theme.id} <- function(...) scale_fill_manual(values = c(${values}), ...)

# Single column ≈ ${mmToInches(theme.singleColumnMm)} in (${theme.singleColumnMm} mm)
# ggsave("figure.pdf", width = ${mmToInches(theme.singleColumnMm)}, height = ${mmToInches(theme.singleColumnMm * 0.75)}, units = "in", dpi = 300)`;
}
