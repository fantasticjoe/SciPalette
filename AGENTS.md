# SciPalette — agent & contributor guide

SciPalette is a **static, publication-ready color-palette library for scientific figures**. It ships a browsable catalog of curated palettes plus browser-local tools (Art2Pal image→palette, recommendation, comparison).

## Stack

This is an **Astro 5** static site — **not** Next.js. Do not assume Next.js APIs, file conventions, or `app/`/`pages/` router semantics from your training data.

- **Astro 5** — static site generation (`.astro` pages/components, output is fully static HTML)
- **React 19** — interactive islands only (client components under `src/components/`)
- **Tailwind CSS 4** — styling (via `@tailwindcss/vite`)
- **D3** — plot previews on palette detail pages
- **TypeScript 5**, **lucide-react** icons
- Node.js >= 22. Deployed to **GitHub Pages** (see `.github/workflows/deploy.yml`).

## Layout

- `src/pages/**` — Astro routes (`index`, `palettes/`, `palettes/[id]`, `recommend/`, `compare/`, `art2pal/`, `contribute/`, `about/`, `palettes/catalog.json.ts`).
- `src/layouts/BaseLayout.astro` — shared shell.
- `src/components/**` — Astro + React UI (`art2pal/` subfolder for the extractor tool).
- `src/lib/**` — logic: `color-vision.ts` (colorblind sim/scoring), `palette-audit.ts` + `palette-deduplication.ts` (quality gate), `palette-recommendations.ts`, `palette-comparison.ts`, `grayscale-contrast.ts`, `adobe-ase.ts` (ASE export), `filter-options.ts`, `site.ts` (nav config).
- `src/lib/palettes/**` — **the palette catalog**: one `.ts` file per palette, all registered in `src/lib/palettes/index.ts`.

## Palette data model

Each palette is a file exporting a `PaletteSource` (see `src/lib/types.ts`): `name`, `description`, `category` (`categorical | sequential | diverging | heatmap`), `colors` (hex[]), `recommendedFor` (PlotType[]), `tags`, `background`, optional `source`. Colorblind fields are computed at build time in `index.ts::materializePalette`.

### Adding palettes

1. Create `src/lib/palettes/<route-key>.ts` exporting a `satisfies PaletteSource` object.
2. Register it in `src/lib/palettes/index.ts` (`import` + an entry in `paletteEntries` — the route key must be unique and URL-safe).
3. Keep colors as 6-digit uppercase hex. Attribute non-original palettes via `source` and add the collection to the Credits page data (`src/lib/attribution.ts`).
4. Run the checks below. The **audit gate blocks exact / order-insensitive duplicates and categorical count-variants** — dedupe against the existing library (OKLab distance) before adding.

## Commands

```bash
npm run dev            # astro dev server
npm run build          # astro build (static output)
npm run typecheck      # tsc --noEmit
npm test               # tsc -p tsconfig.test.json && node --test (unit tests)
npm run audit:palettes # duplicate/quality gate over the whole catalog
```

Always run `npm run typecheck`, `npm test`, and `npm run audit:palettes` before proposing a change to palettes or their logic. CI (`.github/workflows/ci.yml`) and the Pages deploy run on push to `main`.

## Conventions

- Match the surrounding code's style; Tailwind classes follow the warm "Wheat Field with Cypresses" palette (ink `#212c33`, green accent `#4f6d5f`, borders `#dadcd6`).
- Navigation is data-driven from `src/lib/site.ts`; add routes there and to `SiteHeader.astro` / `SiteFooter.astro`.
- Prefer small, static-friendly React islands; keep heavy work at build time.
