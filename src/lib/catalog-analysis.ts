import study from "../data/preference-study.json";
import { palettes } from "./palettes";
import { evaluatePaletteQuality } from "./palette-quality";
import { getPaletteProfile } from "./palette-profiles";

/** Static build only. Keep the survey model and QC work out of hydrated library filters. */
export const catalogProfiles = palettes.map(({ id, name, category, background, colors }) => {
  const { features, profile, distance } = getPaletteProfile(colors, study.reference.model);
  const { status, checks, mode } = evaluatePaletteQuality({ colors, category, background });
  return {
    id, name, category, background, colors, features,
    cluster: profile.value,
    distance,
    mode, status,
    flags: checks.filter(check => !check.pass).map(check => check.key),
  };
});
