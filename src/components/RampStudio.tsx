import { useMemo, useState } from "react";
import { Check, Copy, Waves } from "lucide-react";
import {
  buildSequentialRamp,
  buildDivergingRamp,
  rampQualityReport,
  MIN_RAMP_STEPS,
  MAX_RAMP_STEPS,
  type RampMode,
} from "../lib/color-ramp";

type ExportFormat = "hex" | "python" | "r" | "css";

const EXPORT_FORMATS: { value: ExportFormat; label: string }[] = [
  { value: "hex", label: "HEX list" },
  { value: "python", label: "Python" },
  { value: "r", label: "R vector" },
  { value: "css", label: "CSS variables" },
];

function formatExport(colors: string[], format: ExportFormat): string {
  switch (format) {
    case "python":
      return `ramp = [${colors.map((c) => `"${c}"`).join(", ")}]`;
    case "r":
      return `ramp <- c(${colors.map((c) => `"${c}"`).join(", ")})`;
    case "css":
      return `:root {\n${colors.map((c, i) => `  --ramp-${i + 1}: ${c};`).join("\n")}\n}`;
    case "hex":
    default:
      return colors.join(", ");
  }
}

function qualityTone(value: number, good: number, ok: number): string {
  if (value >= good) return "text-[#4f6d5f]";
  if (value >= ok) return "text-[#6f6246]";
  return "text-[#8f3c2f]";
}

