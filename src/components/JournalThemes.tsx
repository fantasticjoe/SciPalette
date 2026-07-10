import { useMemo, useState } from "react";
import { Check, Copy, SlidersHorizontal } from "lucide-react";
import { journalThemes, generateMatplotlibTheme, generateGgplotTheme, type JournalTheme } from "../lib/journal-themes";

type CodeTarget = "matplotlib" | "ggplot";

export default function JournalThemes() {
  const [activeId, setActiveId] = useState(journalThemes[0].id);
  const [target, setTarget] = useState<CodeTarget>("matplotlib");
  const [copied, setCopied] = useState(false);

  const theme = useMemo(() => journalThemes.find((item) => item.id === activeId) ?? journalThemes[0], [activeId]);
  const code = useMemo(
    () => (target === "matplotlib" ? generateMatplotlibTheme(theme) : generateGgplotTheme(theme)),
    [theme, target]
  );

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="space-y-8">
      <section className="sp-reveal">
        <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#4f6d5f]">
          <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
          Journal Themes
        </p>
        <h1 className="font-display mt-3 text-5xl font-bold leading-none tracking-[-0.02em] text-[#212c33] sm:text-6xl">
          Figure styles for major journals.
        </h1>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-[rgb(33_44_51_/_0.72)]">
          Complete presets — color cycle, typography, line weight, and column sizing — modeled on the house styles of
          leading journals. Copy ready-to-paste matplotlib rcParams or a ggplot2 theme and match a target look in one step.
        </p>
        <p className="mt-2 text-sm font-semibold text-[rgb(33_44_51_/_0.5)]">
          Community approximations for convenience — always confirm exact requirements against a journal's current author guide.
        </p>
      </section>

      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Journal">
        {journalThemes.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={item.id === activeId}
            onClick={() => setActiveId(item.id)}
            className={item.id === activeId ? "sp-button-primary px-4 py-2 text-sm" : "sp-button-secondary px-4 py-2 text-sm"}
          >
            {item.name}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <ThemeCard theme={theme} />

        <section className="sp-panel sp-lift rounded-lg p-6">
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex gap-2" role="group" aria-label="Code target">
              {(["matplotlib", "ggplot"] as CodeTarget[]).map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setTarget(option)}
                  className={target === option ? "sp-button-primary px-4 py-2 text-sm" : "sp-button-secondary px-4 py-2 text-sm"}
                  aria-pressed={target === option}
                >
                  {option === "matplotlib" ? "matplotlib" : "ggplot2"}
                </button>
              ))}
            </div>
            <button type="button" onClick={handleCopy} className="sp-button-secondary px-3 py-2 text-sm">
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              {copied ? "Copied" : "Copy code"}
            </button>
          </div>
          <pre className="max-h-[28rem] overflow-auto whitespace-pre rounded-md border border-[#dadcd6] bg-[rgb(33_44_51_/_0.04)] p-4 text-xs leading-5 text-[#212c33]">
            <code>{code}</code>
          </pre>
        </section>
      </div>
    </div>
  );
}

function ThemeCard({ theme }: { theme: JournalTheme }) {
  return (
    <section className="sp-panel rounded-lg p-6">
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#4f6d5f]">{theme.publisher}</p>
      <h2 className="font-display mt-1 text-4xl font-bold tracking-[-0.02em] text-[#212c33]">{theme.name}</h2>

      <div className="mt-5 flex h-16 overflow-hidden rounded-md border border-[#dadcd6]">
        {theme.colors.map((color) => (
          <div key={color} className="flex-1" style={{ backgroundColor: color }} title={color} />
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1">
        {theme.colors.map((color) => (
          <span key={color} className="font-mono text-xs text-[rgb(33_44_51_/_0.7)]">{color}</span>
        ))}
      </div>

      <dl className="mt-6 grid grid-cols-2 gap-3 text-sm">
        <Spec label="Base font" value={`${theme.baseFontPt} pt`} />
        <Spec label="Font family" value={theme.fontFamily[0]} />
        <Spec label="Axis line" value={`${theme.axisLineWidthPt} pt`} />
        <Spec label="Single column" value={`${theme.singleColumnMm} mm`} />
        <Spec label="Double column" value={`${theme.doubleColumnMm} mm`} />
        <Spec label="Colors" value={`${theme.colors.length}`} />
      </dl>

      <p className="mt-5 border-t border-[#dadcd6] pt-4 text-sm leading-6 text-[rgb(33_44_51_/_0.68)]">{theme.notes}</p>
    </section>
  );
}

function Spec({ label, value }: { label: string; value: string }) {
  return (
    <div className="border border-[#dadcd6] bg-[rgb(248_245_236_/_0.68)] px-3 py-2">
      <dt className="text-[0.66rem] font-bold uppercase tracking-[0.1em] text-[rgb(33_44_51_/_0.52)]">{label}</dt>
      <dd className="mt-0.5 font-mono text-sm font-bold text-[#212c33]">{value}</dd>
    </div>
  );
}
