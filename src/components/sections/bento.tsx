"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import { CardAutomations } from "./bento/card-automations";
import { CardCopilot } from "./bento/card-copilot";
import { CardInbox } from "./bento/card-inbox";
import { CardIntegrations } from "./bento/card-integrations";
import { CardMetrics } from "./bento/card-metrics";
import { CardOmnichannel } from "./bento/card-omnichannel";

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
 * Bento grid section shell: header, subcopy and the responsive grid.
 * Desktop uses a 12-column grid with 296px rows; tablet falls back to
 * two columns and mobile to a single column. Cards slot into the grid
 * as they are built.
 */
export function Bento() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="product"
      aria-labelledby="bento-heading"
      className="relative scroll-mt-20 bg-background pt-20 pb-24 text-foreground max-lg:pt-16 max-lg:pb-20 max-sm:pt-14 max-sm:pb-16"
    >
      <div className="mx-auto w-full max-w-[1120px] px-6 max-sm:px-[18px]">
        <motion.div
          variants={container}
          initial={reduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          className="flex flex-col items-center text-center"
        >
          {/* Eyebrow */}
          <motion.span
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-accent px-3.5 py-[7px] text-[11px] leading-none font-bold tracking-[0.1em] text-lime-ink uppercase"
          >
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-primary"
            />
            The Clover workspace
          </motion.span>

          {/* Heading */}
          <motion.h2
            id="bento-heading"
            variants={fadeUp}
            className="mt-5 max-w-[820px] font-heading text-[clamp(1.55rem,7vw,3.125rem)] leading-[1.07] font-bold tracking-[-0.038em] text-balance text-foreground"
          >
            One calm workspace for every{" "}
            <span className="relative inline-block whitespace-nowrap">
              customer conversation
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

          {/* Description */}
          <motion.p
            variants={fadeUp}
            className="mt-[18px] max-w-[610px] text-[15.5px] leading-[1.65] text-pretty text-fg-soft max-sm:text-[15px]"
          >
            Everything your team needs to answer faster, stay organized, and
            make every customer feel remembered — together in one beautifully
            simple place.
          </motion.p>
        </motion.div>

        {/* Bento grid — cards slot in here as they are built.
            Mobile: 1 column · Tablet: 2 columns · Desktop: 12 columns */}
        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:mt-14 lg:auto-rows-[296px] lg:grid-cols-12 lg:gap-5">
          <CardInbox />
          <CardCopilot />
          <CardMetrics />
          <CardAutomations />
          <CardIntegrations />
          <CardOmnichannel />
        </div>
      </div>
    </section>
  );
}
