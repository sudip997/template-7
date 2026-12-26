"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { IconArrowLeft, IconArrowRight } from "@tabler/icons-react";
import { cn } from "@/lib/utils";
import { TESTIMONIALS } from "./testimonials/data";
import { TestimonialCard } from "./testimonials/testimonial-card";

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

/** Matches the CSS card widths: 1 col below md, 2 at md, 3 at lg. */
function getItemsPerView() {
  if (typeof window === "undefined") return 3;
  if (window.matchMedia("(min-width: 1024px)").matches) return 3;
  if (window.matchMedia("(min-width: 768px)").matches) return 2;
  return 1;
}

function subscribeToBreakpoint(onChange: () => void) {
  window.addEventListener("resize", onChange);
  return () => window.removeEventListener("resize", onChange);
}

/**
 * First card index shown on each page. The last page is clamped to the end
 * of the list so it is always full (e.g. 2-per-view over 9 cards lands on
 * 0, 2, 4, 6, 7).
 */
function getPageStarts(total: number, perView: number) {
  const pages = Math.max(1, Math.ceil(total / perView));
  const maxStart = Math.max(0, total - perView);
  const starts: number[] = [];

  for (let page = 0; page < pages; page++) {
    const start = Math.min(page * perView, maxStart);
    if (starts[starts.length - 1] !== start) starts.push(start);
  }

  return starts;
}

/**
 * Testimonials: a responsive grid carousel. Desktop shows three cards at a
 * time, tablet two and mobile one. The track uses native scroll-snap for
 * swipe/trackpad gestures, while arrows and dots page through the cards.
 */
