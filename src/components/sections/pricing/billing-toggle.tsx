"use client";

import { useId } from "react";
import { LayoutGroup, motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import type { BillingPeriod } from "./plans";

const OPTIONS: readonly {
  value: BillingPeriod;
  label: string;
  badge?: string;
}[] = [
  { value: "monthly", label: "Monthly" },
  { value: "annual", label: "Annual", badge: "Save 20%" },
];

/**
 * Segmented billing-period control. Native radio inputs keep arrow-key and
 * screen-reader behaviour for free; the active pill is a shared layout
 * element that springs between the two segments.
 */
export function BillingToggle({
  value,
  onChange,
}: {
  value: BillingPeriod;
  onChange: (value: BillingPeriod) => void;
}) {
  const reduceMotion = useReducedMotion();
  const groupName = useId();

  return (
    <LayoutGroup id="pricing-billing">
      <div
        role="radiogroup"
        aria-label="Billing period"
        className="relative inline-flex rounded-full border border-border bg-surface p-1 shadow-[var(--shadow-outline)]"
      >
        {OPTIONS.map((option) => {
          const active = value === option.value;

          return (
            <label
              key={option.value}
              className={cn(
                "relative inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full px-4 text-[13.5px] leading-none font-semibold tracking-[-0.005em] transition-colors duration-200 select-none has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ring/50 has-[:focus-visible]:outline-none",
                active
                  ? "text-foreground"
                  : "text-fg-soft hover:text-foreground",
              )}
            >
              <input
                type="radio"
                name={groupName}
                value={option.value}
                checked={active}
                onChange={() => onChange(option.value)}
                className="sr-only"
              />

              {active && (
                <motion.span
                  aria-hidden="true"
                  layoutId="billing-toggle-pill"
                  className="absolute inset-0 rounded-full border border-black/[0.06] bg-card shadow-[0_1px_2px_rgba(23,26,20,0.08),0_6px_14px_-8px_rgba(23,26,20,0.18)] dark:border-white/[0.07] dark:bg-surface-2 dark:shadow-[0_2px_4px_rgba(0,0,0,0.35),0_8px_16px_-8px_rgba(0,0,0,0.5)]"
                  transition={
                    reduceMotion
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 420, damping: 34 }
                  }
                />
              )}

              <span className="relative z-10">{option.label}</span>

              {option.badge && (
                <span className="relative z-10 inline-flex items-center rounded-full bg-accent px-2 py-1 text-[11px] leading-none font-bold tracking-[0.01em] text-lime-ink">
                  {option.badge}
                </span>
              )}
            </label>
          );
        })}
      </div>
    </LayoutGroup>
  );
}
