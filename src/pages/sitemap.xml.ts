import type { APIRoute } from "astro";
import { palettes } from "../lib/palettes";
import { referencePath } from "../lib/reference-palettes";
import { siteConfig } from "../lib/site";

export const GET: APIRoute = ({ site }) => {
  const paths = [
    "/",
    referencePath,
    ...siteConfig.navigation.filter(item => item.id !== "favorites").map(item => item.href),
    ...palettes.map(palette => `/palettes/${palette.id}/`),
  ];
  const entries = paths.map(path => `  <url><loc>${new URL(path, site).href}</loc></url>`).join("\n");
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`,
    { headers: { "Content-Type": "application/xml; charset=utf-8" } }
  );
};
