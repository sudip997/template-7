"use client";

import { AnimatePresence, motion } from "motion/react";
import {
  IconArrowRight,
  IconCheck,
  IconStarFilled,
} from "@tabler/icons-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { BillingPeriod, Plan } from "./plans";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const CARD_BASE =
  "group relative flex h-full w-full min-w-0 flex-col rounded-[26px] border p-6 text-left transition-[translate,border-color,box-shadow] duration-300 ease-out";

const CARD_STANDARD =
  "border-border bg-card text-foreground shadow-[var(--shadow-outline)] hover:-translate-y-1 hover:border-primary/40 hover:shadow-[var(--shadow-outline-hover)]";

/**
 * Featured (Team) card: an ink card with a lime glow in light mode, and an
 * elevated, lime-rimmed surface in dark mode (inverting to off-white would
 * leave the lime accents without enough contrast).
 */
const CARD_FEATURED =
  "border-transparent bg-[radial-gradient(120%_72%_at_88%_-12%,color-mix(in_srgb,var(--primary)_24%,transparent),transparent_62%),linear-gradient(var(--foreground),var(--foreground))] text-background shadow-[0_36px_64px_-32px_rgba(23,26,20,0.55),0_20px_44px_-26px_var(--lime-glow)] hover:-translate-y-1 hover:border-transparent hover:shadow-[0_42px_72px_-32px_rgba(23,26,20,0.6),0_24px_52px_-26px_var(--lime-glow)] lg:py-8 dark:border-primary/40 dark:bg-[radial-gradient(120%_72%_at_88%_-12%,color-mix(in_srgb,var(--primary)_22%,transparent),transparent_62%),linear-gradient(var(--surface),var(--surface))] dark:text-foreground dark:shadow-[0_36px_72px_-32px_rgba(0,0,0,0.85),0_0_0_1px_rgba(183,243,74,0.08),0_22px_52px_-30px_var(--lime-glow)] dark:hover:border-primary/70 dark:hover:shadow-[0_42px_80px_-32px_rgba(0,0,0,0.85),0_0_0_1px_rgba(183,243,74,0.12),0_26px_58px_-30px_var(--lime-glow)]";

/**
 * One plan card. Standard cards sit on the page surface; the featured plan
 * switches to the ink treatment and carries the "Most popular" badge. The
 * price crossfades when the billing period changes, while a static sr-only
 * line announces the new price to assistive tech.
 */
export function PricingCard({
  plan,
  billing,
  reduceMotion,
}: {
  plan: Plan;
  billing: BillingPeriod;
  reduceMotion: boolean;
}) {
  const featured = plan.featured === true;
  const price = plan.price[billing];
  const periodLabel = billing === "annual" ? "annually" : "monthly";

  return (
    <article
      className={cn(CARD_BASE, featured ? CARD_FEATURED : CARD_STANDARD)}
    >
      {featured && (
        <span className="absolute -top-3.5 left-1/2 z-10 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-primary px-3 py-1.5 text-[10.5px] leading-none font-bold tracking-[0.08em] whitespace-nowrap text-primary-foreground uppercase shadow-[0_8px_18px_-10px_var(--lime-glow)]">
          <IconStarFilled aria-hidden="true" className="size-[11px]" />
          Most popular
        </span>
      )}

      {/* Plan header */}
      <div className="flex items-start gap-3">
        <span
          className={cn(
            "grid size-[38px] flex-none place-items-center rounded-[11px]",
            featured ? "bg-primary/[0.15] text-primary" : "bg-accent text-lime-ink",
          )}
        >
          <plan.icon aria-hidden="true" className="size-5" stroke={1.9} />
        </span>
        <div className="min-w-0">
          <h3 className="font-heading text-[18px] leading-tight font-bold tracking-[-0.02em]">
            {plan.name}
          </h3>
          <p
            className={cn(
              "mt-1 text-[13.5px] leading-[1.5] text-pretty",
              featured
                ? "text-background/75 dark:text-fg-soft"
                : "text-fg-soft",
            )}
          >
            {plan.blurb}
          </p>
        </div>
      </div>

      {/* Price */}
      <div className="mt-6">
        <div className="flex flex-wrap items-baseline gap-2" aria-hidden="true">
          <span className="relative inline-flex overflow-hidden font-heading text-[46px] leading-none font-bold tracking-[-0.045em] tabular-nums">
            <AnimatePresence initial={false} mode="popLayout">
              <motion.span
                key={billing}
                initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                transition={{ duration: reduceMotion ? 0 : 0.22, ease: EASE }}
                className="inline-block"
              >
                ${price}
              </motion.span>
            </AnimatePresence>
          </span>
          <span
            className={cn(
              "text-[13px] font-medium",
              featured
                ? "text-background/[0.55] dark:text-muted-foreground"
                : "text-muted-foreground",
            )}
          >
            per seat / month
          </span>
        </div>
        <p
          className={cn(
            "mt-2 text-xs",
            featured
              ? "text-background/[0.55] dark:text-muted-foreground"
              : "text-muted-foreground",
          )}
        >
          Billed {periodLabel}
        </p>
        <p className="sr-only" aria-live="polite">
          {plan.name} plan: ${price} per seat per month, billed {periodLabel}.
        </p>
      </div>

      {/* CTA */}
      <a
        href={plan.cta.href}
        className={cn(
          buttonVariants({
            variant: featured ? "default" : "outline",
            size: "lg",
          }),
          "mt-[22px] h-[46px] w-full gap-2 rounded-full px-4.5 text-sm font-semibold tracking-[-0.01em]",
          featured
            ? "shadow-[var(--shadow-btn)] hover:-translate-y-0.5 hover:bg-primary hover:shadow-[var(--shadow-btn-hover)] active:translate-y-0"
            : "border-border bg-card text-foreground shadow-[var(--shadow-outline)] hover:-translate-y-0.5 hover:border-foreground/20 hover:bg-card hover:text-foreground hover:shadow-[var(--shadow-outline-hover)] active:translate-y-0 dark:border-border dark:bg-card dark:hover:bg-card",
        )}
      >
        {plan.cta.label}
        <IconArrowRight
          aria-hidden="true"
          className="size-4 transition-transform duration-200 group-hover/button:translate-x-0.5"
          stroke={2}
        />
      </a>

      {/* Feature list */}
      <div
        aria-hidden="true"
        className={cn(
          "mt-6 border-t border-dashed",
          featured ? "border-background/[0.12] dark:border-border" : "border-border",
        )}
      />
      <p
        className={cn(
          "mt-[18px] text-[12.5px] leading-none font-semibold tracking-[-0.005em]",
          featured ? "text-background dark:text-foreground" : "text-foreground",
        )}
      >
        {plan.listLabel}
      </p>
      <ul className="mt-3.5 grid gap-[11px]">
        {plan.features.map((feature) => (
          <li
            key={feature}
            className={cn(
              "flex items-start gap-2.5 text-[13.5px] leading-[1.4]",
              featured ? "text-background/80 dark:text-fg-soft" : "text-fg-soft",
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                "mt-px grid size-[18px] flex-none place-items-center rounded-full",
                featured
                  ? "bg-primary/[0.15] text-primary"
                  : "bg-accent text-lime-ink",
              )}
            >
              <IconCheck className="size-[11px]" stroke={2.6} />
            </span>
            {feature}
          </li>
        ))}
      </ul>
    </article>
  );
}
