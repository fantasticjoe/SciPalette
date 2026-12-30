import type { APIRoute } from "astro";
import { studyPaths, type StudyCollection } from "../../../lib/figure-studies";
import type { Palette } from "../../../lib/types";
import { swatchStrip, xml } from "../../../lib/study-svg";

function swatches(palette: Palette, column: number, width: number) {
  return `<g transform="translate(${column * (width + 30)} 0)">
    <text y="82" font-size="25" font-weight="600">${xml(palette.name)}</text>
    <text x="${width}" y="82" text-anchor="end" font-size="19" fill="#555">${palette.background} background</text>
    ${swatchStrip(palette.colors, width, 99, 71, width > 540 ? 18 : 13)}
  </g>`;
}

export const getStaticPaths = studyPaths;

export const GET: APIRoute<StudyCollection> = ({ site, props }) => {
  const { slug, name, studyGroups, studyRecords } = props;
  const notes = slug === "figure-notes";
  const height = notes ? 1273 : 2546;
  const uses = new Set(studyRecords.map(p => p.scenario)).size;
  const url = new URL(`/research/${slug}/`, site).href;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1800 ${height}" width="1800" height="${height}" style="max-width:100%;height:auto"
    font-family="Arial, sans-serif" fill="#171717" role="img" aria-labelledby="title desc">
    <title id="title">SciPalette ${xml(name)}</title>
    <desc id="desc">Original scientific palettes. Each swatch has a hexadecimal sRGB value.</desc>
    <rect width="1800" height="${height}" fill="white"/>
    <g transform="translate(60 0)">
      <text y="96" font-size="65" font-weight="700">${xml(name)}</text>
      <text x="1680" y="94" text-anchor="end" font-size="36" font-weight="600" fill="#2F5344">SciPalette</text>
      <text y="150" font-size="27" fill="#424242">${studyRecords.length} original palettes for ${uses} research uses · sRGB</text>
      ${studyGroups.map(({ label, items, note }, index) => `
        <g transform="translate(0 ${notes ? 166 + index * 205 : 196 + index * 225})">
          <path d="M0 0H1680" stroke="#bbb"/>
          <text y="40" font-size="30" font-weight="700" fill="#2F5344">${xml(label)}</text>
          ${note ? `<text x="1680" y="40" text-anchor="end" font-size="22" fill="#555">Inspired by ${xml(note.author)} · Xiaohongshu</text>` : ""}
          ${items.map((palette, column) => swatches(palette, column, notes ? 825 : 540)).join("")}
        </g>`).join("")}
      <path d="M0 ${height - (notes ? 70 : 96)}H1680" stroke="#bbb"/>
      <text y="${height - (notes ? 26 : 44)}" font-size="24">${xml(url)}</text>
      <text x="1680" y="${height - (notes ? 26 : 44)}" text-anchor="end" font-size="22" fill="#555">SciPalette · MIT</text>
    </g>
  </svg>`;
  return new Response(svg, { headers: { "Content-Type": "image/svg+xml; charset=utf-8" } });
};
