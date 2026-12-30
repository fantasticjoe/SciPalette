import type { APIRoute } from "astro";
import { referencePaths, type ReferenceExport } from "../../../../../lib/reference-palettes";

export const getStaticPaths = referencePaths;

export const GET: APIRoute<ReferenceExport> = ({ props: { items } }) => Response.json(items);
