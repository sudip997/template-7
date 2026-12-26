import { IconStar, IconStarFilled } from "@tabler/icons-react";
import { cn } from "@/lib/utils";
import type { Testimonial } from "./data";

/**
 * One testimonial card used inside the customers carousel. The author
 * footer is pinned to the bottom with `mt-auto`, so cards of different
 * quote lengths stay aligned when stretched by the flex track.
 */
export function TestimonialCard({
  testimonial,
}: {
  testimonial: Testimonial;
}) {
  return (
    <figure className="flex h-full w-full flex-col rounded-[22px] border border-border bg-card p-5 text-left shadow-[var(--shadow-outline)] transition-[translate,border-color,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:border-primary/40 hover:shadow-[var(--shadow-outline-hover)] sm:rounded-[24px] sm:p-6">
      {/* Rating + company wordmark */}
      <div className="flex items-center justify-between gap-3">
        <span
          role="img"
          aria-label={`Rated ${testimonial.rating} out of 5`}
          className="inline-flex flex-none items-center gap-0.5"
        >
          {Array.from({ length: 5 }).map((_, index) => {
            const filled = index < testimonial.rating;

            return filled ? (
              <IconStarFilled
                key={index}
                aria-hidden="true"
                className="size-3.5 text-star"
              />
            ) : (
              <IconStar
                key={index}
                aria-hidden="true"
                className="size-3.5 text-muted-foreground/30"
              />
            );
          })}
        </span>

        <span
          className={cn(
            "min-w-0 truncate font-heading leading-none text-muted-foreground",
            testimonial.wordmarkClassName,
          )}
        >
          {testimonial.company}
          {testimonial.companySuffix ? (
            <>
              {" "}
              <span className="font-medium">{testimonial.companySuffix}</span>
            </>
          ) : null}
        </span>
      </div>

      {/* Quote */}
      <blockquote className="mt-5 mb-6 font-heading text-base leading-[1.58] font-semibold tracking-[-0.015em] text-pretty text-foreground sm:text-[17px]">
        &ldquo;{testimonial.quote}&rdquo;
      </blockquote>

      {/* Author */}
      <figcaption className="mt-auto flex items-center gap-3 border-t border-border/75 pt-4.5">
        <span
          aria-hidden="true"
          className={cn(
            "inline-grid size-10 flex-none place-items-center rounded-full font-heading text-xs leading-none font-bold tracking-[0.01em]",
            testimonial.avatarClassName,
          )}
        >
          {testimonial.initials}
        </span>
        <span className="flex min-w-0 flex-col">
          <span className="text-sm leading-tight font-semibold tracking-[-0.005em] text-foreground">
            {testimonial.name}
          </span>
          <span className="mt-0.5 text-[12.5px] leading-[1.35] text-muted-foreground">
            {testimonial.role}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}
