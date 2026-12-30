import { useEffect, useMemo, useState } from "react";
import { BadgeCheck, ImageUp, Loader2, TriangleAlert } from "lucide-react";
import { MAX_COLORS, parseCheckerColors } from "../lib/palette-parse";
import { evaluatePaletteColorblindAccessibility, simulatePaletteColorVision, colorVisionModes } from "../lib/color-vision";
import { getGrayscaleContrastReport } from "../lib/grayscale-contrast";
import type { Palette, PaletteCategory } from "../lib/types";
import type { ClusterModel } from "../lib/palette-clusters";
import { evaluatePaletteQuality, surfaces } from "../lib/palette-quality";
import { PaletteQuality } from "./PaletteQuality";
import { loadImageToCanvas, isSupportedImage } from "../lib/art2pal/image";

const SAMPLE = "#4E79A7, #F28E2B, #59A14F, #E15759, #76B7B2, #EDC948";

function scoreTone(score: number): string {
  if (score >= 75) return "text-accent-strong";
  if (score >= 55) return "text-gold";
  return "text-danger";
}

export default function PaletteChecker({ reference }: { reference: ClusterModel }) {
  const [raw, setRaw] = useState("");
  const [busy, setBusy] = useState(false);
  const [imageNote, setImageNote] = useState<string | undefined>();
  const [category, setCategory] = useState<PaletteCategory>("categorical");
  const [background, setBackground] = useState<Palette["background"]>("white");
  const [closest, setClosest] = useState<{ palette: Palette; similarity: number }[] | null>(null);

  const { colors, hasAlpha, truncated } = useMemo(() => parseCheckerColors(raw, surfaces[background]), [raw, background]);
  const minimum = category === "diverging" ? 3 : 2;
  const hasEnough = colors.length >= minimum;
  const quality = useMemo(() => hasEnough ? evaluatePaletteQuality({ colors, category, background }) : null,
    [colors, category, background, hasEnough]);

  const cvdReport = useMemo(() => (hasEnough && category === "categorical" ? evaluatePaletteColorblindAccessibility(colors) : null), [colors, hasEnough, category]);
  const grayReport = useMemo(() => (hasEnough ? getGrayscaleContrastReport(colors) : null), [colors, hasEnough]);
  // A local audit remains usable without downloading the catalog or the image extractor.
  useEffect(() => {
    setClosest(null);
    if (!hasEnough) return;
    let current = true;
    const timer = window.setTimeout(async () => {
      try {
        const { findClosestPalettesByColors } = await import("../lib/palette-utils");
        if (current) setClosest(findClosestPalettesByColors(colors, 4, category));
      } catch {
        if (current) setClosest([]);
      }
    }, 140);
    return () => { current = false; window.clearTimeout(timer); };
  }, [colors, hasEnough, category]);

  const handleImage = async (file: File) => {
    if (!isSupportedImage(file)) {
      setImageNote("Unsupported image. Use PNG, JPEG, or WebP.");
      return;
    }
    setBusy(true);
    setImageNote(undefined);
    try {
      const { extractArt2PalCandidates } = await import("../lib/art2pal/palette");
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
      <section>
        <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.08em] text-secondary">
          <BadgeCheck className="h-4 w-4" aria-hidden="true" />
          Palette Checker
        </p>
        <h1 className="mt-3 text-4xl font-semibold leading-none tracking-[-0.02em] text-ink sm:text-5xl">
          Audit your own figure palette.
        </h1>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-secondary">
          Paste up to {MAX_COLORS} colors in plotting order or extract colors from an image. Choose how you use them
          to check readability, simulate color vision and find similar palettes. Your input stays in this browser.
        </p>
      </section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
        <section className="sp-panel min-w-0 self-start rounded-lg p-4 sm:p-6">
          <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="text-sm font-semibold text-secondary">
              Scale type
              <select className="sp-control mt-1 w-full p-2" value={category} onChange={e => setCategory(e.target.value as PaletteCategory)}>
                <option value="categorical">Categorical</option>
                <option value="sequential">Sequential</option>
                <option value="diverging">Diverging</option>
                <option value="heatmap">Heatmap (auto)</option>
              </select>
            </label>
            {(category === "categorical" || hasAlpha) && (
              <label className="text-sm font-semibold text-secondary">
                Figure background
                <select className="sp-control mt-1 w-full p-2" value={background} onChange={e => setBackground(e.target.value as Palette["background"])}>
                  <option value="white">White · {surfaces.white}</option>
                  <option value="light">Light · {surfaces.light}</option>
                  <option value="dark">Dark · {surfaces.dark}</option>
                </select>
              </label>
            )}
          </div>
          <label htmlFor="checker-input" className="text-xs font-bold uppercase tracking-[0.08em] text-secondary">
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
            <button type="button" onClick={() => setRaw("")} className="sp-button-subtle border-transparent bg-wash px-3 py-1.5 text-sm hover:bg-tint">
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
          {imageNote && <p className="mt-3 text-sm font-semibold text-danger">{imageNote}</p>}
          {truncated && <p role="status" className="mt-3 text-sm font-semibold text-gold">Only the first {MAX_COLORS} colors are included.</p>}
          {hasAlpha && <p role="status" className="mt-3 text-sm text-secondary">Transparent colors are blended with {surfaces[background]} before the checks.</p>}

          {colors.length > 0 && (
            <div className="mt-5">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-muted">{colors.length} colors detected</p>
              <div className="mt-2 flex h-14 overflow-hidden rounded-md border border-line">
                {colors.map((color, i) => (
                  <div key={i} className="flex-1" style={{ backgroundColor: color }} title={color} />
                ))}
              </div>
              {category === "categorical" && (
                <figure className="mt-4">
                  <figcaption className="text-sm text-secondary">Small marks on {surfaces[background]}</figcaption>
                  <div className="mt-2 flex flex-wrap justify-evenly gap-3 rounded-md border border-line p-4" style={{ backgroundColor: surfaces[background] }}>
                    {colors.map((color, i) => (
                      <span key={i} className="h-3 w-3 rounded-full" style={{ backgroundColor: color }} title={color} aria-label={color} role="img" />
                    ))}
                  </div>
                </figure>
              )}
            </div>
          )}
        </section>

        <section className="min-w-0 space-y-5">
          {!hasEnough ? (
            <div className="sp-panel flex items-center gap-3 rounded-lg p-6 text-sm font-semibold text-secondary">
              <TriangleAlert className="h-5 w-5 text-gold" aria-hidden="true" />
              Paste at least {minimum === 3 ? "three" : "two"} hex colors to run the audit.
            </div>
          ) : (
            <>
              <PaletteQuality report={quality!} colors={colors} reference={reference} compact />
              <div className="sp-panel rounded-lg p-4 sm:p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="text-xs font-bold uppercase tracking-[0.08em] text-secondary">Color vision simulations</h2>
                    {category === "categorical" && <p className="mt-1 text-2xl font-semibold tracking-[-0.02em] text-ink capitalize">{cvdReport!.level}</p>}
                  </div>
                  {category === "categorical" && <p className={`font-mono text-2xl font-semibold ${scoreTone(cvdReport!.score)}`}>{cvdReport!.score}</p>}
                </div>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {colorVisionModes.filter((m) => m.id !== "normal").map((mode) => {
                    const sim = simulatePaletteColorVision(colors, mode.id);
                    return (
                      <div key={mode.id} className="border border-line bg-white p-3">
                        <p className="text-[0.66rem] font-bold uppercase tracking-[0.1em] text-muted">{mode.label}</p>
                        <div className="mt-2 flex h-8 overflow-hidden rounded border border-line">
                          {sim.map((color, i) => (
                            <div key={i} className="flex-1" style={{ backgroundColor: color }} />
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="sp-panel rounded-lg p-4 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                  <p className="text-xs font-bold uppercase tracking-[0.08em] text-secondary">Grayscale contrast</p>
                  {category === "categorical" && <span className={`text-lg font-bold ${grayReport!.passes ? "text-accent-strong" : "text-danger"}`}>
                    {grayReport!.passes ? "Separable" : "Low contrast"}
                  </span>}
                </div>
                <p className="mt-2 text-sm text-secondary">
                  Minimum grayscale ratio <span className="font-mono font-bold text-ink">{grayReport!.minimumRatio.toFixed(2)}:1</span>{" "}
                  (threshold {grayReport!.threshold.toFixed(2)}:1). {grayReport!.failingPairs.length} pair(s) below threshold.
                  {category !== "categorical" && " Similar grays are common on ramps. Check the lightness trace for unintended reversals."}
                </p>
              </div>

              <div className="sp-panel rounded-lg p-4 sm:p-6">
                <p className="text-xs font-bold uppercase tracking-[0.08em] text-secondary">Closest library palettes</p>
                <p className="mt-1 text-sm text-secondary" role="status">
                  {closest === null ? "Finding alternatives…" : !closest.length ? "Library unavailable. Your local checks are complete." : `Similar ${category} palettes by color distance.`}
                </p>
                <div className="mt-4 space-y-3">
                  {closest?.map(({ palette, similarity }) => (
                    <a
                      key={palette.id}
                      href={`/palettes/${palette.id}/`}
                      className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2 gap-y-2 rounded-md border border-line bg-white p-3 transition-colors hover:border-edge hover:bg-tint sm:grid-cols-[7rem_minmax(0,1fr)_auto] sm:gap-4"
                    >
                      <div className="col-span-2 flex h-9 overflow-hidden rounded border border-line sm:col-span-1 sm:h-10">
                        {palette.colors.map((color, i) => (
                          <div key={i} className="flex-1" style={{ backgroundColor: color }} />
                        ))}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="break-words font-semibold text-ink sm:text-lg">{palette.name}</p>
                        <p className="text-xs font-semibold uppercase tracking-[0.1em] text-muted">{palette.category}</p>
                      </div>
                      <span className="shrink-0 font-mono text-sm font-bold text-secondary">{Math.round(similarity * 100)}%</span>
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
