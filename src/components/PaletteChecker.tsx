import { useMemo, useState } from "react";
import { BadgeCheck, ImageUp, Loader2, TriangleAlert } from "lucide-react";
import { parseHexColors } from "../lib/palette-parse";
import { evaluatePaletteColorblindAccessibility, simulatePaletteColorVision, colorVisionModes } from "../lib/color-vision";
import { getGrayscaleContrastReport } from "../lib/grayscale-contrast";
import { findClosestPalettesByColors } from "../lib/palette-utils";
import { loadImageToCanvas, isSupportedImage } from "../lib/art2pal/image";
import { extractArt2PalCandidates } from "../lib/art2pal/palette";

const SAMPLE = "#4E79A7, #F28E2B, #59A14F, #E15759, #76B7B2, #EDC948";

function scoreTone(score: number): string {
  if (score >= 75) return "text-[#4f6d5f]";
  if (score >= 55) return "text-[#6f6246]";
  return "text-[#8f3c2f]";
}

export default function PaletteChecker() {
  const [raw, setRaw] = useState("");
  const [busy, setBusy] = useState(false);
  const [imageNote, setImageNote] = useState<string | undefined>();

  const colors = useMemo(() => parseHexColors(raw), [raw]);
  const hasEnough = colors.length >= 2;

  const cvdReport = useMemo(() => (hasEnough ? evaluatePaletteColorblindAccessibility(colors) : null), [colors, hasEnough]);
  const grayReport = useMemo(() => (hasEnough ? getGrayscaleContrastReport(colors) : null), [colors, hasEnough]);
  const closest = useMemo(() => (hasEnough ? findClosestPalettesByColors(colors, 4) : []), [colors, hasEnough]);

  const handleImage = async (file: File) => {
    if (!isSupportedImage(file)) {
      setImageNote("Unsupported image. Use PNG, JPEG, or WebP.");
      return;
    }
    setBusy(true);
    setImageNote(undefined);
    try {
      const processed = await loadImageToCanvas(file, { maxDimension: 400, maxSamples: 16000 });
      const candidates = extractArt2PalCandidates(processed.pixels, 42);
      const extracted = (candidates.main.length >= 2 ? candidates.main : candidates.all.filter((c) => c.pool !== "rejected"))
        .slice(0, 8)
        .map((c) => c.hex.toUpperCase());
      URL.revokeObjectURL(processed.previewUrl);
      if (extracted.length >= 2) {
        setRaw(extracted.join(", "));
      } else {
        setImageNote("Could not extract enough distinct colors from this image.");
      }
    } catch {
      setImageNote("Could not read this image in the browser.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-8">
      <section className="sp-reveal">
        <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#4f6d5f]">
          <BadgeCheck className="h-4 w-4" aria-hidden="true" />
          Palette Checker
        </p>
        <h1 className="font-display mt-3 text-5xl font-bold leading-none tracking-[-0.02em] text-[#212c33] sm:text-6xl">
          Audit your own figure palette.
        </h1>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-[rgb(33_44_51_/_0.72)]">
          Paste the colors from a figure you already have (or pull them from an image), and get a colorblind and grayscale
          report plus the closest publication-ready palettes from the SciPalette library. Everything runs locally.
        </p>
      </section>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
        <section className="sp-panel rounded-lg p-6">
          <label htmlFor="checker-input" className="text-xs font-bold uppercase tracking-[0.16em] text-[#4f6d5f]">
            Paste colors
          </label>
          <textarea
            id="checker-input"
            value={raw}
            onChange={(e) => setRaw(e.target.value)}
            placeholder="#4E79A7, #F28E2B, #59A14F ... — or any Python/R/CSS snippet"
            className="sp-control mt-2 h-40 w-full resize-y px-3 py-2 font-mono text-sm"
            spellCheck={false}
          />
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button type="button" onClick={() => setRaw(SAMPLE)} className="sp-button-secondary px-3 py-1.5 text-sm">
              Try a sample
            </button>
            <button type="button" onClick={() => setRaw("")} className="sp-button-subtle border-transparent bg-[rgb(122_158_141_/_0.12)] px-3 py-1.5 text-sm hover:bg-[rgb(122_158_141_/_0.18)]">
              Clear
            </button>
            <label className="sp-button-secondary cursor-pointer px-3 py-1.5 text-sm">
              {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <ImageUp className="h-4 w-4" />}
              From image
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                className="sr-only"
                disabled={busy}
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleImage(file);
                  e.currentTarget.value = "";
                }}
              />
            </label>
          </div>
          {imageNote && <p className="mt-3 text-sm font-semibold text-[#9a3f35]">{imageNote}</p>}

          {colors.length > 0 && (
            <div className="mt-5">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[rgb(33_44_51_/_0.5)]">{colors.length} colors detected</p>
              <div className="mt-2 flex h-14 overflow-hidden rounded-md border border-[#dadcd6]">
                {colors.map((color) => (
                  <div key={color} className="flex-1" style={{ backgroundColor: color }} title={color} />
                ))}
              </div>
            </div>
          )}
        </section>

        <section className="space-y-5">
          {!hasEnough ? (
            <div className="sp-panel flex items-center gap-3 rounded-lg p-6 text-sm font-semibold text-[rgb(33_44_51_/_0.7)]">
              <TriangleAlert className="h-5 w-5 text-[#4f6d5f]" aria-hidden="true" />
              Paste at least two hex colors to run the audit.
            </div>
          ) : (
            <>
              <div className="sp-panel sp-lift rounded-lg p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#4f6d5f]">Colorblind accessibility</p>
                    <h2 className="font-display mt-1 text-3xl font-bold tracking-[-0.02em] text-[#212c33] capitalize">{cvdReport!.level}</h2>
                  </div>
                  <p className={`font-mono text-4xl font-bold ${scoreTone(cvdReport!.score)}`}>{cvdReport!.score}</p>
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {colorVisionModes.filter((m) => m.id !== "normal").map((mode) => {
                    const sim = simulatePaletteColorVision(colors, mode.id);
                    return (
                      <div key={mode.id} className="border border-[#dadcd6] bg-[rgb(248_245_236_/_0.68)] p-3">
                        <p className="text-[0.66rem] font-bold uppercase tracking-[0.1em] text-[rgb(33_44_51_/_0.52)]">{mode.label}</p>
                        <div className="mt-2 flex h-8 overflow-hidden rounded border border-[#dadcd6]">
                          {sim.map((color, i) => (
                            <div key={i} className="flex-1" style={{ backgroundColor: color }} />
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="sp-panel sp-lift rounded-lg p-6">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#4f6d5f]">Grayscale contrast</p>
                  <span className={`text-lg font-bold ${grayReport!.passes ? "text-[#4f6d5f]" : "text-[#8f3c2f]"}`}>
                    {grayReport!.passes ? "Separable" : "Low contrast"}
                  </span>
                </div>
                <p className="mt-2 text-sm text-[rgb(33_44_51_/_0.66)]">
                  Minimum grayscale ratio <span className="font-mono font-bold text-[#212c33]">{grayReport!.minimumRatio.toFixed(2)}:1</span>{" "}
                  (threshold {grayReport!.threshold.toFixed(2)}:1). {grayReport!.failingPairs.length} pair(s) below threshold.
                </p>
              </div>

              <div className="sp-panel rounded-lg p-6">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#4f6d5f]">Closest library palettes</p>
                <p className="mt-1 text-sm text-[rgb(33_44_51_/_0.66)]">Publication-ready alternatives ranked by color similarity.</p>
                <div className="mt-4 space-y-3">
                  {closest.map(({ palette, similarity }) => (
                    <a
                      key={palette.id}
                      href={`/palettes/${palette.id}`}
                      className="flex items-center gap-4 rounded-md border border-[#dadcd6] bg-[rgb(251_249_242_/_0.72)] p-3 transition-colors hover:border-[rgb(79_109_95_/_0.32)] hover:bg-[rgb(122_158_141_/_0.08)]"
                    >
                      <div className="flex h-10 w-28 shrink-0 overflow-hidden rounded border border-[#dadcd6]">
                        {palette.colors.map((color, i) => (
                          <div key={i} className="flex-1" style={{ backgroundColor: color }} />
                        ))}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-display text-lg font-bold text-[#212c33]">{palette.name}</p>
                        <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[rgb(33_44_51_/_0.52)]">{palette.category}</p>
                      </div>
                      <span className="shrink-0 font-mono text-sm font-bold text-[#4f6d5f]">{Math.round(similarity * 100)}%</span>
                    </a>
                  ))}
                </div>
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
