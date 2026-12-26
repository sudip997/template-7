"use client";

import { IconArrowRight, IconPlus } from "@tabler/icons-react";
import {
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { FaqEntry } from "./data";

/**
 * One FAQ row: a full-width button trigger with a rotating plus icon and an
 * animated answer panel. All positioning is handled by the surrounding card,
 * so rows only need padding and a bottom divider.
 */
export function FaqItem({ item }: { item: FaqEntry }) {
  return (
    <AccordionItem
      value={item.id}
      className="transition-colors duration-300 data-[open]:bg-accent/25 dark:data-[open]:bg-accent/30"
    >
      <AccordionHeader className="m-0">
        <AccordionTrigger className="gap-5 px-5 py-[18px] hover:bg-surface/60 data-[panel-open]:hover:bg-transparent sm:px-6 sm:py-5">
          <span className="min-w-0 font-heading text-[15px] leading-[1.45] font-semibold tracking-[-0.015em] text-pretty text-foreground sm:text-[15.5px]">
            {item.question}
          </span>

          <span
            aria-hidden="true"
            className="grid size-8 flex-none place-items-center rounded-full border border-border bg-surface text-fg-soft transition-[rotate,background-color,border-color,color] duration-300 ease-out group-aria-expanded/accordion-trigger:rotate-45 group-aria-expanded/accordion-trigger:border-primary group-aria-expanded/accordion-trigger:bg-primary group-aria-expanded/accordion-trigger:text-primary-foreground motion-reduce:transition-none"
          >
            <IconPlus className="size-4" stroke={2.1} />
          </span>
        </AccordionTrigger>
      </AccordionHeader>

      <AccordionPanel keepMounted className="group/panel">
        <div className="-translate-y-1 px-5 pb-5 opacity-0 transition-[translate,opacity] duration-300 ease-out group-data-[open]/panel:translate-y-0 group-data-[open]/panel:opacity-100 sm:px-6 sm:pr-14 sm:pb-6 motion-reduce:transition-none">
          <p className="max-w-[56ch] text-[14.5px] leading-[1.7] text-pretty text-fg-soft">
            {item.answer}
          </p>

          {item.link ? (
            <a
              href={item.link.href}
              className="group/faq-link mt-3 inline-flex items-center gap-1.5 rounded-sm text-[13.5px] font-semibold text-foreground underline decoration-primary decoration-2 underline-offset-4 transition-colors duration-200 hover:text-lime-ink focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
            >
              {item.link.label}
              <IconArrowRight
                aria-hidden="true"
                className="size-[15px] transition-transform duration-200 group-hover/faq-link:translate-x-0.5 motion-reduce:transition-none"
                stroke={2}
              />
            </a>
          ) : null}
        </div>
      </AccordionPanel>
    </AccordionItem>
  );
}
