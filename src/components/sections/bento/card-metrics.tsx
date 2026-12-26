"use client";

import { IconCaretUpFilled, IconChartBar } from "@tabler/icons-react";
import { motion, useReducedMotion } from "motion/react";
import { BentoCard } from "../bento-card";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const MONTHS = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const GRID_LINES = [18, 40, 62];

const LINE_PATH =
  "M0 64 C 30 62, 45 50, 70 52 S 110 58, 135 46 S 175 36, 200 40 S 240 32, 265 24 S 315 22, 360 12";

const AREA_PATH = `${LINE_PATH} L 360 78 L 0 78 Z`;

/**
 * Card 3 — Metrics that matter: 5 cols on desktop (second right-hand
 * slot, below Copilot replies), one of two tablet columns, full width
 * on mobile.
 */
export function CardMetrics() {
  const reduceMotion = useReducedMotion();

  return (
    <BentoCard className="lg:col-span-5">
      {/* Card header */}
      <div className="flex items-start gap-3">
        <span className="grid size-9 flex-none place-items-center rounded-[11px] bg-accent text-lime-ink">
          <IconChartBar className="size-[19px]" stroke={1.9} />
        </span>
        <div className="min-w-0">
          <h3 className="font-heading text-[17px] leading-9 font-bold tracking-[-0.02em]">
            Metrics that matter
          </h3>
          <p className="mt-1.5 text-[13.5px] leading-[1.55] text-fg-soft">
            Live CSAT, response times, and resolution trends — no spreadsheets
            required.
          </p>
        </div>
      </div>

      {/* CSAT highlight + trend */}
      <div className="mt-auto pt-3">
        <div className="flex flex-wrap items-end justify-between gap-x-2.5 gap-y-1.5">
          <div>
            <div className="text-[11.5px] leading-none font-medium text-muted-foreground">
              CSAT score
            </div>
            <div className="mt-0.5 font-heading text-[34px] leading-[1.05] font-bold tracking-[-0.04em] min-[360px]:text-[38px]">
              98.6%
            </div>
          </div>
          <span className="mb-[5px] inline-flex items-center gap-1 rounded-lg bg-accent px-1.5 py-1 text-[10.5px] leading-none font-bold whitespace-nowrap text-lime-ink min-[360px]:px-2 min-[360px]:text-[11px]">
            <IconCaretUpFilled
              className="size-2.5 flex-none"
              aria-hidden="true"
            />
            +4.2% vs last month
          </span>
        </div>

        <div
          role="img"
          aria-label="CSAT trend from July to December, climbing steadily to 98.6%."
          className="relative mt-2"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 360 78"
            preserveAspectRatio="none"
            className="block h-[78px] w-full"
          >
            <defs>
              <linearGradient
                id="metrics-trend-fill"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="0"
                  stopColor="var(--primary)"
                  stopOpacity="0.26"
                />
                <stop offset="1" stopColor="var(--primary)" stopOpacity="0" />
              </linearGradient>
            </defs>

            {GRID_LINES.map((y) => (
              <line
                key={y}
                x1="0"
                y1={y}
                x2="360"
                y2={y}
                stroke="var(--border)"
                strokeWidth={1}
                strokeDasharray="3 5"
                vectorEffect="non-scaling-stroke"
              />
            ))}

            <motion.path
              d={AREA_PATH}
              fill="url(#metrics-trend-fill)"
              initial={reduceMotion ? false : { opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{
                duration: reduceMotion ? 0 : 0.9,
                delay: reduceMotion ? 0 : 0.3,
                ease: EASE,
              }}
            />

            <motion.path
              d={LINE_PATH}
              fill="none"
              stroke="var(--primary)"
              strokeWidth={2.5}
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{
                duration: reduceMotion ? 0 : 1.1,
                delay: reduceMotion ? 0 : 0.1,
                ease: EASE,
              }}
            />
          </svg>

          <motion.span
            aria-hidden="true"
            className="absolute top-[9px] -right-[3px] size-[9px] rounded-full bg-primary ring-4 ring-primary/25"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.4 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{
              duration: reduceMotion ? 0 : 0.35,
              delay: reduceMotion ? 0 : 0.95,
              ease: EASE,
            }}
          />

          <div
            aria-hidden="true"
            className="mt-1.5 flex justify-between px-0.5 text-[9.5px] leading-none text-muted-foreground"
          >
            {MONTHS.map((month) => (
              <span key={month}>{month}</span>
            ))}
          </div>
        </div>
      </div>
    </BentoCard>
  );
}
