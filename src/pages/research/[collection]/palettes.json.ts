import type { APIRoute } from "astro";
import { studyPaths, type StudyCollection } from "../../../lib/figure-studies";

export const getStaticPaths = studyPaths;
export const GET: APIRoute<StudyCollection> = ({ props }) => Response.json(props.studyRecords);
