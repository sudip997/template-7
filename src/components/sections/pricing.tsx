"use client";

import { useState } from "react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { IconArrowRight, IconShieldCheck } from "@tabler/icons-react";
import { cn } from "@/lib/utils";
import { BillingToggle } from "./pricing/billing-toggle";
import { PLANS, type BillingPeriod } from "./pricing/plans";
import { PricingCard } from "./pricing/pricing-card";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.09, delayChildren: 0.05 },
  },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, ease: EASE },
  },
};

/**
 * Pricing section: header, billing-period toggle, three plan cards (the Team
 * plan featured as an ink card) and a reassurance strip. Annual billing is
 * selected by default; switching periods animates the prices in place.
 */
export function Pricing() {
  const reduceMotion = useReducedMotion();
  const [billing, setBilling] = useState<BillingPeriod>("annual");

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="relative scroll-mt-20 overflow-hidden bg-background pt-20 pb-24 text-foreground max-lg:pt-16 max-lg:pb-20 max-sm:pt-14 max-sm:pb-16"
    >
      {/* Backdrop: soft lime glows + faint dot grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[150px] left-1/2 h-[600px] w-[980px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)] opacity-70 blur-[70px] max-sm:-top-[100px] max-sm:h-[420px] max-sm:w-[560px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[290px] left-1/2 h-[600px] w-[760px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)] opacity-80 blur-[70px] max-sm:top-[260px] max-sm:h-[440px] max-sm:w-[440px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(var(--dot)_1px,transparent_1px)] opacity-80 [background-size:20px_20px] [mask-image:radial-gradient(ellipse_58%_42%_at_50%_46%,#000_0%,transparent_74%)]"
      />

      <div className="relative mx-auto w-full max-w-[1120px] px-6 max-sm:px-[18px]">
        {/* Section header */}
        <motion.div
          variants={container}
          initial={reduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          className="flex flex-col items-center text-center"
        >
          <motion.span
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-accent px-3.5 py-[7px] text-[11px] leading-none font-bold tracking-[0.1em] text-lime-ink uppercase"
          >
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-primary"
            />
            Pricing
          </motion.span>

          <motion.h2
            id="pricing-heading"
            variants={fadeUp}
            className="mt-5 max-w-[800px] font-heading text-[clamp(1.55rem,7vw,3.125rem)] leading-[1.07] font-bold tracking-[-0.038em] text-balance text-foreground"
          >
            Simple pricing that{" "}
            <span className="relative inline-block whitespace-nowrap">
              grows with your team
              <svg
                aria-hidden="true"
                viewBox="0 0 300 24"
                preserveAspectRatio="none"
                fill="none"
                className="absolute -bottom-[0.13em] left-[1%] h-[0.2em] w-[98%] overflow-visible text-primary"
              >
                <path
                  d="M5 17C60 7 150 4 295 11"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </span>
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="mt-[18px] max-w-[610px] text-[15.5px] leading-[1.65] text-pretty text-fg-soft max-sm:text-[15px]"
          >
            Start with a 14-day free trial. Every plan includes a shared inbox,
            unlimited conversations, and no per-resolution fees — upgrade,
            downgrade, or cancel anytime.
          </motion.p>
        </motion.div>

        {/* Billing period */}
        <motion.div
          variants={fadeUp}
          initial={reduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          className="mt-7 flex justify-center sm:mt-[30px]"
        >
          <BillingToggle value={billing} onChange={setBilling} />
        </motion.div>

        {/* Plan cards */}
        <motion.div
          variants={container}
          initial={reduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-8 grid grid-cols-1 justify-items-center gap-5 sm:mt-9 lg:mt-[46px] lg:grid-cols-3 lg:items-stretch"
        >
          {PLANS.map((plan) => (
            <motion.div
              key={plan.id}
              variants={fadeUp}
              className={cn(
                "flex w-full max-w-[440px] lg:max-w-none",
                plan.featured && "mt-2 lg:-my-3.5",
              )}
            >
              <PricingCard
                plan={plan}
                billing={billing}
                reduceMotion={!!reduceMotion}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Reassurance strip */}
        <motion.div
          variants={fadeUp}
          initial={reduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          className="mt-7 flex flex-wrap items-center justify-between gap-x-6 gap-y-3.5 rounded-[20px] border border-border bg-surface bg-[radial-gradient(var(--dot)_1px,transparent_1px)] px-5 py-4 shadow-[var(--shadow-outline)] [background-size:16px_16px] max-sm:rounded-[18px] max-sm:px-4 max-sm:py-3.5"
        >
          <div className="flex min-w-0 items-start gap-3 sm:items-center">
            <span
              aria-hidden="true"
              className="grid size-[34px] flex-none place-items-center rounded-[10px] bg-accent text-lime-ink"
            >
              <IconShieldCheck className="size-[18px]" stroke={1.9} />
            </span>
            <p className="max-w-[560px] text-[13.5px] leading-[1.5] text-fg-soft">
              <strong className="font-semibold text-foreground">
                Every plan starts free.
              </strong>{" "}
              14-day trial, no credit card, and free migration — cancel or
              switch anytime.
            </p>
          </div>

          <a
            href="#book-a-demo"
            className="group inline-flex items-center gap-1.5 rounded-full px-0.5 py-1.5 text-[13.5px] font-semibold whitespace-nowrap text-foreground transition-colors duration-200 hover:text-lime-ink focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
          >
            Scaling to 100+ seats? Talk to sales
            <IconArrowRight
              aria-hidden="true"
              className="size-[15px] transition-transform duration-200 group-hover:translate-x-0.5"
              stroke={2}
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
