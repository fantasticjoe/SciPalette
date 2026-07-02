export const siteConfig = {
  basePath: "",
  repositoryUrl: "https://github.com/fantasticjoe/SciPalette",
  navigation: [
    { id: "palettes", label: "Palettes", href: "/palettes/" },
    { id: "recommend", label: "Recommend", href: "/recommend/" },
    { id: "compare", label: "Compare", href: "/compare/" },
    { id: "art2pal", label: "Art2Pal", href: "/art2pal/" },
    { id: "skill", label: "Skill", href: "/skill/" },
    { id: "contribute", label: "Contribute", href: "/contribute/" },
    { id: "about", label: "About", href: "/about/" },
    { id: "credits", label: "Credits", href: "/credits/" },
  ],
} as const;
