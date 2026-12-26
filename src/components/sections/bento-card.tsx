"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Shared bento card frame: surface, border, radius, hover treatment and
 * the scroll-in reveal. Each card supplies its own grid placement
 * classes and inner content.
 */
export function BentoCard({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: reduceMotion ? 0 : 0.8, ease: EASE }}
      className={cn(
        "group relative flex min-w-0 flex-col overflow-hidden rounded-[22px] border border-border bg-card p-5 text-left text-foreground shadow-[var(--shadow-outline)] transition-[border-color,box-shadow] duration-300 hover:border-primary/35 hover:shadow-[var(--shadow-outline-hover)] sm:rounded-[26px] sm:p-6",
        className,
      )}
    >
      {children}
    </motion.article>
  );
}
