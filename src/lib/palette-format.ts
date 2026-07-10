/**
 * Pure palette formatting/color helpers with no dependency on the palette
 * catalog. Client islands that render on every palette detail page import
 * from here so they do not pull the full 800-palette dataset (and its
 * colorblind evaluation) into their JS bundle.
 */
import type { Palette, PaletteCardData } from "./types";

export function toPaletteCardData(palette: Palette): PaletteCardData {
  return {
    id: palette.id,
    name: palette.name,
    description: palette.description,
    category: palette.category,
    colors: palette.colors,
    recommendedFor: palette.recommendedFor,
    colorblindSafe: palette.colorblindSafe,
    colorblindScore: palette.colorblindScore,
    background: palette.background,
    colorblindReport: { level: palette.colorblindReport.level },
  };
}

export function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16),
      }
    : null;
}

export function generatePythonCode(colors: string[]): string {
  return `# Python / Matplotlib
palette = [${colors.map(c => `"${c}"`).join(", ")}]

# Use in matplotlib
import matplotlib.pyplot as plt
plt.rcParams['axes.prop_cycle'] = plt.cycler(color=palette)`;
}

export function generateRCode(colors: string[]): string {
  return `# R / ggplot2
palette <- c(${colors.map(c => `"${c}"`).join(", ")})

# Use in ggplot2
library(ggplot2)
scale_color_manual(values = palette)
scale_fill_manual(values = palette)`;
}

export function generateScanpyCode(colors: string[], paletteName: string): string {
  return `# Scanpy (Python single-cell)
import scanpy as sc

# Set colors for a categorical variable
adata.uns["${paletteName.toLowerCase().replace(/\s+/g, '_')}_colors"] = [${colors.map(c => `"${c}"`).join(", ")}]

# Use in plotting
sc.pl.umap(adata, color="cell_type")`;
}

export function generateSeuratCode(colors: string[]): string {
  return `# Seurat (R single-cell)
library(Seurat)

# Use in DimPlot
DimPlot(seurat_obj, cols = c(${colors.map(c => `"${c}"`).join(", ")}))

# Use in FeaturePlot or other plots
my_colors <- c(${colors.map(c => `"${c}"`).join(", ")})`;
}

export function generateGraphPadCode(colors: string[]): string {
  return colors.join("\n");
}

export function generateHexList(colors: string[]): string {
  return colors.join(", ");
}
