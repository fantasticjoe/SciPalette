import type { APIRoute } from "astro";
import study from "../../data/preference-study.json";

export const GET: APIRoute = () => Response.json(study);
