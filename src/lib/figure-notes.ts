import type { Palette } from "./types";

export interface FigureNote {
  key: string;
  label: string;
  author: string;
  title: string;
  noteId: string;
  paper?: { journal: string; doi: string };
  samples: string[];
  continuous?: boolean;
  observation: string;
  guidance: string;
}

// Selected color labels printed on each cover. Only the SciPalette designs enter the library.
// Keep the public note ID here, never a session URL, CDN image or sharing token.
export const figureNotes: FigureNote[] = [
  {
    key: "water-trio",
    label: "Three colors for one study",
    author: "自由巯基-",
    title: "告别红绿灯配色❗️双一区三色方案～",
    noteId: "69c26d900000000022000339",
    paper: { journal: "Water Research", doi: "10.1016/j.watres.2026.125775" },
    samples: ["#4683B4", "#67B3AD", "#F3AF44"],
    observation: "The same blue, teal and gold identify groups in several panels. We deepened the trio for small marks and reordered its hues to show increasing concentration.",
    guidance: "蓝、青、黄在多个面板中保持相同组序。画小点或窄柱时加深颜色，画浓度分布时改用明度单向变化的色阶。",
  },
  {
    key: "cortex-families",
    label: "Families and subtypes",
    author: "科研绘图酱",
    title: "Nature文章中单细胞聚类分群图可视化配色",
    noteId: "68d128b2000000001300b695",
    paper: { journal: "Nature", doi: "10.1038/s41586-025-09435-8" },
    samples: ["#BC2426", "#D64B23", "#2573B4", "#035830"],
    observation: "The embedding groups related clusters by hue. We paired light and dark tones for subtypes, then used separate hues for regions without a hierarchy.",
    guidance: "同一谱系内用相近色相、不同明度区分亚群。组织分区没有上下级关系时，改用不同色相并直接标记区域。",
  },
  {
    key: "polar-scale",
    continuous: true,
    label: "A clear zero point",
    author: "slandarer",
    title: "分享几组科研论文 colormap 颜色表",
    noteId: "6b0fe3a9000000002c022bce",
    paper: { journal: "Nature", doi: "10.1038/s41586-024-08368-y" },
    samples: ["#802E80", "#4D99BF", "#E0ECF3", "#FBE5D8", "#D05548", "#991A26"],
    observation: "The post moves from violet through pale blues and peaches to red. We centered a nine-step scale on neutral gray and kept just three classes for a volcano plot.",
    guidance: "冷暖两侧用近似的明度范围，零点放在第 5 格。火山图只保留下降、未同时达到两项阈值和上升三类。",
  },
  {
    key: "mint-blue",
    label: "Mint and blue on two surfaces",
    author: "花本兰",
    title: "Nature顶刊配色灵感🌷",
    noteId: "6a4dd901000000002103ddc8",
    samples: ["#3D9F3C", "#9ED17B", "#367DB0", "#9DC7DD"],
    observation: "The cover pairs pale and deep greens with blues. We darkened the pale pair for dots on white and kept bright outlines for a separate charcoal view.",
    guidance: "浅绿和浅蓝用于白底小点时容易变淡。白底版加深两种浅色，深灰底版用较亮的轮廓区分通道。",
  },
  {
    key: "blush-blue",
    label: "Soft fills, distinct lines",
    author: "一只灯泡君",
    title: "科研绘图｜顶刊配图配色分享 119",
    noteId: "687105d10000000012015ce9",
    samples: ["#F3C3C3", "#C3DAE8", "#D6D7D6", "#EBB97B", "#536DAE"],
    observation: "Pink and blue recur across several charts. We widened their lightness gap for two groups, then added ochre and plum with different line patterns for four trajectories.",
    guidance: "粉蓝两组拉开明度后，更适合灰度输出。扩展到四条随访曲线时，加入赭黄与梅紫，并用线型区分交叉的曲线。",
  },
];

export function figureNoteFor(palette: Pick<Palette, "tags">) {
  if (!palette.tags.includes("figure-notes")) return undefined;
  return figureNotes.find(note => palette.tags.includes(note.key));
}

export function noteReference(note: Pick<FigureNote, "title" | "author" | "noteId" | "paper">) {
  return {
    title: note.title,
    author: note.author,
    url: `https://www.xiaohongshu.com/explore/${note.noteId}`,
    doi: note.paper?.doi,
  };
}
