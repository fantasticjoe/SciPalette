import type { Scenario } from "./research";

interface Paper {
  title: string;
  author: string;
  journal: string;
  year: number;
  doi: string;
  pmcid: string;
  sets: {
    name: string;
    scenario: Exclude<Scenario, "all">;
    position: string;
    page: number;
    umap: boolean;
    colors: string[];
  }[];
}

// Opaque vector keys from the cited PMC PDFs, rounded to 8-bit sRGB in legend order.
// Pages are 1-based PDF indices. UMAP marks the published plot, independent of our suggested use.
const papers: Paper[] = [
  {
    title: "An integrated single-cell reference atlas of the human endometrium",
    author: "Marečková et al.", journal: "Nature Genetics", year: 2024,
    doi: "10.1038/s41588-024-01873-w", pmcid: "PMC11387200",
    sets: [
      {
        name: "Endometrial cell states", scenario: "single-cell", umap: true,
        position: "Fig. 1c", page: 3,
        colors: [
          "#196C95", "#538CA9", "#7ACAF1", "#69C9CB", "#4CADE1", "#88C584", "#459964", "#38793A",
          "#355731", "#ACB735", "#CBDD57", "#FCF09C", "#FDDD2C", "#7771B4", "#D0C3E0", "#D1D3D4",
          "#9C928A", "#9C756F", "#CBAA6D", "#FCBA27", "#DF9F26", "#F36B29", "#F7932A", "#EB7E65",
          "#EF698A", "#EF96B2", "#C483B9", "#7C4B42", "#5556A5", "#DCDDDE", "#A4A7A8", "#FEE4CC",
          "#E1B99F", "#FAB88E", "#C3E3D0", "#ACC2B7",
        ],
      },
      {
        name: "Endometrial lineages", scenario: "single-cell", umap: false,
        position: "Fig. 1e", page: 3,
        colors: ["#FEDDC1", "#2498D5", "#BBE1CE", "#D4A1CA"],
      },
      {
        name: "Hormonal treatment", scenario: "single-cell", umap: true,
        position: "Extended Data Fig. 5a", page: 24,
        colors: ["#D7D8DA", "#632C6F", "#207BB5", "#00B5AE", "#DA3134", "#F0B28F", "#E77936"],
      },
    ],
  },
  {
    title: "An integrated transcriptomic cell atlas of human neural organoids",
    author: "He et al.", journal: "Nature", year: 2024,
    doi: "10.1038/s41586-024-08172-8", pmcid: "PMC11578878",
    sets: [
      {
        name: "Neural classes", scenario: "single-cell", umap: true,
        position: "Fig. 2a · Neural classes", page: 3,
        colors: [
          "#FFB000", "#FE9300", "#FE7600", "#FA5B0B", "#EE4639", "#E23067", "#C93093", "#A544BC",
          "#8158E5", "#726BF4", "#6B7DF9", "#648FFF",
        ],
      },
      {
        name: "Developing brain regions", scenario: "single-cell", umap: true,
        position: "Fig. 2a · Developing brain regions", page: 3,
        colors: [
          "#234861", "#2B3574", "#332288", "#258B5B", "#3DA38B", "#5AB5B5", "#9ECCCE", "#7AC5DD",
          "#C6CC96", "#D18777", "#D9B777", "#C7617B", "#A74194", "#B7518B", "#973174", "#882255",
        ],
      },
      {
        name: "Sequencing platforms", scenario: "single-cell", umap: false,
        position: "Fig. 1b", page: 2,
        colors: [
          "#8966A9", "#4F96CE", "#3EAFC4", "#64BB84", "#F0CA2F", "#B9C325", "#F6AF2D", "#F18628",
          "#E85929", "#DC3838",
        ],
      },
    ],
  },
  {
    title: "An atlas of healthy and injured cell states and niches in the human kidney",
    author: "Lake et al.", journal: "Nature", year: 2023,
    doi: "10.1038/s41586-023-05769-3", pmcid: "PMC10356613",
    sets: [
      {
        name: "Kidney cohorts", scenario: "clinical", umap: false,
        position: "Fig. 3a", page: 5,
        colors: ["#CC5252", "#1F9950", "#9D47B3"],
      },
      {
        name: "Renal states", scenario: "expression", umap: false,
        position: "Fig. 3c", page: 5,
        colors: ["#8EAB9C", "#B3B336", "#C76F67"],
      },
      {
        name: "Repair score", scenario: "survival", umap: false,
        position: "Fig. 6e", page: 8,
        colors: ["#19476F", "#8F353C", "#567636"],
      },
    ],
  },
  {
    title: "Single-cell multiregion dissection of Alzheimer's disease",
    author: "Mathys et al.", journal: "Nature", year: 2024,
    doi: "10.1038/s41586-024-07606-7", pmcid: "PMC11338834",
    sets: [
      {
        name: "Brain cell classes", scenario: "single-cell", umap: true,
        position: "Fig. 1b", page: 2,
        colors: ["#33A02C", "#B2DF8A", "#CAB2D6", "#E31A1C", "#B15928", "#FFA340", "#FED9A6"],
      },
      {
        name: "Brain regions", scenario: "single-cell", umap: true,
        position: "Fig. 1a, c", page: 2,
        colors: ["#8DD3C7", "#80B1D3", "#FDB462", "#FFED6F", "#BEBADA", "#B2DF8A"],
      },
    ],
  },
  {
    title: "A longitudinal single-cell atlas of anti-tumour necrosis factor treatment in inflammatory bowel disease",
    author: "Thomas et al.", journal: "Nature Immunology", year: 2024,
    doi: "10.1038/s41590-024-01994-8", pmcid: "PMC11519010",
    sets: [
      {
        name: "Intestinal compartments", scenario: "single-cell", umap: true,
        position: "Fig. 1c · Intestinal compartments", page: 2,
        colors: [
          "#34BBE6", "#4355DB", "#9F1BFB", "#FF19B9", "#E6261F", "#EB7532", "#F7D038", "#A3E048",
          "#49DA9A",
        ],
      },
      {
        name: "Gut plasma cells", scenario: "single-cell", umap: true,
        position: "Fig. 1c · Gut plasma cells", page: 2,
        colors: ["#FF7F0E", "#279E68", "#D62728", "#AA40FC", "#1F77B4"],
      },
      {
        name: "CD4 T cells", scenario: "single-cell", umap: true,
        position: "Fig. 1c · CD4 T cells", page: 2,
        colors: [
          "#279E68", "#FF7F0E", "#98DF8A", "#8C6D31", "#C5B0D5", "#FF9896", "#AEC7E8", "#C49C94",
          "#AD494A", "#F7B6D2", "#9EDAE5", "#DBDB8D", "#D62728", "#1F77B4", "#8C564B", "#FFBB78",
          "#AA40FC", "#17BECF", "#E377C2", "#B5BD61",
        ],
      },
      {
        name: "Gut cell interactions", scenario: "association", umap: false,
        position: "Fig. 2g", page: 4,
        colors: [
          "#E6194B", "#FF949A", "#940010", "#BF0040", "#3CB44B", "#006D06", "#B1E900", "#8AE6B1",
          "#009F79", "#A7FF74", "#911EB4", "#D994FF", "#6900E9", "#F58231", "#FFCA7F", "#4363D8",
          "#FFE119", "#FFFD7F", "#46F0F0", "#F032E6", "#8A0074", "#FF6ABE", "#FFBFF8",
        ],
      },
    ],
  },
  {
    title: "Organization of the human intestine at single-cell resolution",
    author: "Hickey et al.", journal: "Nature", year: 2023,
    doi: "10.1038/s41586-023-05915-x", pmcid: "PMC10356619",
    sets: [
      {
        name: "Stromal composition", scenario: "spatial", umap: false,
        position: "Fig. 1a", page: 3,
        colors: ["#FF3333", "#878787", "#333333", "#9A9A33", "#E4B3E4", "#339A9A"],
      },
      {
        name: "Immune composition", scenario: "spatial", umap: false,
        position: "Fig. 1b", page: 3,
        colors: [
          "#FFDF33", "#FFFF33", "#FFE9D0", "#B75555", "#33339A", "#A155E8", "#9A9A9A", "#E1B74C",
          "#F39A9A", "#3333FF",
        ],
      },
      {
        name: "Epithelial composition", scenario: "spatial", umap: false,
        position: "Fig. 1c", page: 3,
        colors: [
          "#FF33FF", "#6F339B", "#DBC3A3", "#FFA333", "#9FD8EF", "#FFFF33", "#339A33", "#AED75B",
          "#FFB395",
        ],
      },
      {
        name: "Tissue layers", scenario: "spatial", umap: false,
        position: "Fig. 1h", page: 3,
        colors: ["#A6F1A6", "#FFB733", "#9A9A9A", "#FF3333"],
      },
      {
        name: "Intestinal communities", scenario: "spatial", umap: false,
        position: "Fig. 3c", page: 6,
        colors: [
          "#FFA600", "#008080", "#008000", "#0010FF", "#A52A29", "#FF0BFF", "#FFFF02", "#80027F",
          "#FF0001", "#808080",
        ],
      },
      {
        name: "Intestinal units", scenario: "spatial", umap: false,
        position: "Fig. 3d", page: 6,
        colors: ["#008000", "#FFA600", "#FF0001", "#0010FF"],
      },
    ],
  },
  {
    title: "Molecularly defined and spatially resolved cell atlas of the whole mouse brain",
    author: "Zhang et al.", journal: "Nature", year: 2023,
    doi: "10.1038/s41586-023-06808-9", pmcid: "PMC10719103",
    sets: [
      {
        name: "Mouse brain divisions", scenario: "single-cell", umap: true,
        position: "Fig. 1b", page: 3,
        colors: [
          "#0D9F91", "#A8ECD3", "#33B932", "#97EC93", "#80C0E2", "#B3C0DF", "#F2483B", "#FF909F",
          "#FFA6FF", "#FFC6E2", "#FFFDBC", "#CCCCCC", "#AAAAAA",
        ],
      },
      {
        name: "Spatial modules", scenario: "single-cell", umap: true,
        position: "Fig. 4a, b", page: 7,
        colors: [
          "#008941", "#B79762", "#DA70D6", "#FF4A46", "#7900D7", "#004D43", "#0000A6", "#FFDBE5",
          "#FF8A9A", "#A30059", "#63FFAC", "#F4A460", "#8FB0FF", "#006FA6", "#696969", "#FF00FF",
        ],
      },
    ],
  },
  {
    title: "Multimodal cell atlas of the ageing human skeletal muscle",
    author: "Lai et al.", journal: "Nature", year: 2024,
    doi: "10.1038/s41586-024-07348-6", pmcid: "PMC11062927",
    sets: [
      {
        name: "Muscle cell types", scenario: "single-cell", umap: true,
        position: "Fig. 1b", page: 2,
        colors: [
          "#482E83", "#F7E488", "#9D3533", "#6BBF9F", "#CE3831", "#587A7E", "#A65350", "#B4338B",
          "#1D7A9B", "#43793A", "#8E488F", "#C85F28", "#F29D51", "#E37C7B", "#2D3080",
        ],
      },
    ],
  },
  {
    title: "Single-cell analyses define a continuum of cell state and composition changes in the malignant transformation of polyps to colorectal cancer",
    author: "Becker et al.", journal: "Nature Genetics", year: 2022,
    doi: "10.1038/s41588-022-01088-x", pmcid: "PMC9279149",
    sets: [
      {
        name: "Epithelial identities", scenario: "single-cell", umap: true,
        position: "Fig. 3a, c", page: 5,
        colors: [
          "#D8A767", "#272E6A", "#89C75F", "#90D5E4", "#208A42", "#8A9FD1", "#89288F", "#D24B27",
          "#C06CAB", "#FEE500", "#D51F26", "#F47D2B", "#F37B7D",
        ],
      },
    ],
  },
  {
    title: "Slide-tags enables single-nucleus barcoding for multimodal spatial genomics",
    author: "Russell et al.", journal: "Nature", year: 2024,
    doi: "10.1038/s41586-023-06837-4", pmcid: "PMC10764288",
    sets: [
      {
        name: "Hippocampal nuclei", scenario: "single-cell", umap: true,
        position: "Fig. 1b", page: 3,
        colors: [
          "#DF3F95", "#E2AED0", "#B0CB71", "#FFD202", "#994D42", "#1D9597", "#70C5A5", "#714E9F",
          "#1E5429", "#4996D1",
        ],
      },
      {
        name: "Cortical nuclei", scenario: "single-cell", umap: true,
        position: "Fig. 2b", page: 4,
        colors: ["#BE616B", "#ECCB89", "#306489", "#80A0C0", "#A2BD8B", "#ECD9EA", "#AD8BAD"],
      },
      {
        name: "Cortical layer groups", scenario: "spatial", umap: false,
        position: "Fig. 2f", page: 4,
        colors: [
          "#372851", "#3D3265", "#403C7B", "#3F498D", "#3B5698", "#37649D", "#3672A0", "#347FA3",
          "#348BA5", "#339AAA", "#37A6AB", "#3DB3AC", "#4CBEAB", "#67C3A8",
        ],
      },
      {
        name: "Melanoma atlas", scenario: "single-cell", umap: true,
        position: "Fig. 4b", page: 7,
        colors: [
          "#866D2B", "#CCAA7A", "#848467", "#CC7A88", "#A1CB79", "#539943", "#CEE5B8", "#3E9EB2",
          "#134A9A",
        ],
      },
    ],
  },
  {
    title: "Single-cell spatial immune landscapes of primary and metastatic brain tumours",
    author: "Karimi et al.", journal: "Nature", year: 2023,
    doi: "10.1038/s41586-022-05680-3", pmcid: "PMC9931580",
    sets: [
      {
        name: "Brain tumour cell types", scenario: "imaging", umap: false,
        position: "Fig. 1d", page: 2,
        colors: [
          "#FF2404", "#72FEFB", "#99CAE3", "#882062", "#C636ED", "#0097FF", "#F07403", "#C7FC72",
          "#E1F262", "#BDC752", "#8BAA1B", "#438102", "#E3C89B", "#00B763", "#111324", "#919191",
        ],
      },
      {
        name: "Brain tissue types", scenario: "clinical", umap: false,
        position: "Fig. 1e", page: 2,
        colors: [
          "#CE1356", "#FE8D3C", "#40AB5D", "#05588D", "#FFDB75", "#ADDE8E", "#000000", "#E1C4E9",
          "#BC8ABB",
        ],
      },
    ],
  },
  {
    title: "Spatial and single-nucleus transcriptomic analysis of genetic and sporadic forms of Alzheimer's disease",
    author: "Miyoshi et al.", journal: "Nature Genetics", year: 2024,
    doi: "10.1038/s41588-024-01961-x", pmcid: "PMC11631771",
    sets: [
      {
        name: "Frontal cortex atlas", scenario: "single-cell", umap: true,
        position: "Fig. 1e", page: 2,
        colors: [
          "#FFB5C5", "#EEA2AD", "#FF82AB", "#FF6EB4", "#FF3E96", "#8B2252", "#CD00CD", "#9B30FF",
          "#AB82FF", "#BF3EFF", "#9A32CD", "#F4A460", "#EE9A00", "#FA8072", "#FF8C00", "#ADD8E6",
          "#00BFFF", "#6495ED", "#1E90FF", "#436EEE", "#0000CD", "#FF6A6A", "#CD5555", "#CD9B1D",
          "#FFB90F", "#CDC673", "#FFF68F", "#FFC125", "#EEDD82", "#FFD700",
        ],
      },
    ],
  },
  {
    title: "Single-cell RNA sequencing reveals evolution of immune landscape during glioblastoma progression",
    author: "Yeo et al.", journal: "Nature Immunology", year: 2022,
    doi: "10.1038/s41590-022-01215-0", pmcid: "PMC9174057",
    sets: [
      {
        name: "CD45-positive cells", scenario: "single-cell", umap: true,
        position: "Fig. 1c", page: 2,
        colors: [
          "#E36E68", "#E78137", "#D38E2E", "#B89734", "#929F3B", "#6CA94F", "#30AB5A", "#1CAB59",
          "#00A670", "#00A890", "#00ACB2", "#00B2DB", "#309FD1", "#4E90C4", "#7E81B3", "#9479A8",
          "#AC71A1", "#CC6FA3", "#E86EA1", "#E6658D",
        ],
      },
      {
        name: "Fluorescent clones", scenario: "imaging", umap: false,
        position: "Fig. 2c", page: 4,
        colors: ["#3985C2", "#E7E53B", "#EC3832", "#008A46"],
      },
    ],
  },
  {
    title: "Multi-omics single-cell data integration and regulatory inference with graph-linked embedding",
    author: "Cao et al.", journal: "Nature Biotechnology", year: 2022,
    doi: "10.1038/s41587-022-01284-4", pmcid: "PMC9546775",
    sets: [
      {
        name: "Cortical methylation", scenario: "single-cell", umap: true,
        position: "Fig. 3b", page: 4,
        colors: [
          "#DC2331", "#E58643", "#B57242", "#BE926F", "#CDB69E", "#67433D", "#D379A9", "#82659C",
          "#00B2C4", "#20090A", "#3E707B", "#255FA8", "#376AAF", "#004E26", "#63B35E", "#0A934C",
        ],
      },
    ],
  },
  {
    title: "An organotypic atlas of human vascular cells",
    author: "Barnett et al.", journal: "Nature Medicine", year: 2024,
    doi: "10.1038/s41591-024-03376-x", pmcid: "PMC11645277",
    sets: [
      {
        name: "Vascular families", scenario: "single-cell", umap: true,
        position: "Fig. 1f, g", page: 2,
        colors: ["#F07C63", "#BE9EB5", "#80C6DE", "#DB9CCC", "#C09676", "#7FB377", "#FFD467"],
      },
      {
        name: "Arterial and venous states", scenario: "single-cell", umap: true,
        position: "Fig. 2a, b", page: 4,
        colors: [
          "#610F13", "#8E0811", "#C23537", "#EB5B56", "#E18266", "#E9998B", "#CD676B", "#1881AA",
          "#00385D", "#72ADC7", "#3B64AC", "#00979B", "#C37EB3",
        ],
      },
      {
        name: "Capillary states", scenario: "single-cell", umap: true,
        position: "Fig. 3a, b", page: 6,
        colors: [
          "#CC7F8C", "#EB758B", "#E1B4BB", "#483161", "#AC7384", "#B03B6F", "#BAB1D0", "#937085",
          "#A78CB6", "#D384A9", "#A96995", "#655096",
        ],
      },
      {
        name: "Mural cell states", scenario: "single-cell", umap: true,
        position: "Fig. 4b", page: 8,
        colors: [
          "#598532", "#9BC46C", "#BDBF58", "#00CC00", "#8A9E6B", "#FDD349", "#D1D699", "#E4CD05",
          "#527B5F", "#315B2B",
        ],
      },
    ],
  },
  {
    title: "A single-cell and spatial genomics atlas of human skin fibroblasts reveals shared disease-related fibroblast subtypes across tissues",
    author: "Steele et al.", journal: "Nature Immunology", year: 2025,
    doi: "10.1038/s41590-025-02267-8", pmcid: "PMC12479362",
    sets: [
      {
        name: "Dermal fibroblasts", scenario: "single-cell", umap: true,
        position: "Fig. 5d", page: 7,
        colors: [
          "#FCF073", "#99B9DE", "#3B4E94", "#B8578D", "#496E41", "#6FEE81", "#462854", "#8881A4",
          "#99F8FB", "#3D6464",
        ],
      },
      {
        name: "Skin microenvironment", scenario: "spatial", umap: false,
        position: "Fig. 4d", page: 6,
        colors: [
          "#FCEF74", "#9AB9DE", "#374F9A", "#C65190", "#462854", "#8B81A9", "#000000", "#8C2B26",
          "#DEB484", "#DEE0E1",
        ],
      },
    ],
  },
  {
    title: "A brain cell atlas integrating single-cell transcriptomes across human brain regions",
    author: "Chen et al.", journal: "Nature Medicine", year: 2024,
    doi: "10.1038/s41591-024-03150-z", pmcid: "PMC11405287",
    sets: [
      {
        name: "Neural development", scenario: "single-cell", umap: true,
        position: "Fig. 3c", page: 6,
        colors: [
          "#DD6091", "#FFB6C1", "#D9C566", "#FF8011", "#9440F3", "#E30B5C", "#AFE1AF", "#53D385",
          "#006091", "#74CAFF", "#5C89CC",
        ],
      },
    ],
  },
  {
    title: "An immunophenotype-coupled transcriptomic atlas of human hematopoietic progenitors",
    author: "Zhang et al.", journal: "Nature Immunology", year: 2024,
    doi: "10.1038/s41590-024-01782-4", pmcid: "PMC11003869",
    sets: [
      {
        name: "Marrow states", scenario: "single-cell", umap: false,
        position: "Fig. 6a", page: 10,
        colors: ["#FF0000", "#FF5CD2", "#8F17FF", "#5D2EFF", "#1753FF", "#00FF50", "#17BA17", "#33DEE2"],
      },
    ],
  },
  {
    title: "An integrated single-nucleus and spatial transcriptomics atlas reveals the molecular landscape of the human hippocampus",
    author: "Thompson et al.", journal: "Nature Neuroscience", year: 2025,
    doi: "10.1038/s41593-025-02022-0", pmcid: "PMC12411265",
    sets: [
      {
        name: "Hippocampal domains", scenario: "spatial", umap: false,
        position: "Fig. 2a", page: 4,
        colors: [
          "#002800", "#008000", "#00DC00", "#ADD294", "#61963D", "#99FF99", "#5FFFFB", "#000000",
          "#A1A1A1", "#555555", "#DFA56E", "#FF3FFC", "#7A007A", "#FF80FE", "#1E1EFF", "#00006A",
        ],
      },
    ],
  },
  {
    title: "CellRank 2: unified fate mapping in multiview single-cell data",
    author: "Weiler et al.", journal: "Nature Methods", year: 2024,
    doi: "10.1038/s41592-024-02303-9", pmcid: "PMC11239496",
    sets: [
      {
        name: "Embryoid body", scenario: "single-cell", umap: true,
        position: "Fig. 3a", page: 4,
        colors: [
          "#8595E1", "#B5BBE3", "#E6AFB9", "#E07B91", "#D33F6A", "#11C638", "#8DD593", "#023FA5",
          "#7D87B9", "#BEC1D4", "#BB7784", "#D6BCC0", "#8E063B", "#4A6FE3",
        ],
      },
    ],
  },
  {
    title: "Single-cell genomic profiling of human dopamine neurons identifies a population that selectively degenerates in Parkinson's disease",
    author: "Kamath et al.", journal: "Nature Neuroscience", year: 2022,
    doi: "10.1038/s41593-022-01061-1", pmcid: "PMC9076534",
    sets: [
      {
        name: "CALB1 subtypes", scenario: "spatial", umap: false,
        position: "Extended Data Fig. 5f · CALB1 subtypes", page: 20,
        colors: ["#4477AA", "#EE6677", "#228833", "#CCBB44", "#66CCEE", "#AA3377"],
      },
      {
        name: "SOX6 subtypes", scenario: "spatial", umap: false,
        position: "Extended Data Fig. 5f · SOX6 subtypes", page: 20,
        colors: ["#EECC66", "#EE99AA", "#6699CC", "#997700"],
      },
    ],
  },
  {
    title: "Integration of spatial and single-cell transcriptomic data elucidates mouse organogenesis",
    author: "Lohoff et al.", journal: "Nature Biotechnology", year: 2022,
    doi: "10.1038/s41587-021-01006-2", pmcid: "PMC8763645",
    sets: [
      {
        name: "Gut tube subtypes", scenario: "single-cell", umap: true,
        position: "Fig. 4a", page: 9,
        colors: [
          "#F7F2A8", "#96C6B8", "#ADA9CF", "#D16862", "#E2A257", "#B0C862", "#7FA0C7", "#E8BED8",
          "#A97FB2", "#CBCBCB",
        ],
      },
    ],
  },
  {
    title: "Single-cell spatial landscapes of the lung tumour immune microenvironment",
    author: "Sorin et al.", journal: "Nature", year: 2023,
    doi: "10.1038/s41586-022-05672-3", pmcid: "PMC9931585",
    sets: [
      {
        name: "Lung study markers", scenario: "imaging", umap: false,
        position: "Extended Data Fig. 4", page: 13,
        colors: [
          "#1625B7", "#9343A9", "#5468BD", "#52A7F0", "#60D2EE", "#C35459", "#4FAE5A", "#A5CB6B",
          "#D8E163", "#49A29C", "#F7CD45", "#EB8A34", "#B8ACA5", "#5C6A89", "#87695C", "#121421",
        ],
      },
      {
        name: "Lung cellular neighborhoods", scenario: "spatial", umap: false,
        position: "Extended Data Fig. 7a, b", page: 17,
        colors: [
          "#2C6384", "#AED0E5", "#E3F177", "#7CAB7C", "#E3E3E3", "#7F295F", "#C196B3", "#E07B2E",
          "#356DEE", "#111522",
        ],
      },
    ],
  },
];

export const paperFigures = papers.map(({ sets, ...paper }) => ({
  source: { ...paper, url: "https://doi.org/" + paper.doi },
  sets,
}));
