import { useState } from "react";
import type { Palette } from "../lib/types";
import { Code2, Download } from "lucide-react";
import {
  generatePythonCode,
  generateRCode,
  generateScanpyCode,
  generateSeuratCode,
  generateGraphPadCode,
  generateHexList,
} from "../lib/palette-format";
import { createAdobeAseBuffer, createAdobeAseFilename } from "../lib/adobe-ase";
import { CopyButton } from "./CopyButton";

interface CodeExportProps {
  palette: Pick<Palette, "name" | "colors">;
}

type CodeTab = "hex" | "python" | "r" | "scanpy" | "seurat" | "graphpad";

export function CodeExport({ palette }: CodeExportProps) {
  const [activeTab, setActiveTab] = useState<CodeTab>("hex");

  const tabs: { id: CodeTab; label: string }[] = [
    { id: "hex", label: "HEX" },
    { id: "python", label: "Python" },
    { id: "r", label: "R" },
    { id: "scanpy", label: "Scanpy" },
    { id: "seurat", label: "Seurat" },
    { id: "graphpad", label: "GraphPad" },
  ];

  const getCode = () => {
    switch (activeTab) {
      case "hex":
        return generateHexList(palette.colors);
      case "python":
        return generatePythonCode(palette.colors);
      case "r":
        return generateRCode(palette.colors);
      case "scanpy":
        return generateScanpyCode(palette.colors, palette.name);
      case "seurat":
        return generateSeuratCode(palette.colors);
      case "graphpad":
        return generateGraphPadCode(palette.colors);
      default:
        return "";
    }
  };

  const code = getCode();

  const handleDownloadAse = () => {
    const buffer = createAdobeAseBuffer(palette.colors, palette.name);
    const blob = new Blob([buffer], { type: "application/octet-stream" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = createAdobeAseFilename(palette.name);
    document.body.append(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="inline-flex items-center gap-2 text-xl font-semibold tracking-[-0.02em] text-ink">
          <Code2 className="h-5 w-5 text-accent" aria-hidden="true" />
          Export Code
        </h2>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={handleDownloadAse} className="sp-button-secondary px-3 py-2 text-sm">
            <Download className="h-4 w-4" aria-hidden="true" />
            Download ASE
          </button>
          <CopyButton key={activeTab} text={code} />
        </div>
      </div>

      <div className="flex flex-wrap gap-2 border-b border-line">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            aria-pressed={activeTab === tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`-mb-px border-b-2 px-3 py-2 text-sm font-semibold transition-colors ${
              activeTab === tab.id
                ? "border-accent text-accent-strong"
                : "border-transparent text-muted hover:border-edge hover:text-accent-strong"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="relative">
        <pre className="overflow-x-auto rounded-md border border-line bg-white p-4 font-mono text-sm leading-6 text-ink shadow-inner">
          {code}
        </pre>
      </div>
    </div>
  );
}