export function Testimonials() {
  const reduceMotion = useReducedMotion();
  const perView = useSyncExternalStore(
    subscribeToBreakpoint,
    getItemsPerView,
    () => 3,
  );
  const [pageIndex, setPageIndex] = useState(0);
  const [lastPerView, setLastPerView] = useState(perView);
  const viewportRef = useRef<HTMLDivElement>(null);
  const scrollRaf = useRef(0);

  const pageStarts = useMemo(
    () => getPageStarts(TESTIMONIALS.length, perView),
    [perView],
  );
  const activePage = Math.min(pageIndex, pageStarts.length - 1);

  // A different column count is a different pagination: return to page one.
  // Adjusting state during render avoids an extra committed render with a
  // stale page index before the reset effect runs.
  if (lastPerView !== perView) {
    setLastPerView(perView);
    setPageIndex(0);
  }

  useEffect(() => {
    viewportRef.current?.scrollTo({ left: 0, behavior: "auto" });
  }, [perView]);

  useEffect(() => {
    return () => {
      if (scrollRaf.current) cancelAnimationFrame(scrollRaf.current);
    };
  }, []);

  /** Scroll offset (relative to the first card) for a page position. */
  const getPageLeft = useCallback(
    (position: number) => {
      const viewport = viewportRef.current;
      if (!viewport) return 0;

      const slides = viewport.querySelectorAll<HTMLElement>(
        "[data-testimonial-slide]",
      );
      const slide = slides[pageStarts[position] ?? 0];
      const first = slides[0];
      if (!slide || !first) return 0;

      return slide.offsetLeft - first.offsetLeft;
    },
    [pageStarts],
  );

  const goToPage = (nextIndex: number) => {
    if (nextIndex < 0 || nextIndex >= pageStarts.length) return;

    setPageIndex(nextIndex);
    viewportRef.current?.scrollTo({
      left: getPageLeft(nextIndex),
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  // Update dots and arrow states after a swipe or trackpad scroll.
  const onScroll = () => {
    if (scrollRaf.current) return;

    scrollRaf.current = requestAnimationFrame(() => {
      scrollRaf.current = 0;

      const viewport = viewportRef.current;
      if (!viewport) return;

      const x = viewport.scrollLeft;
      let closest = 0;
      let closestDistance = Number.POSITIVE_INFINITY;

      pageStarts.forEach((_, position) => {
        const distance = Math.abs(getPageLeft(position) - x);
        if (distance < closestDistance) {
          closestDistance = distance;
          closest = position;
        }
      });

      setPageIndex((current) => (current === closest ? current : closest));
    });
  };

  const atStart = activePage <= 0;
  const atEnd = activePage >= pageStarts.length - 1;

  return (
    <section
      id="customers"
      aria-labelledby="testimonials-heading"
      className="relative scroll-mt-20 overflow-hidden bg-background pt-20 pb-24 text-foreground max-lg:pt-16 max-lg:pb-20 max-sm:pt-14 max-sm:pb-16"
    >
      {/* Backdrop: soft lime glow + faint dot grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[150px] left-1/2 h-[600px] w-[980px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)] opacity-70 blur-[70px] max-sm:-top-[100px] max-sm:h-[420px] max-sm:w-[560px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(var(--dot)_1px,transparent_1px)] opacity-80 [background-size:20px_20px] [mask-image:radial-gradient(ellipse_58%_42%_at_50%_46%,#000_0%,transparent_74%)]"
      />

      <div className="relative mx-auto w-full max-w-[1120px] px-6 max-sm:px-[18px]">
        {/* Section header */}
        <motion.div
          variants={container}
          initial={reduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          className="flex flex-col items-center text-center"
        >
          <motion.span
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-accent px-3.5 py-[7px] text-[11px] leading-none font-bold tracking-[0.1em] text-lime-ink uppercase"
          >
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-primary"
            />
            Customers
          </motion.span>

          <motion.h2
            id="testimonials-heading"
            variants={fadeUp}
            className="mt-5 max-w-[760px] font-heading text-[clamp(1.55rem,7vw,3.125rem)] leading-[1.07] font-bold tracking-[-0.038em] text-balance text-foreground"
          >
            Loved by teams who love their{" "}
            <span className="relative inline-block whitespace-nowrap">
              customers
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
            .
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="mt-[18px] max-w-[600px] text-[15.5px] leading-[1.65] text-pretty text-fg-soft max-sm:text-[15px]"
          >
            From five-person startups to global support teams, thousands of
            teams use Clover to turn frustrated customers into loyal fans —
            here&rsquo;s what a few of them have to say.
          </motion.p>
        </motion.div>

        {/* Carousel */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: reduceMotion ? 0 : 0.85,
            delay: reduceMotion ? 0 : 0.18,
            ease: EASE,
          }}
          className="relative mt-8 sm:mt-11 lg:mt-[46px]"
        >
          <div
            ref={viewportRef}
            id="testimonials-viewport"
            role="region"
            aria-roledescription="carousel"
            aria-label="Customer testimonials"
            tabIndex={0}
            onScroll={onScroll}
            className="-mx-2.5 -mt-3 -mb-6 snap-x snap-mandatory scroll-px-2.5 overflow-x-auto overflow-y-hidden px-2.5 pt-3 pb-6 outline-none [scrollbar-width:none] focus-visible:rounded-[24px] focus-visible:ring-3 focus-visible:ring-ring/50 [&::-webkit-scrollbar]:hidden"
          >
            <ul className="m-0 flex list-none items-stretch gap-4 p-0 lg:gap-5">
              {TESTIMONIALS.map((testimonial, index) => (
                <li
                  key={testimonial.id}
                  data-testimonial-slide
                  aria-roledescription="slide"
                  aria-label={`${index + 1} of ${TESTIMONIALS.length}`}
                  className="flex min-w-0 shrink-0 basis-full snap-start snap-always md:basis-[calc((100%_-_16px)/2)] lg:basis-[calc((100%_-_40px)/3)]"
                >
                  <TestimonialCard testimonial={testimonial} />
                </li>
              ))}
            </ul>
          </div>

          {/* Controls */}
          <div className="mt-7 flex items-center justify-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => goToPage(activePage - 1)}
              disabled={atStart}
              aria-label="Previous testimonials"
              aria-controls="testimonials-viewport"
              className="inline-grid size-10 flex-none cursor-pointer place-items-center rounded-full border border-border bg-card text-foreground shadow-[var(--shadow-outline)] transition-[translate,opacity,border-color,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:border-foreground/20 hover:shadow-[var(--shadow-outline-hover)] active:translate-y-0 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-35 max-sm:size-9.5"
            >
              <IconArrowLeft
                aria-hidden="true"
                className="size-[18px]"
                stroke={1.9}
              />
            </button>

            <div
              role="group"
              aria-label="Testimonial pages"
              className="mx-0.5 flex items-center gap-0.5"
            >
              {pageStarts.map((_, position) => {
                const active = position === activePage;

                return (
                  <button
                    key={position}
                    type="button"
                    onClick={() => goToPage(position)}
                    aria-label={`Show testimonial page ${position + 1}`}
                    aria-current={active ? "true" : undefined}
                    className="group/dot grid h-7 cursor-pointer place-items-center rounded-full px-[3px] focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "block h-1.5 rounded-full transition-[width,background-color] duration-300 ease-out",
                        active
                          ? "w-[22px] bg-primary"
                          : "w-1.5 bg-muted-foreground/40 group-hover/dot:bg-muted-foreground/70",
                      )}
                    />
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => goToPage(activePage + 1)}
              disabled={atEnd}
              aria-label="Next testimonials"
              aria-controls="testimonials-viewport"
              className="inline-grid size-10 flex-none cursor-pointer place-items-center rounded-full border border-border bg-card text-foreground shadow-[var(--shadow-outline)] transition-[translate,opacity,border-color,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:border-foreground/20 hover:shadow-[var(--shadow-outline-hover)] active:translate-y-0 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-35 max-sm:size-9.5"
            >
              <IconArrowRight
                aria-hidden="true"
                className="size-[18px]"
                stroke={1.9}
              />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
