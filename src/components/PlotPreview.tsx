import * as d3 from "d3";
import type { Palette, PlotType } from "../lib/types";
import { primaryResearchUse } from "../lib/research";
import { StudyPreview, studyLabels } from "./StudyPreview";

export type PreviewType = PlotType | "survival" | keyof typeof studyLabels;

export const previewLabels: Record<PreviewType, string> = {
  ...studyLabels,
  bar: "Bar plot",
  line: "Line plot",
  scatter: "Scatter plot",
  umap: "UMAP",
  heatmap: "Heatmap",
  volcano: "Volcano plot",
  boxplot: "Box plot",
  survival: "Survival curves",
};

function isStudy(tags: Palette["tags"]) {
  return tags.includes("figure-studies") || tags.includes("muted-journals") || tags.includes("figure-notes");
}

export function previewTypesFor(palette: Pick<Palette, "tags" | "recommendedFor">): PreviewType[] {
  const types: PreviewType[] = palette.recommendedFor.map(type =>
    type === "line" && palette.tags.includes("survival") ? "survival" : type
  );
  if (isStudy(palette.tags)) {
    if (palette.tags.includes("spatial") && types.includes("umap")) types.unshift("section");
    if (palette.tags.includes("channels")) types.unshift("channels");
    if (palette.tags.includes("models")) types.unshift("estimates");
  }
  return types;
}

export function previewPaletteFor(palette: Palette) {
  const { colors, background, tags } = palette;
  return { colors, background, study: isStudy(tags) ? primaryResearchUse(palette) : undefined };
}

interface PlotPreviewProps {
  palette: Pick<Palette, "colors" | "background"> & { study?: ReturnType<typeof primaryResearchUse> };
  type: PreviewType;
  colors?: string[];
}

type Point = {
  x: number;
  y: number;
};

const WIDTH = 400;
const HEIGHT = 200;
const MARGIN = { top: 22, right: 32, bottom: 38, left: 44 };
const PLOT_WIDTH = WIDTH - MARGIN.left - MARGIN.right;
const PLOT_HEIGHT = HEIGHT - MARGIN.top - MARGIN.bottom;
const AXIS_COLOR = "#616161";
const GRID_COLOR = "rgb(0 0 0 / 0.18)";
const patterns = [undefined, "7 4", "2 3", "9 3 2 3"];
const clusterCenters = [
  [-1.65, 0.62], [-1.4, -0.68], [-0.53, 0.14], [0.24, 0.93], [0.53, -0.62],
  [1.57, 0.13], [-0.51, -0.96], [1.58, 1.12], [1.72, -0.98],
];

