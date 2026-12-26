"use client";

import { Fragment } from "react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { IconArrowRight, IconPlayerPlayFilled } from "@tabler/icons-react";
import { CloverMark } from "@/components/brand/clover-mark";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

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

const TRUST_POINTS = [
  "14-day free trial",
  "No credit card required",
  "Cancel anytime",
] as const;

/**
 * Decorative orbit rings behind the panel copy. A handful of lime dots drifts
 * slowly around the centre; the whole graphic is hidden from assistive tech
 * and stops moving when the visitor prefers reduced motion.
 */
function OrbitRings() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1280 900"
      fill="none"
      className="pointer-events-none absolute top-1/2 left-1/2 h-[900px] w-[1280px] max-w-none -translate-x-1/2 -translate-y-1/2 max-sm:h-[760px] max-sm:w-[900px]"
    >
      <circle cx="640" cy="440" r="196" stroke="#B7F34A" strokeOpacity=".2" />
      <circle cx="640" cy="440" r="300" stroke="#B7F34A" strokeOpacity=".13" />
      <circle
        cx="640"
        cy="440"
        r="300"
        stroke="#B7F34A"
        strokeOpacity=".3"
        strokeDasharray="2 12"
        strokeLinecap="round"
      />
      <circle cx="640" cy="440" r="418" stroke="#B7F34A" strokeOpacity=".09" />
      <circle cx="640" cy="440" r="552" stroke="#B7F34A" strokeOpacity=".06" />
      <g
        className="animate-orbit motion-reduce:animate-none"
        style={{ transformOrigin: "640px 440px" }}
      >
        <circle cx="834" cy="212" r="11" fill="#B7F34A" opacity=".14" />
        <circle cx="834" cy="212" r="3.8" fill="#B7F34A" />
        <circle cx="286" cy="662" r="8" fill="#B7F34A" opacity=".12" />
        <circle cx="286" cy="662" r="3" fill="#B7F34A" opacity=".85" />
        <circle cx="542" cy="610" r="2.4" fill="#B7F34A" opacity=".7" />
      </g>
    </svg>
  );
}

/**
 * Closing CTA: a single deep-ink conversion panel that stays dark in both
 * themes, with a soft lime glow, faint dot grid and slow orbit rings behind
 * the copy. Copy inside the panel uses fixed colors so contrast holds in
 * light and dark mode; action buttons keep the theme's primary tokens.
 *
 * The section owns `id="get-started"` so the navbar, hero and pricing links
 * that already point there land on the final call to action.
 */
