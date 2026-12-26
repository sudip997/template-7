import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconBrandX,
  IconBrandYoutube,
  type TablerIcon,
} from "@tabler/icons-react";

export type FooterLink = {
  label: string;
  href: string;
};

export type FooterColumn = {
  id: string;
  title: string;
  links: readonly FooterLink[];
};

export type FooterSocial = {
  label: string;
  href: string;
  icon: TablerIcon;
};

/**
 * Footer link columns. In-page anchors point at real section ids; every other
 * href is a descriptive placeholder to swap for the real route.
 */
export const FOOTER_COLUMNS: readonly FooterColumn[] = [
  {
    id: "product",
    title: "Product",
    links: [
      { label: "Features", href: "#features" },
      { label: "Pricing", href: "#pricing" },
      { label: "Integrations", href: "#integrations" },
      { label: "Changelog", href: "#changelog" },
      { label: "Book a demo", href: "#book-a-demo" },
    ],
  },
  {
    id: "solutions",
    title: "Solutions",
    links: [
      { label: "Support teams", href: "#support-teams" },
      { label: "E-commerce", href: "#ecommerce" },
      { label: "SaaS companies", href: "#saas" },
      { label: "Enterprise", href: "#enterprise" },
      { label: "Startups", href: "#startups" },
    ],
  },
  {
    id: "resources",
    title: "Resources",
    links: [
      { label: "Help center", href: "#help" },
      { label: "Documentation", href: "#docs" },
      { label: "API reference", href: "#api" },
      { label: "Community", href: "#community" },
      { label: "System status", href: "#status" },
    ],
  },
  {
    id: "company",
    title: "Company",
    links: [
      { label: "About", href: "#about" },
      { label: "Customers", href: "#customers" },
      { label: "Careers", href: "#careers" },
      { label: "Blog", href: "#blog" },
      { label: "Contact", href: "#contact" },
    ],
  },
];

/** Legal links shown in the bottom bar. Placeholder hrefs. */
export const FOOTER_LEGAL: readonly FooterLink[] = [
  { label: "Privacy", href: "#privacy" },
  { label: "Terms", href: "#terms" },
  { label: "Security", href: "#security" },
  { label: "Cookies", href: "#cookies" },
];

/**
 * Social profiles. Hrefs are placeholders — swap them for the real URLs and
 * open them in a new tab with rel="noopener noreferrer".
 */
export const FOOTER_SOCIALS: readonly FooterSocial[] = [
  { label: "X", href: "#x", icon: IconBrandX },
  { label: "LinkedIn", href: "#linkedin", icon: IconBrandLinkedin },
  { label: "GitHub", href: "#github", icon: IconBrandGithub },
  { label: "YouTube", href: "#youtube", icon: IconBrandYoutube },
];
