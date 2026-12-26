"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import { IconArrowRight, IconMessageCircle } from "@tabler/icons-react";
import { Accordion } from "@/components/ui/accordion";
import { FAQS } from "./faq/data";
import { FaqItem } from "./faq/faq-item";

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
 * Small "still stuck?" card. Shown under the intro on desktop and below the
 * accordion on smaller screens so the CTA never interrupts reading the list.
 */
function SupportCard() {
  return (
    <div className="rounded-[22px] border border-border bg-surface bg-[radial-gradient(var(--dot)_1px,transparent_1px)] p-5 shadow-[var(--shadow-outline)] [background-size:16px_16px] max-sm:rounded-[20px]">
      <div className="flex items-start gap-3.5">
        <span
          aria-hidden="true"
          className="grid size-10 flex-none place-items-center rounded-[12px] bg-accent text-lime-ink"
        >
          <IconMessageCircle className="size-5" stroke={1.9} />
        </span>

        <div className="min-w-0">
          <p className="font-heading text-[15px] leading-snug font-bold tracking-[-0.015em] text-foreground">
            Still have a question?
          </p>
          <p className="mt-1.5 max-w-[330px] text-[13.5px] leading-[1.6] text-pretty text-fg-soft">
            Talk to us about setup, migration, or security — a real person will
            get back to you.
          </p>
          <a
            href="#book-a-demo"
            className="group mt-3 inline-flex items-center gap-1.5 rounded-sm text-[13.5px] font-semibold text-foreground transition-colors duration-200 hover:text-lime-ink focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
          >
            Talk to our team
            <IconArrowRight
              aria-hidden="true"
              className="size-[15px] transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none"
              stroke={2}
            />
          </a>
        </div>
      </div>
    </div>
  );
}

/**
 * FAQ section: a split editorial layout. On desktop the intro and support card
 * stick to the left while the single-open accordion scrolls on the right. On
 * smaller screens everything stacks: heading, accordion, then the support card.
 */
export function Faq() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative scroll-mt-20 bg-background pt-20 pb-24 text-foreground max-lg:pt-16 max-lg:pb-20 max-sm:pt-14 max-sm:pb-16"
    >
      {/* Backdrop: off-centre lime glow + faint dot grid behind the accordion */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute top-16 right-0 h-[560px] w-[680px] translate-x-[28%] rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)] opacity-70 blur-[80px] max-lg:h-[440px] max-lg:w-[540px]" />
        <div className="absolute inset-0 bg-[radial-gradient(var(--dot)_1px,transparent_1px)] opacity-70 [background-size:22px_22px] [mask-image:radial-gradient(ellipse_58%_50%_at_64%_38%,#000_0%,transparent_74%)]" />
      </div>

      <div className="relative mx-auto w-full max-w-[1120px] px-6 max-sm:px-[18px]">
        <div className="grid grid-cols-1 gap-x-12 gap-y-8 sm:gap-y-10 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:gap-x-14">
          {/* Intro rail */}
          <motion.div
            variants={container}
            initial={reduceMotion ? false : "hidden"}
            whileInView="show"
            viewport={{ once: true, amount: 0.35 }}
            className="min-w-0 lg:sticky lg:top-24 lg:self-start"
          >
            <motion.span
              variants={fadeUp}
              className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-accent px-3.5 py-[7px] text-[11px] leading-none font-bold tracking-[0.1em] text-lime-ink uppercase"
            >
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-primary"
              />
              FAQ
            </motion.span>

            <motion.h2
              id="faq-heading"
              variants={fadeUp}
              className="mt-5 max-w-[520px] font-heading text-[clamp(1.55rem,7vw,3.125rem)] leading-[1.07] font-bold tracking-[-0.038em] text-balance text-foreground"
            >
              Your questions,{" "}
              <span className="relative inline-block whitespace-nowrap">
                answered.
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
              className="mt-[18px] max-w-[430px] text-[15.5px] leading-[1.65] text-pretty text-fg-soft max-sm:text-[15px]"
            >
              Everything you need to know before you get started — from trials
              and pricing to migration, security, and AI. Can&rsquo;t find your
              answer? Our team is happy to help.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-8 hidden lg:block">
              <SupportCard />
            </motion.div>
          </motion.div>

          {/* Accordion */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: reduceMotion ? 0 : 0.85,
              delay: reduceMotion ? 0 : 0.12,
              ease: EASE,
            }}
            className="min-w-0"
          >
            <div className="overflow-hidden rounded-[24px] border border-border bg-card shadow-[var(--shadow-outline)] sm:rounded-[26px]">
              <Accordion defaultValue={[FAQS[0].id]} keepMounted>
                {FAQS.map((item) => (
                  <FaqItem key={item.id} item={item} />
                ))}
              </Accordion>
            </div>
          </motion.div>

          {/* Support CTA on smaller screens */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{
              duration: reduceMotion ? 0 : 0.85,
              ease: EASE,
            }}
            className="lg:hidden"
          >
            <SupportCard />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
