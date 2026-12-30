import type { APIRoute } from "astro";
import { referencePaths, type ReferenceExport, referencePath, swatchRows } from "../../../../../lib/reference-palettes";
import { scenarioOptions } from "../../../../../lib/research";
import { swatchStrip, xml } from "../../../../../lib/study-svg";

export const getStaticPaths = referencePaths;

export const GET: APIRoute<ReferenceExport> = ({ site, props: { items, batch } }) => {
  const uses = new Map(scenarioOptions.map(({ value, label }) => [value, label]));
  // At most 12 labels per line leaves room for each seven-character HEX value.
  const rows = items.map(p => swatchRows(p.colors));
  let y = 250;
  const url = new URL(batch ? referencePath + "?batch=" + batch : referencePath, site).href;

  const panels = items.map((p, i) => {
    const x = 80 + (i % 2) * 1192;
    const strips = rows[i].map((colors, line) => swatchStrip(colors, 1128, 14 + line * 88, 53, 20));
    const label = p.origin === "paper"
      ? (p.umap ? "UMAP" : uses.get(p.scenario)!) + " · " + p.position.split(" · ")[0]
      : uses.get(p.scenario)! + " · " + p.category;
    const panel = `<g transform="translate(${x} ${y})">
      <text y="0" font-size="27" font-weight="600">${xml(p.name)}</text>
      <text x="1128" y="0" font-size="22" fill="#424242" text-anchor="end">${xml(label)} · <a href="${p.source.url}" target="_blank" rel="noreferrer" fill="#2F5344"><title>${xml(p.source.title)} · ${xml(p.position)}</title>${xml(p.source.author)}</a></text>
      ${strips.join("")}
    </g>`;
    if (i % 2 === 1 || i === items.length - 1) {
      y += 126 + (Math.max(rows[i].length, rows[i - i % 2].length) - 1) * 88;
    }
    return panel;
  }).join("\n");

  const height = y + 108;
  const postsOnly = items.every(p => p.origin !== "paper");
  const sources = postsOnly ? "Xiaohongshu" : items.every(p => p.origin === "paper") ? "paper figures" : "papers and Xiaohongshu";
  const description = postsOnly
    ? "Xiaohongshu references with printed sRGB values. Author names link to the posts."
    : "References from " + sources + " with sRGB values. Author names link to the sources.";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="2480" height="${height}" viewBox="0 0 2480 ${height}"
    style="max-width:100%;height:auto" fill="#171717" font-family="Arial, 'PingFang SC', sans-serif"
    role="img" aria-labelledby="title desc">
    <title id="title">Collected palettes · SciPalette</title>
    <desc id="desc">${description}</desc>
    <rect width="2480" height="${height}" fill="white"/>
    <text x="80" y="106" font-size="76" font-weight="700">Collected palettes</text>
    <text x="2400" y="101" text-anchor="end" font-size="44" font-weight="600" fill="#2F5344">SciPalette</text>
    <text x="80" y="166" font-size="31" fill="#424242">${batch ? "Batch " + batch + " · " : ""}${items.length} palettes from ${sources} · sRGB HEX in source order</text>
    <path d="M80 201H2400M80 ${height - 112}H2400" stroke="#bbb" stroke-width="2"/>
    ${panels}
    <a href="${url}"><text x="80" y="${height - 57}" font-size="26">${xml(url)}</text></a>
    <text x="2400" y="${height - 57}" text-anchor="end" font-size="26" fill="#424242">Select an author to open the source${postsOnly ? " post" : ""}.</text>
  </svg>`;
  return new Response(svg, { headers: { "Content-Type": "image/svg+xml; charset=utf-8" } });
};
