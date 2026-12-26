"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import {
  IconArrowRight,
  IconMoodSmile,
  IconPlayerPlayFilled,
  IconStarFilled,
  IconTrendingUp,
} from "@tabler/icons-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { HeroDashboard } from "./hero-dashboard";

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

const proofAvatars = [
  {
    initials: "MC",
    className:
      "bg-[#FCE3D2] text-[#8A4A24] dark:bg-[#4A2E1F] dark:text-[#FFD2B3]",
  },
  {
    initials: "DR",
    className:
      "bg-[#DCE7FF] text-[#34528A] dark:bg-[#243352] dark:text-[#BDD3FF]",
  },
  {
    initials: "SM",
    className:
      "bg-[#E9E0FF] text-[#5B3C99] dark:bg-[#33284F] dark:text-[#D9C8FF]",
  },
  {
    initials: "JP",
    className:
      "bg-[#D7F2E2] text-[#1F6A4A] dark:bg-[#1E3D30] dark:text-[#B4ECCF]",
  },
];

function FloatCard({
  className,
  delay,
  bobDuration,
  children,
}: {
  className?: string;
  delay: number;
  bobDuration: number;
  children: ReactNode;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={cn("absolute z-[6] max-[720px]:hidden", className)}
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      <motion.div
        className="rounded-[18px] border border-border bg-card/90 text-left shadow-[var(--shadow-float)] backdrop-blur-md"
        animate={reduceMotion ? undefined : { y: [0, -7, 0] }}
        transition={
          reduceMotion
            ? undefined
            : {
                duration: bobDuration,
                repeat: Infinity,
                ease: "easeInOut",
                delay: delay + 1.2,
              }
        }
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-background pt-28 text-foreground max-sm:pt-24">
      {/* Backdrop: grid + soft lime glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,var(--grid)_1px,transparent_1px),linear-gradient(to_bottom,var(--grid)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_75%_52%_at_50%_26%,#000_15%,transparent_72%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[-220px] left-1/2 h-[400px] w-[780px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)] blur-[70px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[420px] left-1/2 h-[560px] w-[1040px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)] opacity-85 blur-[70px]"
      />

      <motion.div
        variants={container}
        initial={reduceMotion ? false : "hidden"}
        animate="show"
        className="relative z-[2] mx-auto flex max-w-[1120px] flex-col items-center px-6 text-center max-sm:px-[18px]"
      >
        {/* Announcement badge */}
        <motion.span
          variants={fadeUp}
          className="inline-flex items-center gap-2 rounded-full border border-border bg-card py-1.5 pr-3.5 pl-1.5 text-[13px] leading-tight font-medium whitespace-nowrap text-fg-soft shadow-[var(--shadow-badge)] max-sm:gap-1.5 max-sm:pr-3 max-sm:text-xs"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-2.5 py-1 text-[11px] font-bold tracking-[0.06em] text-lime-ink uppercase">
            <span className="size-1.5 rounded-full bg-primary motion-safe:animate-pulse-ring" />
            New
          </span>
          <span className="max-sm:hidden">
            Meet Copilot — AI replies that sound like you
          </span>
          <span className="hidden max-sm:inline">
            AI replies that sound like you
          </span>
          <IconArrowRight
            className="size-3.5 flex-none text-muted-foreground"
            stroke={2}
          />
        </motion.span>

        {/* Headline */}
        <motion.h1
          variants={fadeUp}
          className="mt-7 max-w-[1020px] font-heading text-[clamp(2.55rem,5.6vw,4.7rem)] leading-[1.06] font-bold tracking-[-0.038em] text-balance text-foreground"
        >
          Make every customer feel like your{" "}
          <span className="relative inline-block whitespace-nowrap">
            only customer.
            <svg
              aria-hidden="true"
              viewBox="0 0 300 24"
              preserveAspectRatio="none"
              fill="none"
              className="absolute -bottom-[0.16em] left-[2%] h-[0.24em] w-[96%] overflow-visible text-primary"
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
        </motion.h1>

        {/* Subcopy */}
        <motion.p
          variants={fadeUp}
          className="mt-6 max-w-[640px] text-[clamp(1rem,1.25vw,1.15rem)] leading-[1.65] text-pretty text-fg-soft"
        >
          Clover brings conversations, tickets, and AI-assisted replies into one
          calm workspace — so your team resolves faster and customers stay for
          good.
        </motion.p>

        {/* Calls to action */}
        <motion.div
          variants={fadeUp}
          className="mt-[34px] flex flex-wrap items-center justify-center gap-3 max-sm:w-full max-sm:max-w-[340px] max-sm:flex-col max-sm:items-stretch"
        >
          <a
            href="#get-started"
            className={cn(
              buttonVariants({ variant: "default", size: "lg" }),
              "h-13 gap-2 rounded-full px-6.5 text-[15px] font-semibold tracking-[-0.01em] shadow-[var(--shadow-btn)] hover:-translate-y-0.5 hover:bg-primary hover:shadow-[var(--shadow-btn-hover)] active:translate-y-0",
            )}
          >
            Start free trial
            <IconArrowRight
              className="size-[17px] transition-transform duration-200 group-hover/button:translate-x-0.75"
              stroke={2}
            />
          </a>
          <a
            href="#book-a-demo"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "h-13 gap-2 rounded-full border-border bg-card px-6.5 text-[15px] font-semibold tracking-[-0.01em] text-foreground shadow-[var(--shadow-outline)] hover:-translate-y-0.5 hover:border-foreground/20 hover:bg-card hover:text-foreground hover:shadow-[var(--shadow-outline-hover)] active:translate-y-0 dark:border-border dark:bg-card dark:hover:bg-card",
            )}
          >
            <span className="-ml-2 grid size-6 flex-none place-items-center rounded-full bg-accent text-lime-ink">
              <IconPlayerPlayFilled className="ml-px size-3" />
            </span>
            Book a demo
          </a>
        </motion.div>

        {/* Micro trust */}
        <motion.div
          variants={fadeUp}
          className="mt-[18px] flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1.5 text-[13px] text-muted-foreground"
        >
          <span>14-day free trial</span>
          <i
            aria-hidden="true"
            className="size-[3px] rounded-full bg-current opacity-55"
          />
          <span>No credit card required</span>
          <i
            aria-hidden="true"
            className="size-[3px] rounded-full bg-current opacity-55"
          />
          <span>Cancel anytime</span>
        </motion.div>

        {/* Social proof */}
        <motion.div
          variants={fadeUp}
          className="mt-[26px] flex flex-wrap items-center justify-center gap-3.5 max-sm:flex-col"
        >
          <div className="flex" aria-hidden="true">
            {proofAvatars.map((avatar) => (
              <span
                key={avatar.initials}
                className={cn(
                  "-ml-[9px] inline-grid size-8.5 flex-none place-items-center rounded-full border-2 border-background font-heading text-[10.5px] leading-none font-bold tracking-[0.01em] first:ml-0",
                  avatar.className,
                )}
              >
                {avatar.initials}
              </span>
            ))}
            <span className="-ml-[9px] inline-grid size-8.5 flex-none place-items-center rounded-full border-2 border-background bg-foreground font-heading text-[9.5px] leading-none font-bold text-background">
              +2k
            </span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <div
              className="flex items-center gap-0.5 text-star"
              aria-hidden="true"
            >
              {Array.from({ length: 5 }).map((_, index) => (
                <IconStarFilled key={index} className="size-[15px]" />
              ))}
            </div>
            <p className="text-[13.5px] leading-[1.3] text-muted-foreground">
              <strong className="font-semibold text-foreground">4.9/5</strong>{" "}
              from 4,000+ support teams
            </p>
          </div>
        </motion.div>
      </motion.div>

      {/* Product preview */}
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.35, ease: EASE }}
        className="relative z-[3] mx-auto mt-18 w-full max-w-[1320px] px-14 max-[720px]:mt-11 max-[720px]:px-3.5"
      >
        <div
          role="img"
          aria-label="Preview of the Clover support inbox: an open conversation with a Copilot-suggested reply, a 98.6% CSAT score, and 64% of conversations resolved by AI."
          className="relative mx-auto max-w-[1120px]"
        >
          {/* Floating stat: CSAT */}
          {/* <FloatCard
            delay={0.85}
            bobDuration={7}
            className="top-[-42px] right-[-56px] max-[1240px]:right-[-14px] max-[960px]:top-[-46px] max-[960px]:right-[-8px]"
          >
            <div className="flex min-w-[212px] flex-col gap-2.5 px-4 py-3.5">
              <div className="flex items-center gap-2.5">
                <span className="grid size-9 flex-none place-items-center rounded-[11px] bg-accent text-lime-ink">
                  <IconMoodSmile className="size-[18px]" stroke={1.8} />
                </span>
                <div>
                  <div className="text-[11.5px] leading-[1.2] font-medium text-muted-foreground">
                    CSAT score
                  </div>
                  <div className="mt-[3px] font-heading text-[21px] leading-[1.1] font-bold tracking-[-0.03em] text-foreground">
                    98.6%
                  </div>
                </div>
                <svg
                  viewBox="0 0 72 26"
                  fill="none"
                  aria-hidden="true"
                  className="ml-auto h-[26px] w-16"
                >
                  <path
                    d="M2 22C8 21 11 15 17 16C23 17 25 20 31 15C37 10 39 12 45 11C51 10 55 6 60 7C64 8 66 4 68 4"
                    stroke="var(--star)"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                  <circle cx="68" cy="4" r="3.2" fill="var(--star)" />
                </svg>
              </div>
              <div className="flex items-center gap-[7px] border-t border-dashed border-border pt-2.5">
                <span className="inline-flex items-center gap-[3px] rounded-[7px] bg-accent px-[7px] py-[3px] text-[11px] font-bold whitespace-nowrap text-lime-ink">
                  <IconTrendingUp className="size-3" stroke={2.4} />
                  +4.2%
                </span>
                <span className="text-[11.5px] text-muted-foreground">vs last month</span>
              </div>
            </div>
          </FloatCard> */}

          {/* Floating stat: AI resolved */}
          {/* <FloatCard
            delay={1}
            bobDuration={8.5}
            className="bottom-[118px] left-[-58px] max-[1240px]:left-[-16px] max-[960px]:bottom-[126px] max-[960px]:left-[-10px]"
          >
            <div className="flex items-center gap-3 px-4 py-3.5">
              <div className="relative size-13 flex-none">
                <svg viewBox="0 0 44 44" aria-hidden="true" className="size-full -rotate-90">
                  <circle
                    cx="22"
                    cy="22"
                    r="18"
                    fill="none"
                    strokeWidth="5"
                    className="stroke-surface-2"
                  />
                  <circle
                    cx="22"
                    cy="22"
                    r="18"
                    fill="none"
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeDasharray="72.3 113.1"
                    className="stroke-primary"
                  />
                </svg>
                <span className="absolute inset-0 grid place-items-center font-heading text-xs font-bold text-foreground">
                  64%
                </span>
              </div>
              <div>
                <div className="text-[11.5px] leading-[1.2] font-medium text-muted-foreground">
                  AI resolved
                </div>
                <div className="mt-[3px] font-heading text-[17px] font-bold tracking-[-0.02em] text-foreground">
                  2.3× faster
                </div>
                <div className="text-[11.5px] text-muted-foreground">than manual triage</div>
              </div>
            </div>
          </FloatCard> */}

          <HeroDashboard />

          {/* Soft fade into the next section */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-[7] h-[104px] bg-[linear-gradient(to_bottom,transparent,var(--background)_92%)] max-[720px]:h-[60px]"
          />
        </div>
      </motion.div>
    </section>
  );
}
