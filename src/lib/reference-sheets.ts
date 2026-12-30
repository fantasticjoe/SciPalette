import type { FigureNote } from "./figure-notes";
import type { Scenario } from "./research";
import type { PaletteCategory } from "./types";
import { secondSheets } from "./reference-sheets-02";

export interface ReferenceSheet extends Pick<FigureNote, "title" | "author" | "noteId"> {
  sets: {
    name: string;
    scenario: Exclude<Scenario, "all">;
    category: Exclude<PaletteCategory, "heatmap">;
    position: string;
    colors: string[];
  }[];
}

// Transcribe the HEX labels in the order printed. Names and research uses are editorial.
// Keep only the public note ID. No session parameters, copied artwork or tracking links.
const firstSheets: ReferenceSheet[] = [
  {
    title: "Nature原刊2–20 色卡，SCI图无惧配色！！",
    author: "zdsing",
    noteId: "6adc31050000000033030467",
    sets: [
      { name: "Lake and copper", scenario: "clinical", category: "categorical", position: "Image 1 · 2 groups · 1",
        colors: ["#0F91C0", "#E17425"] },
      { name: "Cobalt and red", scenario: "survival", category: "categorical", position: "Image 1 · 2 groups · 3",
        colors: ["#347DB3", "#CD3D3C"] },
      { name: "Cyan and berry", scenario: "time-series", category: "categorical", position: "Image 1 · 2 groups · 4",
        colors: ["#13A1BA", "#BF2D65"] },
      { name: "Leaf and straw", scenario: "imaging", category: "categorical", position: "Image 1 · 2 groups · 5",
        colors: ["#7BB87C", "#EECB81"] },
      { name: "Clay and linen", scenario: "imaging", category: "categorical", position: "Image 1 · 2 groups · 6",
        colors: ["#C47868", "#E8CFAB"] },
      { name: "Orchid and green", scenario: "imaging", category: "categorical", position: "Image 1 · 2 groups · 7",
        colors: ["#53B048", "#905C9D"] },
      { name: "Teal and plum", scenario: "survival", category: "categorical", position: "Image 1 · 2 groups · 8",
        colors: ["#3D8F8F", "#744171"] },
      { name: "Apricot trio", scenario: "clinical", category: "categorical", position: "Image 1 · 3 groups · 1",
        colors: ["#629DC4", "#EC9D62", "#DA6965"] },
      { name: "Lagoon trio", scenario: "single-cell", category: "categorical", position: "Image 1 · 3 groups · 2",
        colors: ["#E7EEB0", "#7BC5B4", "#2D79AD"] },
      { name: "Violet and ochre", scenario: "differential", category: "categorical", position: "Image 1 · 3 groups · 3",
        colors: ["#7764A4", "#BF983B", "#BE4547"] },
      { name: "Estuary", scenario: "environment", category: "categorical", position: "Image 1 · 4 groups · 1",
        colors: ["#E7DC49", "#DE9B13", "#57ABDC", "#0F976F"] },
      { name: "Coast and sun", scenario: "time-series", category: "categorical", position: "Image 1 · 4 groups · 2",
        colors: ["#0C6CA7", "#57ABDC", "#EBC120", "#CB5D17"] },
      { name: "Hibiscus", scenario: "single-cell", category: "categorical", position: "Image 1 · 4 groups · 3",
        colors: ["#CB5D17", "#C274A0", "#0B6DA7", "#EFDB33"] },
      { name: "Harbor", scenario: "single-cell", category: "categorical", position: "Image 1 · 5 groups · 3",
        colors: ["#80C7DC", "#2F7592", "#8AB65A", "#F1AE4E", "#BFA1C8"] },
      { name: "Iris", scenario: "expression", category: "sequential", position: "Image 1 · Purple scale",
        colors: ["#D0CFE6", "#9688BC", "#7969AD", "#534097"] },
      { name: "Glacier", scenario: "spatial", category: "sequential", position: "Image 1 · Blue scale",
        colors: ["#B7E1F5", "#87BEDF", "#4D91C1", "#136FA8"] },
    ],
  },
  {
    title: "给自己囤一些科研论文配色",
    author: "momo",
    noteId: "6ab7812f000000000a01e7a7",
    sets: [
      { name: "Evening light", scenario: "environment", category: "sequential", position: "Image 1 · Generic Gradient",
        colors: ["#845EC2", "#D65DB1", "#FF6F91", "#FF9671", "#FFC75F", "#F9F871"] },
      { name: "Lilac and jade", scenario: "single-cell", category: "categorical", position: "Image 1 · Spot Palette",
        colors: ["#845EC2", "#B39CD0", "#FBEAFF", "#00C9A7"] },
    ],
  },
  {
    title: "科研配色方案、清晰多类联型、科研配色方案",
    author: "一名埋头苦干的博士僧",
    noteId: "6a570ec30000000021015fe8",
    sets: [
      { name: "Spectral", scenario: "environment", category: "diverging", position: "Image 1 · ColorBrewer Spectral",
        colors: ["#D53E4F", "#F46D43", "#FDAE61", "#FEE08B", "#E6F598", "#ABDDA4", "#66C2A5", "#3288BD"] },
    ],
  },
  {
    title: "科研配色方案，你中意哪一种？",
    author: "一名埋头苦干的博士僧",
    noteId: "6ad0556d00000000140030a2",
    sets: [
      { name: "Porcelain and brick", scenario: "association", category: "diverging", position: "Image 1",
        colors: ["#2267B0", "#6BAED6", "#C6E0EF", "#F8E1D5", "#F1996B", "#B7182B"] },
    ],
  },
  {
    title: "配色｜科研人必备的配色方案🎨",
    author: "一名埋头苦干的博士僧",
    noteId: "6a98f5000000000011033479",
    sets: [
      { name: "Apricot and ink", scenario: "differential", category: "diverging", position: "Image 1",
        colors: ["#F26A1D", "#F7B891", "#FFF3E6", "#DCE6F2", "#6EA6D6", "#1E5FA8"] },
    ],
  },
  {
    title: "科研配色方案、清晰多类联型、科研配色方案",
    author: "一名埋头苦干的博士僧",
    noteId: "6a4f2a6a000000001503dfe9",
    sets: [
      { name: "Garnet and indigo", scenario: "association", category: "diverging", position: "Image 1",
        colors: ["#6A0624", "#B80824", "#D71C2C", "#FEAB88", "#FDD2BC", "#C7E0ED", "#6FAFD2", "#327DB7", "#134B87", "#053061"] },
    ],
  },
  {
    title: "跟着SCI学配色【第二期】",
    author: "饺子同学",
    noteId: "6af3cff1000000001b01d0f6",
    sets: [
      { name: "Jade and violet", scenario: "spatial", category: "diverging", position: "Image 1",
        colors: ["#0B6E6E", "#2E9AA6", "#7CC8C7", "#B9E4C9", "#D8EFBA", "#C6B6E9", "#A785D6", "#7A5FB3"] },
    ],
  },
  {
    title: "科研人专属配色方案丨SCI绘图/PPT全适配",
    author: "禄途",
    noteId: "6b06fea5000000002a018f6c",
    sets: [
      { name: "Sienna", scenario: "environment", category: "sequential", position: "Image 4 · Row 1",
        colors: ["#983803", "#A85A3B", "#B77A63", "#C69A89", "#D5B9AE", "#E7D7D1"] },
      { name: "Bronze", scenario: "expression", category: "sequential", position: "Image 1 · Row 2",
        colors: ["#8B5A0B", "#A07236", "#AF8B61", "#BFA587", "#D0BFAB", "#E3D9CD"] },
      { name: "Lichen", scenario: "spatial", category: "sequential", position: "Image 1 · Row 3",
        colors: ["#6C5906", "#827236", "#988B5D", "#AFA582", "#C7C0A5", "#E1DBC6"] },
      { name: "Rosewood", scenario: "expression", category: "sequential", position: "Image 1 · Row 4",
        colors: ["#8C395F", "#A35C79", "#B97D94", "#CF9FB1", "#E6C1CE", "#FFE2EC"] },
      { name: "Meadow", scenario: "spatial", category: "sequential", position: "Image 1 · Row 5",
        colors: ["#4E7409", "#6B8B43", "#8AA36F", "#A9BB96", "#C7D5B9", "#E4F0D7"] },
      { name: "Sea glass", scenario: "time-series", category: "sequential", position: "Image 1 · Row 6",
        colors: ["#117478", "#278C90", "#639FA1", "#8DB3B4", "#B0C8C8", "#CCDFE0"] },
      { name: "Fjord", scenario: "imaging", category: "sequential", position: "Image 1 · Row 7",
        colors: ["#0B6387", "#437D9C", "#6D98B1", "#93B4C7", "#B6D1E1", "#D6F0FF"] },
      { name: "Slate", scenario: "expression", category: "sequential", position: "Image 1 · Row 8",
        colors: ["#48649F", "#657CA9", "#8293B4", "#9FABC2", "#BAC2D2", "#D4DBE8"] },
      { name: "Heather", scenario: "association", category: "sequential", position: "Image 1 · Row 9",
        colors: ["#705896", "#8674A7", "#9F91B9", "#B8ADCD", "#D3CAE4", "#EEE7FF"] },
      { name: "Olive", scenario: "environment", category: "sequential", position: "Image 5 · Row 2",
        colors: ["#50631A", "#6A7948", "#84906D", "#9FA78F", "#BAC0B0", "#D5DACD"] },
      { name: "Seagrass", scenario: "spatial", category: "sequential", position: "Image 5 · Row 4",
        colors: ["#076A5A", "#048874", "#43A38F", "#75BDAC", "#A0D7C9", "#C6F3E7"] },
      { name: "Dusty rose", scenario: "expression", category: "sequential", position: "Image 6 · Row 3",
        colors: ["#8E546E", "#9B6F82", "#A98996", "#B8A3AB", "#C9BCC1", "#DDD5D8"] },
      { name: "Wisteria", scenario: "association", category: "sequential", position: "Image 6 · Row 4",
        colors: ["#716182", "#897C97", "#A297AD", "#BCB4C4", "#D6D1DC", "#F2EEF6"] },
      { name: "Wheat", scenario: "time-series", category: "sequential", position: "Image 6 · Row 5",
        colors: ["#826429", "#997E4E", "#B09970", "#C9B592", "#E3D1B3", "#FEEED3"] },
      { name: "Marine", scenario: "association", category: "sequential", position: "Image 7 · Row 1",
        colors: ["#00487E", "#306594", "#5581AB", "#789EC4", "#9BBCDE", "#BCDBFB"] },
      { name: "Juniper", scenario: "expression", category: "sequential", position: "Image 7 · Row 2",
        colors: ["#015439", "#0A7452", "#449170", "#71AE92", "#9ACCB4", "#BFECD6"] },
      { name: "Mulberry", scenario: "imaging", category: "sequential", position: "Image 7 · Row 4",
        colors: ["#551E68", "#704281", "#8B659B", "#A887B5", "#C6AAD1", "#E6CDF1"] },
    ],
  },
  {
    title: "原来高级的科研配色，都是这样搭的！",
    author: "Sunny师姐",
    noteId: "6b30d46e0000000004019f6e",
    sets: [
      { name: "Shallows", scenario: "environment", category: "sequential", position: "Image 1 · Set 6",
        colors: ["#2E86AB", "#4DB6AC", "#A8D5BA", "#DFF2E6", "#F6F8ED"] },
      { name: "Brick and navy", scenario: "differential", category: "diverging", position: "Image 1 · Set 7",
        colors: ["#2D3A67", "#7A99B8", "#E3D7C5", "#D18A6C", "#A23B3B"] },
      { name: "Graphite", scenario: "association", category: "sequential", position: "Image 1 · Set 8",
        colors: ["#3B3F4A", "#6B7280", "#9CA3AF", "#D1D5DB", "#ECEFF4"] },
      { name: "Delphinium", scenario: "expression", category: "sequential", position: "Image 1 · Set 10",
        colors: ["#1B2A5B", "#3B5BA9", "#6E7CC3", "#B7A8E0", "#E3DDF5"] },
      { name: "Graphite and gold", scenario: "time-series", category: "sequential", position: "Image 1 · Set 12",
        colors: ["#1A1A1A", "#4D4D4D", "#9E9E9E", "#D4AF37", "#F6E6BF"] },
    ],
  },
  {
    title: "科研绘图双色渐变｜第2弹！5组SCI友好配色✨",
    author: "一期一绘",
    noteId: "6abc5a7f0000000018004e40",
    sets: [
      { name: "Ice and berry", scenario: "survival", category: "categorical", position: "Image 1",
        colors: ["#A7D5E5", "#B7326B"] },
    ],
  },
  {
    title: "明亮大气不过时！顶刊配色直接用~",
    author: "花本兰",
    noteId: "6a59fe0c0000000001031b5d",
    sets: [
      { name: "Blue to vermilion", scenario: "single-cell", category: "diverging", position: "Image 1",
        colors: ["#5271AE", "#70ACDE", "#F5CC7D", "#FFA660", "#D85B59"] },
    ],
  },
  {
    title: "发C刊：科研配色方案！",
    author: "一名埋头苦干的博士僧",
    noteId: "6ad9980d000000002403b573",
    sets: [
      { name: "Ocean to tangerine", scenario: "environment", category: "diverging", position: "Image 1",
        colors: ["#497AB7", "#7EB6D5", "#BDE2ED", "#F0FAD9", "#FEEAA1", "#FCB567", "#F27144"] },
    ],
  },
  {
    title: "跟着顶刊学配色 | 双色篇",
    author: "—Liu—",
    noteId: "6a98eefc000000002502f991",
    sets: [
      { name: "River and pine", scenario: "time-series", category: "categorical", position: "Image 1",
        colors: ["#0373B0", "#008A36"] },
    ],
  },
  {
    title: "顶刊配色，高级感信手拈来",
    author: "医运亨通Dr.*",
    noteId: "6a6995a3000000000402b252",
    sets: [
      { name: "Blush and cornflower", scenario: "clinical", category: "categorical", position: "Image 1",
        colors: ["#AFC7E8", "#70A5D9", "#F9BEB9", "#F0868C", "#BC6356"] },
    ],
  },
];

export const referenceSheets = [
  ...firstSheets.map(sheet => ({ ...sheet, batch: 1, origin: "research" as const })),
  ...secondSheets.map(sheet => ({ ...sheet, batch: 2 })),
];
