"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import { IconArrowUp } from "@tabler/icons-react";
import { CloverMark } from "@/components/brand/clover-mark";
import {
  FOOTER_COLUMNS,
  FOOTER_LEGAL,
  FOOTER_SOCIALS,
} from "./footer/data";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.06, delayChildren: 0.05 },
  },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: EASE },
  },
};

/**
 * Footer: no top hairline. The surface fades in from the page background
 * (`--background` → `--surface`) so it blends out of the CTA section in both
 * themes, with a soft lime glow and faint dot grid behind the content.
 *
 * On desktop the brand column sits beside four link columns; below `lg`
 * everything stacks, with the links in a 2-up grid on mobile and 4-up from
 * `sm`. The oversized wordmark is purely decorative and sits above the
 * bottom bar, which keeps a hairline of its own.
 */
export function Footer() {
  const reduceMotion = useReducedMotion();

  return (
    <footer className="relative overflow-hidden bg-[linear-gradient(to_bottom,var(--background)_0px,color-mix(in_srgb,var(--background)_52%,var(--surface))_88px,var(--surface)_224px)] text-foreground">
      {/* Backdrop: soft lime glow + faint dot grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -bottom-[280px] -left-[10%] h-[560px] w-[760px] rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)] opacity-55 blur-[70px]" />
        <div className="absolute inset-0 bg-[radial-gradient(var(--dot)_1px,transparent_1px)] opacity-75 [background-size:22px_22px] [mask-image:radial-gradient(ellipse_46%_58%_at_78%_18%,#000_0%,transparent_74%)]" />
      </div>

      <div className="relative mx-auto w-full max-w-[1120px] px-6 pt-14 max-sm:px-[18px] sm:pt-16 lg:pt-20">
        <motion.div
          variants={container}
          initial={reduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 items-start gap-11 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,2fr)] lg:gap-12"
        >
          {/* Brand column */}
          <motion.div variants={fadeUp} className="min-w-0">
            <a
              href="#top"
              aria-label="Clover — back to top"
              className="group inline-flex items-center gap-2.5 rounded-full focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
            >
              <CloverMark className="size-7 rounded-[9px] transition-transform duration-300 group-hover:-rotate-6" />
              <span className="font-heading text-[18px] leading-none font-bold tracking-[-0.03em]">
                Clover
              </span>
            </a>

            <p className="mt-[18px] max-w-[320px] text-sm leading-[1.65] text-pretty text-fg-soft">
              Customer support that feels personal. Conversations, tickets, and
              AI-assisted replies in one calm workspace.
            </p>

            {/* Placeholder href — swap for the real status page URL */}
            <a
              href="#status"
              className="mt-5 inline-flex h-8 items-center gap-2 rounded-full border border-primary/30 bg-accent pr-3 pl-[11px] text-xs leading-none font-semibold tracking-[0.005em] text-lime-ink transition-colors duration-200 hover:border-primary/50 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
            >
              <span
                aria-hidden="true"
                className="size-[7px] flex-none rounded-full bg-primary motion-safe:animate-pulse-ring"
              />
              All systems operational
            </a>

            <ul className="mt-[22px] flex items-center gap-2">
              {FOOTER_SOCIALS.map((social) => (
                <li key={social.label}>
                  {/* Placeholder href — swap for the real profile URL and add
                      target="_blank" rel="noopener noreferrer" */}
                  <a
                    href={social.href}
                    aria-label={`Clover on ${social.label}`}
                    className="grid size-[38px] place-items-center rounded-full border border-border/80 bg-card/70 text-fg-soft shadow-[var(--shadow-outline)] transition-[translate,color,background-color,border-color] duration-200 ease-out hover:-translate-y-0.5 hover:border-border hover:bg-card hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
                  >
                    <social.icon
                      aria-hidden="true"
                      className="size-[18px]"
                      stroke={1.8}
                    />
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Link columns */}
          <nav aria-label="Footer" className="min-w-0">
            <div className="grid grid-cols-2 gap-x-7 gap-y-[38px] sm:grid-cols-4 sm:gap-y-8">
              {FOOTER_COLUMNS.map((column) => (
                <motion.div
                  key={column.id}
                  variants={fadeUp}
                  className="min-w-0"
                >
                  <h3
                    id={`footer-${column.id}`}
                    className="mb-[17px] text-xs leading-none font-bold tracking-[0.1em] text-muted-foreground uppercase"
                  >
                    {column.title}
                  </h3>
                  <ul
                    aria-labelledby={`footer-${column.id}`}
                    className="flex flex-col items-start gap-[11px]"
                  >
                    {column.links.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          className="inline-block py-px text-[13.5px] leading-[1.45] text-fg-soft transition-colors duration-200 hover:text-foreground focus-visible:rounded-sm focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </nav>
        </motion.div>

        {/* Oversized wordmark fading into the bottom bar */}
        <div
          aria-hidden="true"
          className="pointer-events-none mt-11 flex justify-center overflow-hidden select-none sm:mt-12 lg:mt-[52px]"
        >
          <span className="mb-[-0.05em] block bg-[linear-gradient(to_bottom,color-mix(in_srgb,var(--foreground)_12%,transparent)_4%,transparent_92%)] bg-clip-text pr-[0.06em] pl-[0.08em] font-heading text-[clamp(4.5rem,22vw,17rem)] leading-[0.8] font-bold tracking-[-0.07em] text-transparent [-webkit-background-clip:text]">
            Clover
          </span>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative border-t border-border/80">
        <div className="mx-auto flex w-full max-w-[1120px] flex-col flex-wrap items-start justify-between gap-[15px] px-[18px] pt-5 pb-6 sm:flex-row sm:items-center sm:gap-x-6 sm:gap-y-3 sm:px-6">
          <p className="text-[13px] leading-[1.5] text-fg-soft">
            © 2026 Clover Labs, Inc. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-x-[22px] gap-y-3">
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {FOOTER_LEGAL.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[13px] leading-[1.5] text-fg-soft transition-colors duration-200 hover:text-foreground focus-visible:rounded-sm focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <a
              href="#top"
              className="group inline-flex h-[34px] items-center gap-1.5 rounded-full border border-border bg-card pr-[13px] pl-[14px] text-[12.5px] leading-none font-semibold tracking-[-0.005em] whitespace-nowrap text-foreground shadow-[var(--shadow-outline)] transition-[translate,border-color,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:border-foreground/20 hover:shadow-[var(--shadow-outline-hover)] focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
            >
              Back to top
              <IconArrowUp
                aria-hidden="true"
                className="size-3.5 transition-transform duration-200 group-hover:-translate-y-px motion-reduce:transition-none"
                stroke={2}
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
