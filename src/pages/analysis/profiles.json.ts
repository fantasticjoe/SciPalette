import type { APIRoute } from "astro";
import { catalogProfiles } from "../../lib/catalog-analysis";

export const GET: APIRoute = () => Response.json(catalogProfiles);
