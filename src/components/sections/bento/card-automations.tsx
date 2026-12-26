import { Fragment } from "react";
import {
  IconArrowsSplit,
  IconBolt,
  IconCheck,
  IconPlus,
} from "@tabler/icons-react";
import { cn } from "@/lib/utils";
import { BentoCard } from "../bento-card";

const STEPS = [
  {
    icon: IconPlus,
    title: "New ticket",
    meta: "Trigger · Refund request",
    stage: "When",
    active: false,
  },
  {
    icon: IconArrowsSplit,
    title: "Route to Billing",
    meta: "Condition · Order #4821",
    stage: "If",
    active: true,
  },
  {
    icon: IconCheck,
    title: "Assign to Maya",
    meta: "Action · Priority urgent",
    stage: "Then",
    active: false,
  },
] as const;

/**
 * Card 4 — Automations: 4 cols on desktop (bottom row, left slot),
 * full width of its column in the 2-col tablet grid, single column
 * on mobile.
 */
export function CardAutomations() {
  return (
    <BentoCard className="lg:col-span-4">
      {/* Card header */}
      <div className="flex items-start gap-3">
        <span className="grid size-9 flex-none place-items-center rounded-[11px] bg-accent text-lime-ink">
          <IconBolt className="size-[19px]" stroke={1.9} />
        </span>
        <div className="min-w-0">
          <h3 className="font-heading text-[17px] leading-9 font-bold tracking-[-0.02em]">
            Busywork on autopilot
          </h3>
          <p className="mt-1.5 text-[13.5px] leading-[1.55] text-fg-soft">
            Route, tag, and escalate with workflows that never sleep.
          </p>
        </div>
      </div>

      {/* Workflow steps */}
      <div
        role="img"
        aria-label="Automation workflow: when a new refund ticket arrives, route it to Billing, then assign it to Maya with urgent priority."
        className="mt-auto flex flex-col pt-3.5"
      >
        {STEPS.map((step, index) => (
          <Fragment key={step.title}>
            {index > 0 && (
              <span
                aria-hidden="true"
                className="ml-5 h-2.5 w-0.5 bg-linear-to-b from-primary to-border"
              />
            )}
            <div
              className={cn(
                "flex items-center gap-2 rounded-[11px] border py-1.5 pr-[9px] pl-[7px]",
                step.active
                  ? "border-primary/50 bg-accent"
                  : "border-border bg-surface",
              )}
            >
              <span className="grid size-6 flex-none place-items-center rounded-[7px] border border-border bg-card text-lime-ink">
                <step.icon className="size-[13px]" stroke={2} />
              </span>
              <div className="min-w-0">
                <strong className="block text-[11px] leading-[1.3] font-semibold whitespace-nowrap">
                  {step.title}
                </strong>
                <span className="block truncate text-[9.5px] leading-[1.35] text-muted-foreground">
                  {step.meta}
                </span>
              </div>
              <span className="ml-auto flex-none text-[9px] leading-none font-bold whitespace-nowrap text-lime-ink">
                {step.stage}
              </span>
            </div>
          </Fragment>
        ))}
      </div>
    </BentoCard>
  );
}
