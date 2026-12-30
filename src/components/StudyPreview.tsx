export const studyLabels = {
  section: "Spatial tissue regions",
  channels: "Segmented objects",
  estimates: "Estimates with intervals",
} as const;

type Props = {
  type: keyof typeof studyLabels;
  colors: string[];
  dark: boolean;
};

// Staggered spot grid in an irregular tissue outline. Group paths keep the
// static SVG small while still letting the gallery recolor individual regions.
function tissuePaths(count: number) {
  const centers = [[75, 82], [146, 56], [210, 110], [281, 66], [316, 127], [124, 137], [230, 43]].slice(0, count);
  const paths = centers.map(() => "");
  for (let row = 0; row < 18; row++) {
    for (let col = 0; col < 36; col++) {
      const x = 22 + col * 10 + (row % 2) * 5;
      const y = 23 + row * 9;
      const shape = ((x - 200) / 178) ** 2 + ((y - 100 + 11 * Math.sin(x / 27)) / 78) ** 2;
      if (shape > 1 + 0.11 * Math.sin(x / 13 + y / 17)) continue;
      const d = centers.map(([cx, cy]) =>
        (x + 8 * Math.sin(y / 13) - cx) ** 2 + (y + 11 * Math.sin(x / 15) - cy) ** 2
      );
      paths[d.indexOf(Math.min(...d))] += `M${x} ${y}h.1`;
    }
  }
  return { centers, paths };
}

function Regions({ colors, ink, surface }: { colors: string[]; ink: string; surface: string }) {
  const { centers, paths } = tissuePaths(colors.length);
  return (
    <g strokeLinecap="round" textAnchor="middle" fontWeight="600" fontSize="12">
      {paths.map((d, i) => <path key={i} d={d} stroke={colors[i]} strokeWidth="8" />)}
      {centers.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="10" fill={surface} />
          <text x={x} y={y + 4} fill={ink}>{String.fromCharCode(65 + i)}</text>
        </g>
      ))}
    </g>
  );
}

// Adjacent outlines on charcoal test small segmented objects at full opacity.
function Segments({ colors }: { colors: string[] }) {
  const paths = colors.map(() => "");
  for (let i = 0; i < 72; i++) {
    const x = Math.round(38 + i % 12 * 28 + 6 * Math.sin(7 * i));
    const y = Math.round(30 + Math.floor(i / 12) * 28 + 7 * Math.cos(4 * i));
    const group = Math.floor(16 + 7 * Math.sin(i * 5.3) + i) % colors.length;
    const angle = Math.round(70 * Math.cos(i * 13));
    const radius = 6 + i % 4;
    paths[group] += `M${x - 6} ${y}a${radius} 10 ${angle} 1 1 12 0a${radius} 10 ${angle} 0 1 -12 0Z`;
  }
  return (
    <g fill="none" strokeWidth="2.8" strokeLinejoin="round">
      {paths.map((d, i) => <path key={i} d={d} stroke={colors[i]} />)}
    </g>
  );
}

function Estimates({ colors, ink, surface }: { colors: string[]; ink: string; surface: string }) {
  return (
    <g fontSize="12" fill={ink}>
      <path d="M210 13V157" stroke={ink} strokeDasharray="3 3" />
      {[[126, 155], [235, 229], [292, 262], [193, 211]].map((pair, row) => (
        <g key={row} transform={`translate(0 ${20 + row * 36})`}>
          <text x="36" y="11">{String.fromCharCode(65 + row)}</text>
          {pair.map((estimate, group) => (
            <g key={group} transform={`translate(${estimate} ${group * 14})`} stroke={colors[group]} strokeWidth="2.5">
              <path d={group ? "M-33 0H33" : "M-44 0H44"} />
              <circle r="4.3" fill={group ? colors[group] : surface} />
            </g>
          ))}
        </g>
      ))}
      <text x="210" y="166" textAnchor="middle">0</text>
      {["Unadjusted", "Adjusted"].map((label, i) => (
        <g key={label} transform={`translate(${108 + i * 118} 183)`}>
          <circle r="4.3" fill={i ? colors[i] : surface} stroke={colors[i]} strokeWidth="2.5" />
          <text x="11" y="4">{label}</text>
        </g>
      ))}
    </g>
  );
}

export function StudyPreview({ type, colors, dark }: Props) {
  const ink = dark ? "#EDEDED" : "#424242";
  const surface = dark ? "#171717" : "#FFFFFF";
  return (
    <svg viewBox="0 0 400 200" role="img" aria-label={studyLabels[type]} className="h-auto w-full">
      <rect width="400" height="200" fill={surface} />
      {type === "section" && <Regions colors={colors} ink={ink} surface={surface} />}
      {type === "channels" && <Segments colors={colors} />}
      {type === "estimates" && <Estimates colors={colors} ink={ink} surface={surface} />}
    </svg>
  );
}
