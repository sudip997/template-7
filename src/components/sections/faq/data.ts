export type FaqLink = {
  label: string;
  href: string;
};

export type FaqEntry = {
  id: string;
  question: string;
  answer: string;
  link?: FaqLink;
};

/**
 * Questions shown in the FAQ accordion. Answers stick to facts already stated
 * elsewhere on the page (trial, pricing, migration, integrations, AI, security
 * and support) so the template stays internally consistent.
 */
export const FAQS: readonly FaqEntry[] = [
  {
    id: "free-trial",
    question: "How does the 14-day free trial work?",
    answer:
      "Every plan starts with a 14-day free trial, and no credit card is required. When the trial ends, you can choose the plan that fits your team, switch tiers, or cancel at any time.",
  },
  {
    id: "pricing",
    question: "How does per-seat pricing work?",
    answer:
      "Clover is billed per seat, per month. You can pay monthly or save roughly 20% with annual billing, and there are no per-resolution fees. Add or remove teammates whenever your team changes.",
    link: { label: "Compare plans and pricing", href: "#pricing" },
  },
  {
    id: "migration",
    question: "Can we migrate from our current help desk?",
    answer:
      "Yes. Free migration is included with every plan, so moving from your current help desk doesn't come with an extra migration bill.",
  },
  {
    id: "integrations",
    question: "Does Clover connect to the tools we already use?",
    answer:
      "Every plan includes email and chat channels, and Team and Scale include 50+ integrations with the tools your team already uses.",
    link: { label: "Explore integrations", href: "#features" },
  },
  {
    id: "ai",
    question: "How does AI fit into our support workflow?",
    answer:
      "Clover's AI is built to speed up your team, not replace it. Starter includes 1,000 AI replies per month, and Team adds Copilot suggestions for agents. You stay in control of what gets sent.",
    link: { label: "See the workspace in action", href: "#product" },
  },
  {
    id: "security",
    question: "Is our customer data secure?",
    answer:
      "Scale includes SSO and SCIM provisioning, audit logs, data residency, and a 99.99% uptime SLA for teams with advanced security needs. If you need details for a security review, our team can help.",
    link: { label: "Talk to us about security", href: "#book-a-demo" },
  },
  {
    id: "support",
    question: "What support do we get on each plan?",
    answer:
      "Starter comes with community support, Team includes priority support, and Scale adds a dedicated success manager.",
  },
  {
    id: "which-plan",
    question: "Which plan is right for my team?",
    answer:
      "Starter is built for small teams setting up their first shared inbox. Team adds Copilot, smart routing, automations, and priority support. Scale is for high-volume teams that need advanced security, uptime, and dedicated help.",
    link: { label: "Compare plans side by side", href: "#pricing" },
  },
];
