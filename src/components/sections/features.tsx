"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
  type Variants,
} from "motion/react";
import {
  IconArrowRight,
  IconChartBar,
  IconGitBranch,
  IconPlugConnected,
  IconRoute,
} from "@tabler/icons-react";
import { cn } from "@/lib/utils";
import { InsightsPreview } from "./features/preview-insights";
import { IntegrationsPreview } from "./features/preview-integrations";
import { ResolutionPreview } from "./features/preview-resolution";
import { RoutingPreview } from "./features/preview-routing";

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

const FEATURES = [
  {
    id: "integrations",
    label: "Integrations",
    blurb: "Syncs with your favorite tools",
    icon: IconPlugConnected,
    preview: IntegrationsPreview,
  },
  {
    id: "routing",
    label: "Smart routing",
    blurb: "Tickets reach the right agent",
    icon: IconRoute,
    preview: RoutingPreview,
  },
  {
    id: "resolution",
    label: "Resolution flow",
    blurb: "Every question's fastest path",
    icon: IconGitBranch,
    preview: ResolutionPreview,
  },
  {
    id: "insights",
    label: "Insights",
    blurb: "Clarity on every conversation",
    icon: IconChartBar,
    preview: InsightsPreview,
  },
] as const;

type FeatureId = (typeof FEATURES)[number]["id"];

/**
 * Features section: a tabbed feature spotlight. The left rail lists the
 * four pillars of Clover and the right stage crossfades between live
 * product previews. On smaller screens the rail becomes a scrollable
 * pill row above the stage.
 */