export default function RampStudio() {
  const [mode, setMode] = useState<RampMode>("sequential");
  const [steps, setSteps] = useState(7);
  const [anchor, setAnchor] = useState("#206543");
  const [leftAnchor, setLeftAnchor] = useState("#315B8C");
  const [rightAnchor, setRightAnchor] = useState("#8F3C2F");
  const [format, setFormat] = useState<ExportFormat>("hex");
  const [copied, setCopied] = useState(false);

  const ramp = useMemo(
    () => (mode === "sequential" ? buildSequentialRamp(anchor, steps) : buildDivergingRamp(leftAnchor, rightAnchor, steps)),
    [mode, steps, anchor, leftAnchor, rightAnchor]
  );

  const report = useMemo(() => rampQualityReport(ramp, mode), [ramp, mode]);
  const exportText = useMemo(() => formatExport(ramp, format), [ramp, format]);

  const worstCvd = Math.min(...report.cvdMinAdjacentDelta.map((entry) => entry.value));

  const handleCopy = async () => {
    await navigator.clipboard.writeText(exportText);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="space-y-8">
      <section className="sp-reveal">
        <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#4f6d5f]">
          <Waves className="h-4 w-4" aria-hidden="true" />
          Ramp Studio
        </p>
        <h1 className="font-display mt-3 text-5xl font-bold leading-none tracking-[-0.02em] text-[#212c33] sm:text-6xl">
          Build a custom continuous ramp.
        </h1>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-[rgb(33_44_51_/_0.72)]">
          Pick one or two anchor colors and generate a perceptually even sequential or diverging ramp, interpolated in
          OKLCH. Every ramp is checked for uniform spacing, lightness ordering, and colorblind separation before you export.
        </p>
      </section>

      <div className="grid gap-6 lg:grid-cols-[minmax(320px,0.85fr)_minmax(0,1.15fr)]">
        <section className="sp-panel rounded-lg p-6">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#4f6d5f]">Controls</p>

          <div className="mt-4 flex gap-2" role="group" aria-label="Ramp type">
            {(["sequential", "diverging"] as RampMode[]).map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setMode(option)}
                className={mode === option ? "sp-button-primary flex-1 px-4 py-2.5 text-sm capitalize" : "sp-button-secondary flex-1 px-4 py-2.5 text-sm capitalize"}
                aria-pressed={mode === option}
              >
                {option}
              </button>
            ))}
          </div>

          <div className="mt-6 space-y-4">
            {mode === "sequential" ? (
              <label className="flex items-center justify-between gap-4">
                <span className="text-sm font-bold text-[#212c33]">Anchor color</span>
                <span className="inline-flex items-center gap-2">
                  <input type="color" value={anchor} onChange={(e) => setAnchor(e.target.value.toUpperCase())} className="h-9 w-12 cursor-pointer rounded border border-[#dadcd6] bg-transparent" aria-label="Anchor color" />
                  <input type="text" value={anchor} onChange={(e) => setAnchor(e.target.value.toUpperCase())} className="sp-control w-24 px-2 py-1.5 font-mono text-sm" aria-label="Anchor hex" />
                </span>
              </label>
            ) : (
              <>
                <label className="flex items-center justify-between gap-4">
                  <span className="text-sm font-bold text-[#212c33]">Low end</span>
                  <span className="inline-flex items-center gap-2">
                    <input type="color" value={leftAnchor} onChange={(e) => setLeftAnchor(e.target.value.toUpperCase())} className="h-9 w-12 cursor-pointer rounded border border-[#dadcd6] bg-transparent" aria-label="Low end color" />
                    <input type="text" value={leftAnchor} onChange={(e) => setLeftAnchor(e.target.value.toUpperCase())} className="sp-control w-24 px-2 py-1.5 font-mono text-sm" aria-label="Low end hex" />
                  </span>
                </label>
                <label className="flex items-center justify-between gap-4">
                  <span className="text-sm font-bold text-[#212c33]">High end</span>
                  <span className="inline-flex items-center gap-2">
                    <input type="color" value={rightAnchor} onChange={(e) => setRightAnchor(e.target.value.toUpperCase())} className="h-9 w-12 cursor-pointer rounded border border-[#dadcd6] bg-transparent" aria-label="High end color" />
                    <input type="text" value={rightAnchor} onChange={(e) => setRightAnchor(e.target.value.toUpperCase())} className="sp-control w-24 px-2 py-1.5 font-mono text-sm" aria-label="High end hex" />
                  </span>
                </label>
              </>
            )}

            <label className="block">
              <span className="flex items-center justify-between text-sm font-bold text-[#212c33]">
                Steps
                <span className="font-mono text-[#4f6d5f]">{steps}</span>
              </span>
              <input
                type="range"
                min={MIN_RAMP_STEPS}
                max={MAX_RAMP_STEPS}
                step={1}
                value={steps}
                onChange={(e) => setSteps(Number(e.target.value))}
                className="mt-3 w-full accent-[#4f6d5f]"
                aria-label="Number of steps"
              />
            </label>
          </div>
        </section>

        <section className="sp-panel sp-lift rounded-lg p-6">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#4f6d5f]">Ramp</p>
          <div className="mt-4 flex h-24 overflow-hidden rounded-md border border-[#dadcd6]">
            {ramp.map((color, index) => (
              <div key={index} className="flex-1" style={{ backgroundColor: color }} title={color} />
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1">
            {ramp.map((color, index) => (
              <span key={index} className="font-mono text-xs text-[rgb(33_44_51_/_0.7)]">{color}</span>
            ))}
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <div className="border border-[#dadcd6] bg-[rgb(248_245_236_/_0.68)] p-3">
              <p className="text-[0.68rem] font-bold uppercase tracking-[0.12em] text-[rgb(33_44_51_/_0.52)]">Uniformity</p>
              <p className={`mt-1 font-mono text-2xl font-bold ${qualityTone(report.uniformity, 0.8, 0.6)}`}>{Math.round(report.uniformity * 100)}%</p>
            </div>
            <div className="border border-[#dadcd6] bg-[rgb(248_245_236_/_0.68)] p-3">
              <p className="text-[0.68rem] font-bold uppercase tracking-[0.12em] text-[rgb(33_44_51_/_0.52)]">Lightness order</p>
              <p className={`mt-1 text-2xl font-bold ${report.lightnessOrdered ? "text-[#4f6d5f]" : "text-[#8f3c2f]"}`}>{report.lightnessOrdered ? "OK" : "Check"}</p>
            </div>
            <div className="border border-[#dadcd6] bg-[rgb(248_245_236_/_0.68)] p-3">
              <p className="text-[0.68rem] font-bold uppercase tracking-[0.12em] text-[rgb(33_44_51_/_0.52)]">CVD separation</p>
              <p className={`mt-1 font-mono text-2xl font-bold ${qualityTone(worstCvd, 0.04, 0.02)}`}>{worstCvd.toFixed(3)}</p>
            </div>
          </div>

          <div className="mt-6 border-t border-[#dadcd6] pt-5">
            <div className="mb-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <label className="text-xs font-bold uppercase tracking-[0.14em] text-[rgb(33_44_51_/_0.58)]">
                Export format
                <select value={format} onChange={(e) => setFormat(e.target.value as ExportFormat)} className="sp-control mt-1 block w-full px-3 py-2 text-sm normal-case tracking-normal sm:min-w-44">
                  {EXPORT_FORMATS.map((option) => (
                    <option key={option.value} value={option.value}>{option.label}</option>
                  ))}
                </select>
              </label>
              <button type="button" onClick={handleCopy} className="sp-button-secondary px-3 py-2 text-sm">
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {copied ? "Copied" : "Copy ramp"}
              </button>
            </div>
            <pre className="max-h-48 overflow-auto whitespace-pre-wrap break-words rounded-md border border-[#dadcd6] bg-[rgb(33_44_51_/_0.04)] p-3 text-xs leading-5 text-[#212c33]">
              <code>{exportText}</code>
            </pre>
          </div>
        </section>
      </div>
    </div>
  );
}
