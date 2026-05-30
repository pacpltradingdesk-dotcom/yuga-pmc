import type { NavVertical } from "./types";

export const navVerticals: NavVertical[] = [
  {
    label: "About",
    href: "/about",
  },
  {
    label: "YUGA PMC",
    href: "/pmc",
    children: [
      { label: "Bitumen Plants", href: "/pmc/bitumen-plants" },
      { label: "Bio-Bitumen", href: "/pmc/bio-bitumen" },
      { label: "Plastic-to-Fuel", href: "/pmc/plastic-to-fuel" },
      { label: "Tyre/Rubber-to-Oil", href: "/pmc/tyre-to-oil" },
    ],
  },
  {
    label: "Technology",
    href: "/technology",
  },
  {
    label: "Capital Markets",
    href: "/capital",
  },
  {
    label: "Projects",
    href: "/projects",
  },
  {
    label: "Opportunity",
    href: "/opportunity",
  },
  {
    label: "Contact",
    href: "/contact",
  },
];
