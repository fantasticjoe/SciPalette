export type NavGroup = "primary" | "studio" | "resources";

export const siteConfig = {
  basePath: "",
  repositoryUrl: "https://github.com/fantasticjoe/SciPalette",
  navigation: [
    { id: "palettes", label: "Palettes", href: "/palettes/", group: "primary" },
    { id: "recommend", label: "Recommend", href: "/recommend/", group: "primary" },
    { id: "compare", label: "Compare", href: "/compare/", group: "primary" },
    { id: "art2pal", label: "Art2Pal", href: "/art2pal/", group: "primary" },
    { id: "checker", label: "Palette Checker", href: "/checker/", group: "studio" },
    { id: "ramp", label: "Ramp Studio", href: "/ramp/", group: "studio" },
    { id: "themes", label: "Journal Themes", href: "/themes/", group: "studio" },
    { id: "favorites", label: "Favorites", href: "/favorites/", group: "studio" },
    { id: "skill", label: "Skill", href: "/skill/", group: "resources" },
    { id: "contribute", label: "Contribute", href: "/contribute/", group: "resources" },
    { id: "about", label: "About", href: "/about/", group: "resources" },
    { id: "credits", label: "Credits", href: "/credits/", group: "resources" },
  ],
  navGroupLabels: {
    primary: "Explore",
    studio: "Studio",
    resources: "Resources",
  },
} as const;

export type NavItem = (typeof siteConfig.navigation)[number];

export function navItemsByGroup(group: NavGroup): NavItem[] {
  return siteConfig.navigation.filter((item) => item.group === group);
}
