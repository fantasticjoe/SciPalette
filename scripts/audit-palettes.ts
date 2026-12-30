import { auditPalettes } from "../src/lib/palette-audit";
import { palettes } from "../src/lib/palettes";
import { evaluatePaletteQuality } from "../src/lib/palette-quality";

const report = auditPalettes(palettes);

console.log(report.summary);

for (const issue of report.issues) {
  const distance = issue.distance === undefined ? "" : ` distance=${issue.distance.toFixed(4)}`;
  console.log(`[${issue.severity}] ${issue.kind}:${distance} ${issue.message}`);
}

if (report.passed) {
  const counts = { clear: 0, review: 0, repeat: 0 };
  const flags = new Map<string, number>();
  const details = process.argv.includes("--details");
  for (const palette of palettes) {
    const { status, checks } = evaluatePaletteQuality(palette);
    counts[status]++;
    for (const check of checks.filter(c => !c.pass)) {
      flags.set(check.label, (flags.get(check.label) ?? 0) + 1);
      if (details) console.log(`[review] ${palette.name} (${palette.id}) ${check.label} ${check.value} — ${check.hint}`);
    }
  }
  console.log(`Usage checks (${palettes.length} palettes) — ${counts.clear} clear, ${counts.review} for review, ${counts.repeat} historical repeats.`);
  for (const [label, count] of flags) console.log(`  ${label} flagged on ${count}`);
  if (!details) console.log("For individual recommendations, run npm run audit:palettes -- --details");
}
process.exitCode = report.passed ? 0 : 1;