function seededRandom(seed: number) {
  let t = (seed + 0x6d2b79f5) | 0;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

interface FrameProps {
  children: React.ReactNode;
  xLabel: string;
  yLabel: string;
  dark: boolean;
  grid?: boolean;
  plotWidth?: number;
}

function PlotFrame({ children, xLabel, yLabel, dark, grid = true, plotWidth = PLOT_WIDTH }: FrameProps) {
  return (
    <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img" aria-label={`${xLabel} by ${yLabel} preview`} className="h-auto w-full">
      <rect x="0" y="0" width={WIDTH} height={HEIGHT} fill={dark ? "#171717" : "#fff"} />
      <g transform={`translate(${MARGIN.left} ${MARGIN.top})`}>
        <line x1="0" y1={PLOT_HEIGHT} x2={plotWidth} y2={PLOT_HEIGHT} stroke={dark ? "#ededed" : AXIS_COLOR} strokeOpacity="0.62" />
        <line x1="0" y1="0" x2="0" y2={PLOT_HEIGHT} stroke={dark ? "#ededed" : AXIS_COLOR} strokeOpacity="0.62" />
        {grid && [0, 0.25, 0.5, 0.75, 1].map((tick) => (
          <line key={tick} x1="0" x2={plotWidth} y1={PLOT_HEIGHT - tick * PLOT_HEIGHT} y2={PLOT_HEIGHT - tick * PLOT_HEIGHT} stroke={dark ? "rgb(255 255 255 / 0.18)" : GRID_COLOR} />
        ))}
        {children}
      </g>
      <text x={MARGIN.left + plotWidth / 2} y={189} fill={dark ? "#ededed" : AXIS_COLOR} fontSize="10" fontWeight="700" textAnchor="middle">
        {xLabel}
      </text>
      <text x="15" y={MARGIN.top + PLOT_HEIGHT / 2} fill={dark ? "#ededed" : AXIS_COLOR} fontSize="10" fontWeight="700" textAnchor="middle" transform={`rotate(-90 15 ${MARGIN.top + PLOT_HEIGHT / 2})`}>
        {yLabel}
      </text>
    </svg>
  );
}

export function PlotPreview({ palette, type, colors: previewColors }: PlotPreviewProps) {
  const colors = previewColors ?? palette.colors;

  const dark = palette.background === "dark";
  const ink = dark ? "#ededed" : AXIS_COLOR;
  // These studies were screened at full opacity on the stated surface.
  const { study } = palette;

  if (type === "section" || type === "channels" || type === "estimates") {
    return <StudyPreview type={type} colors={colors} dark={dark} />;
  }

  if (type === "survival") {
    // Reserve space outside the grid for labels at the ends of the curves.
    const plotWidth = PLOT_WIDTH - 55;
    const step = d3.line<Point>()
      .x(point => point.x * plotWidth / 12)
      .y(point => (1 - point.y) * PLOT_HEIGHT)
      .curve(d3.curveStepAfter);

    return (
      <PlotFrame dark={dark} xLabel="Follow-up (months)" yLabel="Survival probability" plotWidth={plotWidth}>
        {[0, 3, 6, 9, 12].map(tick => (
          <text key={tick} x={tick * plotWidth / 12} y={PLOT_HEIGHT + 12} fontSize="10" fill={ink} textAnchor="middle">{tick}</text>
        ))}
        {[0, 0.5, 1].map(tick => (
          <text key={tick} x="-5" y={(1 - tick) * PLOT_HEIGHT + 3} fontSize="10" fill={ink} textAnchor="end">{tick}</text>
        ))}
        {colors.slice(0, patterns.length).map((color, group) => {
          // Illustrative step functions with staggered event times and a final plateau.
          const drop = 0.25 + group * 0.2;
          const points = Array.from({ length: 9 }, (_, i) => ({
            x: i === 0 ? 0 : i * 1.35 + 0.65 - group * 0.19,
            y: 1 - drop * (i / 8),
          }));
          points.push({ x: 12, y: 1 - drop });
          return (
            <g key={group}>
              <path d={step(points) ?? undefined} fill="none" stroke={color} strokeDasharray={patterns[group]} strokeWidth="2.6" />
              <text x={plotWidth + 7} y={drop * PLOT_HEIGHT + 4} fill={ink} fontSize="11">
                {`Group ${String.fromCharCode(65 + group)}`}
              </text>
            </g>
          );
        })}
      </PlotFrame>
    );
  }

  if (type === "boxplot") {
    const groups = colors.slice(0, 6);
    return (
      <PlotFrame dark={dark} xLabel="Groups" yLabel="Value">
        {groups.map((color, i) => {
          const x = Math.round((i + 0.5) * PLOT_WIDTH / groups.length);
          const y = Math.round(44 + seededRandom(i * 29) * 52);
          const median = Math.round(seededRandom(i * 13) * 12) - 6;
          return (
            <g key={i} transform={`translate(${x} ${y})`}>
              <path d="M-7,-38H7M0,-38V-19M0,19V38M-7,38H7" stroke={ink} fill="none" />
              <rect x="-15" y="-19" width="30" height="38" fill={color} stroke={ink} />
              <path d={`M-15,${median}H15`} stroke={dark ? "#171717" : "#fff"} strokeWidth="3" />
              <path d={`M-15,${median}H15`} stroke={ink} strokeWidth="1.5" />
            </g>
          );
        })}
      </PlotFrame>
    );
  }

  if (type === "bar") {
    const barData = colors.slice(0, 6).map((color, index) => ({ key: `G${index + 1}`, color, value: 0.35 + seededRandom(index * 17) * 0.58 }));
    const x = d3.scaleBand<string>().domain(barData.map((item) => item.key)).range([0, PLOT_WIDTH]).padding(0.28);
    const y = d3.scaleLinear().domain([0, 1]).range([PLOT_HEIGHT, 0]);

    return (
      <PlotFrame dark={dark} xLabel="Groups" yLabel={study ? "Value" : "Expression"}>
        {barData.map((item) => (
          <rect key={item.key} x={x(item.key)} y={y(item.value)} width={x.bandwidth()} height={PLOT_HEIGHT - y(item.value)} fill={item.color} fillOpacity={study ? undefined : 0.9} />
        ))}
      </PlotFrame>
    );
  }

  if (type === "line") {
    const lineSeries = colors.slice(0, 4).map((color, seriesIndex) => ({
      color,
      points: Array.from({ length: 9 }, (_, index) => ({
        x: index,
        y: 0.48 + Math.sin(index * 0.72 + seriesIndex * 0.9) * 0.2 + seriesIndex * 0.08,
      })),
    }));
    const x = d3.scaleLinear().domain([0, 8]).range([0, PLOT_WIDTH]);
    const y = d3.scaleLinear().domain([0.08, 1.05]).range([PLOT_HEIGHT, 0]);
    const line = d3.line<Point>().x((point) => x(point.x)).y((point) => y(point.y)).curve(d3.curveMonotoneX);
    const area = d3.area<Point>().x((point) => x(point.x)).y0(PLOT_HEIGHT).y1((point) => y(point.y)).curve(d3.curveMonotoneX);

    return (
      <PlotFrame dark={dark} xLabel="Time" yLabel="Value">
        {lineSeries.map((series, index) => (
          <g key={index}>
            {!study && index === 0 && <path d={area(series.points) ?? undefined} fill={series.color} fillOpacity="0.12" />}
            <path d={line(series.points) ?? undefined} fill="none" stroke={series.color} strokeDasharray={study ? patterns[index] : undefined} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        ))}
      </PlotFrame>
    );
  }

  if (type === "scatter") {
    const scatterData = colors.slice(0, 5).flatMap((color, groupIndex) =>
      Array.from({ length: 18 }, (_, pointIndex) => ({
        color,
        x: groupIndex + 0.5 + (seededRandom(groupIndex * 101 + pointIndex * 11) - 0.5) * 0.62,
        y: 0.18 + groupIndex * 0.14 + seededRandom(groupIndex * 149 + pointIndex * 7) * 0.42,
      }))
    );
    const x = d3.scaleLinear().domain([0, Math.min(5, colors.length)]).range([0, PLOT_WIDTH]);
    const y = d3.scaleLinear().domain([0, 1.1]).range([PLOT_HEIGHT, 0]);

    return (
      <PlotFrame dark={dark} xLabel={study ? "Group" : "PC1"} yLabel={study ? "Value" : "PC2"}>
        {scatterData.map((point, index) => (
          <circle key={index} cx={x(point.x).toFixed(1)} cy={y(point.y).toFixed(1)} r="3.2" fill={point.color} fillOpacity={study ? undefined : 0.68} />
        ))}
      </PlotFrame>
    );
  }

  if (type === "umap") {
    const pointsPerGroup = Math.min(22, Math.ceil(280 / colors.length));
    const columns = Math.min(colors.length, Math.ceil(Math.sqrt(colors.length * 2)));
    const labeled = study && colors.length <= clusterCenters.length;
    const umapData = colors.flatMap((color, clusterIndex) => {
      const [centerX, centerY] = labeled ? clusterCenters[clusterIndex] : [
        (clusterIndex % columns) * 1.05 + (seededRandom(clusterIndex * 29) - 0.5) * 0.22,
        Math.floor(clusterIndex / columns) * 0.86 + (seededRandom(clusterIndex * 41 + 3) - 0.5) * 0.22,
      ];

      return Array.from({ length: pointsPerGroup }, (_, pointIndex) => {
        const angle = seededRandom(clusterIndex * 1000 + pointIndex * 17) * Math.PI * 2;
        const radius = seededRandom(clusterIndex * 1000 + pointIndex * 31 + 2) * (labeled ? 0.20 : 0.32) + (labeled ? 0.14 : 0);
        return {
          color,
          x: centerX + Math.cos(angle) * radius,
          y: centerY + Math.sin(angle) * radius,
        };
      });
    });
    const xExtent = d3.extent(umapData, (point) => point.x) as [number, number];
    const yExtent = d3.extent(umapData, (point) => point.y) as [number, number];
    const x = d3.scaleLinear().domain(xExtent).nice().range([0, PLOT_WIDTH]);
    const y = d3.scaleLinear().domain(yExtent).nice().range([PLOT_HEIGHT, 0]);

    return (
      <PlotFrame dark={dark} xLabel="UMAP 1" yLabel="UMAP 2" grid={!labeled}>
        {umapData.map((point, index) => (
          <circle key={index} cx={x(point.x).toFixed(1)} cy={y(point.y).toFixed(1)} r="2.4" fill={point.color} fillOpacity={study ? undefined : 0.75} />
        ))}
        {labeled && clusterCenters.slice(0, colors.length).map(([cx, cy], i) => (
          <text key={i} data-cluster-label="" x={x(cx)} y={y(cy) + 4} fontWeight="600" textAnchor="middle" fontSize="11"
            fill={ink} stroke={dark ? "#171717" : "#fff"} strokeWidth="3" paintOrder="stroke">
            {String.fromCharCode(65 + i)}
          </text>
        ))}
      </PlotFrame>
    );
  }

  if (type === "heatmap") {
    const heatmapData = Array.from({ length: 8 }, (_, row) =>
      Array.from({ length: 10 }, (_, column) => ({
        row,
        column,
        value: (Math.sin(row * 0.85) + Math.cos(column * 0.65) + 2) / 4,
      }))
    ).flat();
    const x = d3.scaleBand<number>().domain(d3.range(10)).range([0, PLOT_WIDTH]).padding(0.04);
    const y = d3.scaleBand<number>().domain(d3.range(8)).range([0, PLOT_HEIGHT]).padding(0.04);
    const color = d3.scaleQuantize<string>().domain([0, 1]).range(colors);
    const axes = study === "association" ? ["Predictor", "Outcome"]
      : study === "differential" ? ["Contrast", "Feature"]
      : study && study !== "expression" ? ["Column", "Row"] : ["Samples", "Genes"];

    return (
      <PlotFrame dark={dark} xLabel={axes[0]} yLabel={axes[1]} grid={false}>
        {heatmapData.map((cell) => (
          <rect
            key={`${cell.row}-${cell.column}`}
            x={x(cell.column)?.toFixed(2)}
            y={y(cell.row)?.toFixed(2)}
            width={x.bandwidth().toFixed(2)}
            height={y.bandwidth().toFixed(2)}
            fill={color(cell.value)}
            fillOpacity={study ? undefined : 0.92}
          />
        ))}
      </PlotFrame>
    );
  }

  if (type === "volcano") {
    const volcanoData = Array.from({ length: 180 }, (_, index) => {
      const x = (seededRandom(index * 73) + seededRandom(index * 31 + 2) - 1) * 2.9;
      const y = Math.abs(x) * (0.32 + seededRandom(index * 137 + 1) * 1.12) + 0.55 * seededRandom(index * 17 + 4);
      return { x, y };
    });
    const x = d3.scaleLinear().domain([-3, 3]).range([0, PLOT_WIDTH]);
    const y = d3.scaleLinear().domain([0, 4.8]).range([PLOT_HEIGHT, 0]);
    const upColor = colors[colors.length - 1] || "#E64B35";
    const downColor = colors[0] || "#4DBBD5";
    const nsColor = colors[Math.floor(colors.length / 2)] || "#999999";

    return (
      <PlotFrame dark={dark} xLabel="log₂ fold change" yLabel="−log₁₀ p-value" grid={false}>
        <path data-cutoffs="" d={`M${x(-1)} 0V${PLOT_HEIGHT} M${x(1)} 0V${PLOT_HEIGHT} M0 ${y(1.3)}H${PLOT_WIDTH}`}
          fill="none" stroke={ink} strokeOpacity="0.6" strokeDasharray="4 4" />
        <text x={x(-2)} y="10" fill={ink} fontSize="11" textAnchor="middle">Lower</text>
        <text x={x(2)} y="10" fill={ink} fontSize="11" textAnchor="middle">Higher</text>
        {volcanoData.map((point, index) => {
          const significant = Math.abs(point.x) > 1 && point.y > 1.3;
          const fill = significant ? (point.x > 0 ? upColor : downColor) : nsColor;
          return <circle key={index} cx={x(point.x).toFixed(1)} cy={y(point.y).toFixed(1)} r="2.4" fill={fill} fillOpacity={study ? undefined : significant ? 0.72 : 0.46} />;
        })}
      </PlotFrame>
    );
  }

  return null;
}