export function Cta() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="get-started"
      aria-labelledby="cta-heading"
      className="relative scroll-mt-20 bg-background pt-20 pb-24 text-foreground max-lg:pt-16 max-lg:pb-20 max-sm:pt-14 max-sm:pb-16"
    >
      <div className="mx-auto w-full max-w-[1120px] px-6 max-sm:px-[18px]">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: reduceMotion ? 0 : 0.85, ease: EASE }}
          className="relative isolate overflow-hidden rounded-[34px] border border-white/[0.08] bg-[#14180F] px-6 pt-[88px] pb-[90px] text-center shadow-[0_50px_100px_-40px_rgba(23,26,20,0.45),0_18px_36px_-18px_rgba(23,26,20,0.18)] dark:border-[#B7F34A]/15 dark:bg-[#1A2116] dark:shadow-[0_50px_100px_-40px_rgba(0,0,0,0.75),0_0_90px_-30px_rgba(183,243,74,0.16),0_0_0_1px_rgba(183,243,74,0.05)] max-sm:rounded-[28px] max-sm:px-5 max-sm:pt-[62px] max-sm:pb-14"
        >
          {/* Backdrop: soft lime glow, faint dot grid, slowly orbiting dots */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-[235px] left-1/2 h-[580px] w-[840px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(183,243,74,0.25),rgba(183,243,74,0.05)_55%,transparent_78%)] blur-[28px] dark:bg-[radial-gradient(closest-side,rgba(183,243,74,0.2),rgba(183,243,74,0.04)_55%,transparent_78%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(245,247,239,0.11)_1px,transparent_1px)] opacity-85 [background-size:22px_22px] [mask-image:radial-gradient(ellipse_64%_72%_at_50%_44%,#000_0%,transparent_78%)]"
          />
          <OrbitRings />

          {/* Hairline highlight along the top edge */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[5] rounded-[inherit] shadow-[inset_0_1px_0_rgba(255,255,255,0.14)]"
          />

          {/* Small brand badge floating in the corner */}
          <CloverMark className="absolute top-7.5 left-7.5 z-[6] size-11 rounded-[14px] bg-[#B7F34A] text-[#14180F] shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_12px_26px_-10px_rgba(183,243,74,0.55)] [&_svg]:size-6 max-sm:top-5 max-sm:left-5 max-sm:size-9.5 max-sm:rounded-xl max-sm:[&_svg]:size-5" />

          {/* Content */}
          <motion.div
            variants={container}
            initial={reduceMotion ? false : "hidden"}
            whileInView="show"
            viewport={{ once: true, amount: 0.35 }}
            className="relative z-[3] flex flex-col items-center"
          >
            <motion.span
              variants={fadeUp}
              className="inline-flex items-center gap-2 rounded-full border border-[#B7F34A]/30 bg-[#B7F34A]/10 px-3.5 py-[7px] text-[11px] leading-none font-bold tracking-[0.1em] text-[#DDF3BC] uppercase"
            >
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-[#B7F34A]"
              />
              Get started
            </motion.span>

            <motion.h2
              id="cta-heading"
              variants={fadeUp}
              className="mt-5 max-w-[820px] font-heading text-[clamp(1.55rem,7vw,3.125rem)] leading-[1.07] font-bold tracking-[-0.038em] text-balance text-[#F5F7EF]"
            >
              Ready to make every customer feel like your{" "}
              <span className="relative inline-block whitespace-nowrap">
                only customer?
                <svg
                  aria-hidden="true"
                  viewBox="0 0 300 24"
                  preserveAspectRatio="none"
                  fill="none"
                  className="absolute -bottom-[0.13em] left-[1%] h-[0.2em] w-[98%] overflow-visible text-[#B7F34A]"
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
              className="mt-[18px] max-w-[600px] text-[15.5px] leading-[1.65] text-pretty text-[#F5F7EF]/65 max-sm:text-[15px]"
            >
              Join 4,000+ support teams who resolve faster and keep customers
              for good. Getting started takes minutes — and we&rsquo;ll migrate
              your history for free.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-[34px] flex flex-wrap items-center justify-center gap-3 max-sm:w-full max-sm:max-w-[320px] max-sm:flex-col max-sm:items-stretch"
            >
              {/* Placeholder href — swap for the real signup URL */}
              <a
                href="#signup"
                className={cn(
                  buttonVariants({ variant: "default", size: "lg" }),
                  "h-13 gap-2 rounded-full px-6.5 text-[15px] font-semibold tracking-[-0.01em] shadow-[var(--shadow-btn)] hover:-translate-y-0.5 hover:bg-primary hover:shadow-[var(--shadow-btn-hover)] focus-visible:border-transparent focus-visible:ring-[#B7F34A]/60 active:translate-y-0 max-sm:w-full",
                )}
              >
                Start free trial
                <IconArrowRight
                  aria-hidden="true"
                  className="size-[17px] transition-transform duration-200 group-hover/button:translate-x-0.75"
                  stroke={2}
                />
              </a>

              {/* Placeholder href — swap for the real demo booking URL */}
              <a
                href="#book-a-demo"
                className="group inline-flex h-13 items-center justify-center gap-2.5 rounded-full border border-white/[0.16] bg-white/[0.045] pr-6 pl-2.5 text-[15px] font-semibold tracking-[-0.01em] whitespace-nowrap text-[#F5F7EF] shadow-[0_1px_2px_rgba(0,0,0,0.25)] transition-[translate,border-color,background-color] duration-200 ease-out hover:-translate-y-0.5 hover:border-white/[0.26] hover:bg-white/[0.07] active:translate-y-0 focus-visible:ring-3 focus-visible:ring-[#B7F34A]/50 focus-visible:outline-none max-sm:w-full"
              >
                <span
                  aria-hidden="true"
                  className="grid size-6 flex-none place-items-center rounded-full bg-[#B7F34A]/15 text-[#B7F34A]"
                >
                  <IconPlayerPlayFilled className="ml-px size-3" />
                </span>
                Book a demo
              </a>
            </motion.div>

            <motion.p
              variants={fadeUp}
              className="mt-[18px] flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1.5 text-[13px] leading-[1.4] text-[#F5F7EF]/50 max-sm:gap-x-2 max-sm:gap-y-1 max-sm:text-[12.5px]"
            >
              {TRUST_POINTS.map((point, index) => (
                <Fragment key={point}>
                  {index > 0 && (
                    <i
                      aria-hidden="true"
                      className="size-[3px] flex-none rounded-full bg-current opacity-55"
                    />
                  )}
                  <span>{point}</span>
                </Fragment>
              ))}
            </motion.p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