export function Features() {
  const reduceMotion = useReducedMotion();
  const [activeId, setActiveId] = useState<FeatureId>("integrations");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const tabListRef = useRef<HTMLDivElement | null>(null);

  const activeIndex = FEATURES.findIndex((feature) => feature.id === activeId);
  const activeFeature = FEATURES[activeIndex] ?? FEATURES[0];
  const ActivePreview = activeFeature.preview;

  // Keep the selected tab fully visible when the rail scrolls horizontally.
  // Only the rail itself scrolls, so the page never jumps on mount.
  useEffect(() => {
    const rail = tabListRef.current;
    const activeTab = tabRefs.current[activeIndex];
    if (!rail || !activeTab || rail.scrollWidth <= rail.clientWidth + 1) return;

    const railRect = rail.getBoundingClientRect();
    const tabRect = activeTab.getBoundingClientRect();
    const edge = 18;
    const tabLeft = tabRect.left - railRect.left + rail.scrollLeft;
    const tabRight = tabLeft + tabRect.width;
    const viewLeft = rail.scrollLeft;
    const viewRight = viewLeft + rail.clientWidth;

    let nextLeft = viewLeft;
    if (tabLeft < viewLeft + edge) {
      nextLeft = tabLeft - edge;
    } else if (tabRight > viewRight - edge) {
      nextLeft = tabRight - rail.clientWidth + edge;
    }

    if (nextLeft !== viewLeft) {
      rail.scrollTo({
        left: nextLeft,
        behavior: reduceMotion ? "auto" : "smooth",
      });
    }
  }, [activeIndex, reduceMotion]);

  const selectFeature = (index: number) => {
    const feature = FEATURES[index];
    if (!feature) return;
    setActiveId(feature.id);
    tabRefs.current[index]?.focus();
  };

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = FEATURES.length - 1;
    let next: number | null = null;

    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      next = index === last ? 0 : index + 1;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      next = index === 0 ? last : index - 1;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = last;
    }

    if (next === null) return;
    event.preventDefault();
    selectFeature(next);
  };

  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="relative scroll-mt-20 overflow-hidden bg-background pt-20 pb-24 text-foreground max-lg:pt-16 max-lg:pb-20 max-sm:pt-14 max-sm:pb-16"
    >
      {/* Soft backdrop glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[560px] w-[980px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)] opacity-70 blur-[70px]"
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
            Features
          </motion.span>

          <motion.h2
            id="features-heading"
            variants={fadeUp}
            className="mt-5 max-w-[760px] font-heading text-[clamp(1.55rem,7vw,3.125rem)] leading-[1.07] font-bold tracking-[-0.038em] text-balance text-foreground"
          >
            Everything you need to support customers{" "}
            <span className="relative inline-block whitespace-nowrap">
              faster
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
            className="mt-[18px] max-w-[600px] text-[15.5px] leading-[1.65] text-pretty text-fg-soft max-sm:text-[15px]"
          >
            From the first hello to the final follow-up, Clover handles the
            busywork — so your team can spend their time on the moments that
            need a human touch.
          </motion.p>
        </motion.div>

        {/* Feature explorer */}
        <motion.div
          variants={fadeUp}
          initial={reduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reduceMotion ? 0 : 0.85, ease: EASE }}
          className="mt-12 grid gap-5 lg:mt-14 lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)] lg:items-stretch lg:gap-7"
        >
          {/* Tab rail */}
          <LayoutGroup id="features-tabs">
            <div
              ref={tabListRef}
              role="tablist"
              aria-label="Clover features"
              className="-mx-6 flex min-w-0 gap-2 overflow-x-auto px-6 pb-1 [scrollbar-width:none] max-sm:-mx-[18px] max-sm:px-[18px] lg:mx-0 lg:flex-col lg:gap-2.5 lg:overflow-visible lg:px-0 lg:pb-0 [&::-webkit-scrollbar]:hidden"
            >
              {FEATURES.map((feature, index) => {
                const Icon = feature.icon;
                const isActive = feature.id === activeId;

                return (
                  <button
                    key={feature.id}
                    ref={(node) => {
                      tabRefs.current[index] = node;
                    }}
                    type="button"
                    role="tab"
                    id={`feature-tab-${feature.id}`}
                    aria-selected={isActive}
                    aria-controls={`feature-panel-${feature.id}`}
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => setActiveId(feature.id)}
                    onKeyDown={(event) => onTabKeyDown(event, index)}
                    className={cn(
                      "group relative flex flex-none items-center gap-3 rounded-2xl px-3 py-2.5 text-left transition-colors duration-200 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none lg:w-full lg:gap-3.5 lg:px-4 lg:py-3.5",
                      isActive ? "text-foreground" : "text-fg-soft hover:text-foreground",
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="feature-tab-highlight"
                        aria-hidden="true"
                        transition={
                          reduceMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 420, damping: 34 }
                        }
                        className="absolute inset-0 rounded-2xl border border-primary/40 bg-accent shadow-[var(--shadow-outline)]"
                      />
                    )}

                    <span
                      className={cn(
                        "relative z-10 grid size-9 flex-none place-items-center rounded-xl transition-colors duration-200 lg:size-10",
                        isActive
                          ? "bg-primary text-primary-foreground shadow-[0_10px_20px_-12px_var(--lime-glow)]"
                          : "bg-surface text-fg-soft group-hover:bg-surface-2",
                      )}
                    >
                      <Icon className="size-[18px] lg:size-5" stroke={1.9} />
                    </span>

                    <span className="relative z-10 min-w-0 lg:flex-1">
                      <span className="block font-heading text-[14px] leading-tight font-bold tracking-[-0.015em] whitespace-nowrap lg:text-[15.5px]">
                        {feature.label}
                      </span>
                      <span
                        className={cn(
                          "mt-1 hidden text-[12.5px] leading-[1.4] transition-colors duration-200 lg:block",
                          isActive ? "text-fg-soft" : "text-muted-foreground",
                        )}
                      >
                        {feature.blurb}
                      </span>
                    </span>

                    <IconArrowRight
                      aria-hidden="true"
                      className={cn(
                        "relative z-10 hidden size-4 flex-none transition-all duration-200 lg:block",
                        isActive
                          ? "translate-x-0 text-lime-ink opacity-100"
                          : "-translate-x-1 text-muted-foreground opacity-0 group-hover:translate-x-0 group-hover:opacity-60",
                      )}
                      stroke={2}
                    />
                  </button>
                );
              })}
            </div>
          </LayoutGroup>

          {/* Preview stage */}
          <div className="relative min-w-0">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 rounded-[36px] bg-[radial-gradient(closest-side,var(--glow),transparent)] opacity-80 blur-xl"
            />
            <div className="relative rounded-[30px] border border-border/70 bg-surface/60 p-2.5 bg-[radial-gradient(var(--dot)_1px,transparent_1px)] [background-size:18px_18px] sm:p-3.5">
              <div
                role="tabpanel"
                id={`feature-panel-${activeFeature.id}`}
                aria-labelledby={`feature-tab-${activeFeature.id}`}
                className="relative flex min-h-[420px] overflow-hidden rounded-[24px] border border-border bg-card shadow-[var(--shadow-card)] sm:min-h-[470px] lg:min-h-[500px]"
              >
                <AnimatePresence initial={false} mode="wait">
                  <motion.div
                    key={activeFeature.id}
                    initial={
                      reduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: 12, scale: 0.995 }
                    }
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={
                      reduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: -8, scale: 0.995 }
                    }
                    transition={{
                      duration: reduceMotion ? 0 : 0.3,
                      ease: EASE,
                    }}
                    className="flex min-w-0 flex-1 flex-col"
                  >
                    <ActivePreview />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
