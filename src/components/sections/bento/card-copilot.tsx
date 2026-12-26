"use client";

import { IconCheck, IconSparkles } from "@tabler/icons-react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import { BentoCard } from "../bento-card";

const TEAM = [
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
] as const;

const TONES = [
  { label: "Friendly", active: true },
  { label: "Confident", active: false },
  { label: "Concise", active: false },
] as const;

/**
 * Card 2 — Copilot replies: 5 cols on desktop (top-right slot),
 * one of two tablet columns, full width on mobile.
 * Visual: "Tone studio" — a rotating voice medallion with match score,
 * reply-tone chips and a learned-from-team row.
 */
export function CardCopilot() {
  const reduceMotion = useReducedMotion();

  return (
    <BentoCard className="lg:col-span-5">
      {/* Card header */}
      <div className="flex items-start gap-3">
        <span className="grid size-9 flex-none place-items-center rounded-[11px] bg-accent text-lime-ink">
          <IconSparkles className="size-[19px]" stroke={1.9} />
        </span>
        <div className="min-w-0">
          <h3 className="font-heading text-[17px] leading-9 font-bold tracking-[-0.02em]">
            Copilot replies
          </h3>
          <p className="mt-1.5 text-[13.5px] leading-[1.55] text-fg-soft">
            On-brand drafts written in your tone — you always stay in control.
          </p>
        </div>
      </div>

      {/* Tone studio */}
      <div
        role="img"
        aria-label="Voice profile: 96% match with your brand tone, Friendly selected, learned from 1,240 team replies."
        className="mt-auto flex items-center gap-4 pt-4 sm:gap-[18px]"
      >
        {/* Voice medallion */}
        <div
          aria-hidden="true"
          className="relative grid size-[88px] flex-none place-items-center sm:size-[108px]"
        >
          <span className="absolute -inset-3.5 rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)]" />
          <motion.span
            className="absolute inset-1 rounded-full border-[1.5px] border-dashed border-primary/60"
            animate={reduceMotion ? { rotate: 0 } : { rotate: 360 }}
            transition={
              reduceMotion
                ? { duration: 0 }
                : { duration: 26, ease: "linear", repeat: Infinity }
            }
          >
            <span className="absolute -top-1 left-1/2 size-2 -translate-x-1/2 rounded-full bg-primary ring-[3px] ring-primary/25" />
          </motion.span>
          <span className="relative grid size-[60px] place-items-center rounded-full bg-linear-to-br from-primary to-[#5f9a16] text-primary-foreground shadow-[0_16px_30px_-16px_var(--lime-glow),inset_0_1px_0_rgba(255,255,255,0.38)] sm:size-[72px] dark:to-[#8bcb28]">
            <IconSparkles className="size-7 sm:size-[34px]" stroke={1.7} />
          </span>
          <span className="absolute -right-2 -bottom-0.5 rounded-full border border-primary/40 bg-card px-2 py-1 font-heading text-[10.5px] leading-none font-bold tracking-[-0.01em] whitespace-nowrap text-lime-ink shadow-[0_10px_20px_-12px_var(--lime-glow)]">
            96% match
          </span>
        </div>

        {/* Tone controls */}
        <div className="min-w-0 flex-1">
          <div className="text-[11px] leading-none font-semibold text-muted-foreground">
            Reply tone
          </div>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {TONES.map((tone) => (
              <span
                key={tone.label}
                className={cn(
                  "inline-flex h-[26px] items-center gap-[5px] rounded-full border px-2.5 text-[11px] leading-none font-semibold whitespace-nowrap",
                  tone.active
                    ? "border-primary/55 bg-accent text-lime-ink"
                    : "border-border bg-surface text-fg-soft",
                )}
              >
                {tone.active && (
                  <span className="size-1.5 flex-none rounded-full bg-primary" />
                )}
                {tone.label}
                {tone.active && (
                  <IconCheck className="size-3 flex-none" stroke={2.4} />
                )}
              </span>
            ))}
          </div>

          <div className="mt-3 flex items-center gap-2">
            <span className="flex flex-none">
              {TEAM.map((member, index) => (
                <span
                  key={member.initials}
                  className={cn(
                    "grid size-5 place-items-center rounded-full font-heading text-[7px] leading-none font-bold tracking-[0.01em]",
                    index > 0 && "-ml-1",
                    member.className,
                  )}
                >
                  {member.initials}
                </span>
              ))}
            </span>
            <span className="text-[10.5px] leading-[1.4] text-muted-foreground">
              Learned from{" "}
              <strong className="font-semibold text-fg-soft">
                1,240 team replies
              </strong>
            </span>
          </div>
        </div>
      </div>
    </BentoCard>
  );
}
