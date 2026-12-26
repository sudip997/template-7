import {
  IconBrandGmail,
  IconBrandIntercom,
  IconBrandNotion,
  IconBrandSlack,
  IconBrandStripe,
  IconBrandWhatsapp,
  IconBrandZapier,
  IconLayoutGridAdd,
} from "@tabler/icons-react";
import { BentoCard } from "../bento-card";

const TOOLS = [
  { name: "Slack", icon: IconBrandSlack },
  { name: "Gmail", icon: IconBrandGmail },
  { name: "Stripe", icon: IconBrandStripe },
  { name: "Notion", icon: IconBrandNotion },
  { name: "Intercom", icon: IconBrandIntercom },
  { name: "WhatsApp", icon: IconBrandWhatsapp },
  { name: "Zapier", icon: IconBrandZapier },
] as const;

/**
 * Card 5 — Integrations ("Fits your stack"): 4 cols on desktop
 * (bottom row, middle slot), one column of the 2-col tablet grid,
 * full width on mobile.
 */
export function CardIntegrations() {
  return (
    <BentoCard className="lg:col-span-4">
      {/* Card header */}
      <div className="flex items-start gap-3">
        <span className="grid size-9 flex-none place-items-center rounded-[11px] bg-accent text-lime-ink">
          <IconLayoutGridAdd className="size-[19px]" stroke={1.9} />
        </span>
        <div className="min-w-0">
          <h3 className="font-heading text-[17px] leading-9 font-bold tracking-[-0.02em]">
            Fits your stack
          </h3>
          <p className="mt-1.5 text-[13.5px] leading-[1.55] text-fg-soft">
            Connect the tools your team already loves — live in minutes.
          </p>
        </div>
      </div>

      {/* Integration tiles */}
      <div
        role="img"
        aria-label="Integrations: Slack, Gmail, Stripe, Notion, Intercom, WhatsApp, Zapier, and 38 more tools."
        className="mt-auto grid grid-cols-4 gap-2 pt-3.5"
      >
        {TOOLS.map((tool) => (
          <span
            key={tool.name}
            className="grid h-[54px] place-items-center rounded-[13px] border border-border bg-surface text-fg-soft"
          >
            <tool.icon className="size-[22px]" stroke={1.6} />
          </span>
        ))}
        <span className="grid h-[54px] place-items-center rounded-[13px] border border-primary/40 bg-accent font-heading text-xs leading-none font-bold tracking-[-0.01em] text-lime-ink">
          +38
        </span>
      </div>
    </BentoCard>
  );
}
