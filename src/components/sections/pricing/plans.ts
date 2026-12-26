import {
  IconBuildingSkyscraper,
  IconRocket,
  IconUsers,
  type TablerIcon,
} from "@tabler/icons-react";

export type BillingPeriod = "monthly" | "annual";

export type Plan = {
  id: string;
  name: string;
  blurb: string;
  icon: TablerIcon;
  /** Price per seat, per month in USD, for each billing period. */
  price: Record<BillingPeriod, number>;
  cta: { label: string; href: string };
  /** Lead-in above the feature list, e.g. "Everything in Starter, plus". */
  listLabel: string;
  features: readonly string[];
  featured?: boolean;
};

/**
 * Pricing tiers shown in the pricing section. Prices are per seat, per month
 * in USD; annual billing is roughly 20% cheaper than paying monthly.
 */
export const PLANS: readonly Plan[] = [
  {
    id: "starter",
    name: "Starter",
    blurb: "For small teams setting up their first shared inbox.",
    icon: IconRocket,
    price: { monthly: 19, annual: 15 },
    cta: { label: "Start free trial", href: "#get-started" },
    listLabel: "What's included",
    features: [
      "Shared inbox & ticketing",
      "Email & chat channels",
      "1,000 AI replies / month",
      "Basic reporting dashboard",
      "Community support",
    ],
  },
  {
    id: "team",
    name: "Team",
    blurb: "For growing teams ready to automate more of their support.",
    icon: IconUsers,
    price: { monthly: 49, annual: 39 },
    cta: { label: "Start free trial", href: "#get-started" },
    listLabel: "Everything in Starter, plus",
    features: [
      "Copilot AI replies",
      "Smart routing & automations",
      "CSAT surveys & insights",
      "50+ integrations",
      "Priority support",
    ],
    featured: true,
  },
  {
    id: "scale",
    name: "Scale",
    blurb: "For high-volume teams with advanced security needs.",
    icon: IconBuildingSkyscraper,
    price: { monthly: 99, annual: 79 },
    cta: { label: "Talk to sales", href: "#book-a-demo" },
    listLabel: "Everything in Team, plus",
    features: [
      "SSO & SCIM provisioning",
      "Custom AI training",
      "Audit logs & data residency",
      "99.99% uptime SLA",
      "Dedicated success manager",
    ],
  },
];
