import {
  IconBolt,
  IconCheck,
  IconClock,
  IconSparkles,
} from "@tabler/icons-react";

/**
 * Resolution flow geometry is authored on a 656 x 350 canvas and rendered
 * with container query units so the diagram scales as one piece inside the
 * panel. Below the md breakpoint it switches to a vertical flow.
 */
const AI_PATH =
  "M 188 185 C 218 185, 236 185, 262 185 L 320 179 C 356 179, 368 96, 414 96 L 471 96 C 512 96, 508 185, 557 185";
const HUMAN_PATH =
  "M 188 185 C 218 185, 236 185, 262 185 L 320 191 C 356 191, 368 274, 414 274 L 471 274 C 512 274, 508 185, 557 185";

const WIRES = [
  "M 188 185 C 218 185, 236 185, 262 185",
  "M 320 179 C 356 179, 368 96, 414 96",
  "M 320 191 C 356 191, 368 274, 414 274",
  "M 471 96 C 512 96, 508 185, 557 185",
  "M 471 274 C 512 274, 508 185, 557 185",
] as const;

/** Mid-path dots used when reduced motion is requested. */
const STATIC_DOTS = [
  { cx: 225, cy: 185 },
  { cx: 363.3, cy: 137.5 },
  { cx: 363.3, cy: 232.5 },
  { cx: 511, cy: 140.5 },
  { cx: 511, cy: 229.5 },
] as const;

const WIRE_STROKE =
  "color-mix(in srgb, var(--primary) 22%, var(--border))";

const RING_CLASS =
  "pointer-events-none absolute -inset-[14%] rounded-[inherit] border-2 border-primary opacity-0 motion-safe:animate-flow-ring group-hover/flow:[animation-play-state:paused]";

const FLOW_LABEL =
  "Resolution flow: Maya Chen's email asking where her order is passes through Copilot triage, then either gets an instant AI answer at 96% confidence or is routed to specialist Daniel R. on Tier 2. Both paths end resolved in 12 seconds with a 5-star CSAT score.";

/**
 * Resolution flow tab preview: one conversation branches at Copilot triage
 * into an instant AI answer or a specialist hand-off, then merges into a
 * resolved node. Pulses travel along the bezier wires and nodes pulse as
 * they arrive. Hovering pauses the loop; reduced-motion visitors see a
 * static diagram.
 */
export function ResolutionPreview() {
  return (
    <div className="flex h-full flex-col">
      {/* Panel header */}
      <div className="flex items-center justify-between gap-2 border-b border-border/70 px-4 py-3.5 sm:gap-3 sm:px-6 sm:py-4">
        <div className="min-w-0">
          <div className="font-heading text-[13px] leading-none font-bold tracking-[-0.01em]">
            Resolution flow
          </div>
          <div className="mt-1.5 truncate text-[10.5px] leading-snug text-muted-foreground sm:text-[11.5px]">
            Maya Chen &middot; Where is my order?
          </div>
        </div>
        <span className="inline-flex flex-none items-center gap-1.5 rounded-full border border-border bg-surface px-2.5 py-1 text-[10px] leading-none font-semibold whitespace-nowrap text-fg-soft sm:text-[10.5px]">
          <span
            aria-hidden="true"
            className="size-1.5 rounded-full bg-primary shadow-[0_0_0_4px_color-mix(in_srgb,var(--primary)_22%,transparent)] motion-safe:animate-pulse-ring"
          />
          Live
        </span>
      </div>

      {/* Flow body */}
      <div className="group/flow relative flex flex-1 flex-col justify-center overflow-hidden px-3 py-4 sm:px-5">
        {/* Desktop / tablet: proportional canvas */}
        <div
          role="img"
          aria-label={FLOW_LABEL}
          className="relative mx-auto hidden aspect-[656/350] w-full max-w-[656px] [container-type:inline-size] md:block"
        >
          {/* Wires + travelling pulses */}
          <svg
            aria-hidden="true"
            viewBox="0 0 656 350"
            fill="none"
            className="absolute inset-0 size-full"
          >
            {WIRES.map((d) => (
              <path
                key={`base-${d}`}
                d={d}
                stroke={WIRE_STROKE}
                strokeWidth="2"
                strokeLinecap="round"
              />
            ))}
            {WIRES.map((d) => (
              <path
                key={`live-${d}`}
                d={d}
                stroke="var(--primary)"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeDasharray="2 9"
                opacity="0.85"
              />
            ))}

            {/* Static fallback when reduced motion is requested */}
            <g className="hidden motion-reduce:block">
              {STATIC_DOTS.map((dot) => (
                <circle
                  key={`${dot.cx}-${dot.cy}`}
                  cx={dot.cx}
                  cy={dot.cy}
                  r="4.2"
                  fill="var(--primary)"
                  stroke="var(--card)"
                  strokeWidth="2"
                />
              ))}
            </g>

            {/* Travelling pulses */}
            <circle
              r="4.2"
              fill="var(--primary)"
              stroke="var(--card)"
              strokeWidth="2"
              className="motion-safe:animate-flow-dot opacity-0 [offset-rotate:0deg] group-hover/flow:[animation-play-state:paused] motion-reduce:hidden"
              style={{ offsetPath: `path("${AI_PATH}")` }}
            />
            <circle
              r="4.2"
              fill="var(--primary)"
              stroke="var(--card)"
              strokeWidth="2"
              className="motion-safe:animate-flow-dot opacity-0 [offset-rotate:0deg] [animation-delay:-0.12s] group-hover/flow:[animation-play-state:paused] motion-reduce:hidden"
              style={{ offsetPath: `path("${HUMAN_PATH}")` }}
            />
          </svg>

          {/* Incoming conversation */}
          <div className="absolute top-[43.71%] left-[2.44%] z-10 flex h-[18.29%] w-[26.22%] items-center gap-[1.37cqw] rounded-[2.44cqw] border border-border bg-card px-[1.68cqw] shadow-[var(--shadow-outline)]">
            <span className="grid size-[4.57cqw] flex-none place-items-center rounded-full bg-[#FCE3D2] font-heading text-[1.55cqw] leading-none font-bold text-[#8A4A24] dark:bg-[#4A2E1F] dark:text-[#FFD2B3]">
              MC
            </span>
            <div className="min-w-0">
              <div className="text-[1.52cqw] leading-[1.1] text-muted-foreground">
                Maya Chen &middot; Email
              </div>
              <div className="mt-[0.46cqw] truncate text-[1.75cqw] leading-[1.2] font-semibold">
                Where is my order?
              </div>
            </div>
          </div>

          {/* Copilot triage */}
          <div className="absolute top-[52.86%] left-[44.51%] z-10 grid size-[8.23cqw] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[2.59cqw] border border-primary/55 bg-accent text-lime-ink shadow-[var(--shadow-ai)]">
            <span
              aria-hidden="true"
              className={RING_CLASS}
              style={{ animationDelay: "1.4s" }}
            />
            <IconSparkles className="size-[3.66cqw]" stroke={1.9} />
          </div>
          <div className="absolute top-[62.57%] left-[44.51%] z-10 w-[24cqw] -translate-x-1/2 text-center">
            <div className="font-heading text-[1.75cqw] leading-[1.25] font-bold tracking-[-0.01em]">
              Copilot triage
            </div>
            <div className="mt-[0.3cqw] text-[1.52cqw] leading-[1.35] text-muted-foreground">
              Intent &middot; Order status
            </div>
          </div>

          {/* Fast lane: instant AI answer */}
          <div className="absolute top-[27.43%] left-[67.68%] z-10 grid size-[8.23cqw] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[2.59cqw] border border-primary/55 bg-card text-lime-ink shadow-[0_14px_26px_-14px_var(--lime-glow),0_0_0_4px_color-mix(in_srgb,var(--accent)_95%,transparent)]">
            <span
              aria-hidden="true"
              className={RING_CLASS}
              style={{ animationDelay: "2.45s" }}
            />
            <IconBolt className="size-[3.66cqw]" stroke={1.9} />
          </div>
          <div className="absolute top-[37.14%] left-[67.68%] z-10 w-[24cqw] -translate-x-1/2 text-center">
            <div className="font-heading text-[1.75cqw] leading-[1.25] font-bold tracking-[-0.01em]">
              Instant AI answer
            </div>
            <div className="mt-[0.3cqw] text-[1.52cqw] leading-[1.35] text-muted-foreground">
              Confidence 96%
            </div>
          </div>

          {/* Human lane: route to specialist */}
          <div className="absolute top-[78.29%] left-[67.68%] z-10 grid size-[8.23cqw] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[2.59cqw] border border-border bg-card text-fg-soft shadow-[0_12px_22px_-14px_rgba(23,26,20,0.28),0_0_0_4px_color-mix(in_srgb,var(--background)_85%,transparent)]">
            <span
              aria-hidden="true"
              className={RING_CLASS}
              style={{ animationDelay: "2.55s" }}
            />
            <span className="grid size-[4.57cqw] place-items-center rounded-full bg-[#DCE7FF] font-heading text-[1.6cqw] leading-none font-bold text-[#34528A] dark:bg-[#243352] dark:text-[#BDD3FF]">
              DR
            </span>
          </div>
          <div className="absolute top-[88%] left-[67.68%] z-10 w-[24cqw] -translate-x-1/2 text-center">
            <div className="font-heading text-[1.75cqw] leading-[1.25] font-bold tracking-[-0.01em]">
              Route to specialist
            </div>
            <div className="mt-[0.3cqw] text-[1.52cqw] leading-[1.35] text-muted-foreground">
              Daniel R. &middot; Tier 2
            </div>
          </div>

          {/* Resolved */}
          <div className="absolute top-[52.86%] left-[89.33%] z-10 grid size-[7.93cqw] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-primary text-primary-foreground shadow-[0_16px_30px_-14px_var(--lime-glow),0_0_0_5px_color-mix(in_srgb,var(--accent)_90%,transparent)]">
            <span
              aria-hidden="true"
              className={RING_CLASS}
              style={{ animationDelay: "3.75s" }}
            />
            <IconCheck className="size-[3.66cqw]" stroke={2.2} />
          </div>
          <div className="absolute top-[62%] left-[89.33%] z-10 w-[24cqw] -translate-x-1/2 text-center">
            <div className="font-heading text-[1.75cqw] leading-[1.25] font-bold tracking-[-0.01em]">
              Resolved
            </div>
            <div className="mt-[0.3cqw] text-[1.52cqw] leading-[1.35] text-muted-foreground">
              12s &middot; 5&#9733; CSAT
            </div>
          </div>
        </div>

        {/* Mobile: vertical flow */}
        <div
          role="img"
          aria-label={FLOW_LABEL}
          className="flex w-full flex-col items-center py-1 md:hidden"
        >
          {/* Incoming conversation */}
          <div className="flex w-full max-w-[300px] items-center gap-2.5 rounded-2xl border border-border bg-card px-3 py-2.5 shadow-[var(--shadow-outline)]">
            <span className="grid size-8 flex-none place-items-center rounded-full bg-[#FCE3D2] font-heading text-[10px] leading-none font-bold text-[#8A4A24] dark:bg-[#4A2E1F] dark:text-[#FFD2B3]">
              MC
            </span>
            <div className="min-w-0">
              <div className="text-[10px] leading-tight text-muted-foreground">
                Maya Chen &middot; Email
              </div>
              <div className="mt-0.5 truncate text-[13px] leading-tight font-semibold">
                Where is my order?
              </div>
            </div>
          </div>

          <span
            aria-hidden="true"
            className="h-4 w-px bg-[repeating-linear-gradient(to_bottom,var(--primary)_0_3px,transparent_3px_7px)] opacity-60"
          />

          {/* Copilot triage */}
          <div className="relative flex items-center gap-2.5 rounded-2xl border border-primary/45 bg-accent px-3 py-2 shadow-[var(--shadow-ai)]">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -inset-1 rounded-[inherit] border-2 border-primary opacity-0 motion-safe:animate-flow-ring"
              style={{ animationDelay: "1.4s" }}
            />
            <span className="grid size-9 flex-none place-items-center rounded-xl bg-card text-lime-ink">
              <IconSparkles className="size-[18px]" stroke={1.9} />
            </span>
            <div>
              <div className="font-heading text-[12px] leading-tight font-bold tracking-[-0.01em]">
                Copilot triage
              </div>
              <div className="mt-0.5 text-[10.5px] leading-tight text-muted-foreground">
                Intent &middot; Order status
              </div>
            </div>
          </div>

          <span
            aria-hidden="true"
            className="h-3 w-px bg-[repeating-linear-gradient(to_bottom,var(--primary)_0_3px,transparent_3px_7px)] opacity-60"
          />

          {/* Split into two lanes */}
          <div aria-hidden="true" className="relative h-6 w-full max-w-[300px]">
            <span className="absolute top-0 left-1/2 h-2.5 w-px -translate-x-1/2 bg-primary/35" />
            <span className="absolute top-2.5 right-1/4 left-1/4 h-px bg-primary/35" />
            <span className="absolute top-2.5 left-1/4 h-3.5 w-px -translate-x-1/2 bg-primary/35" />
            <span className="absolute top-2.5 right-1/4 h-3.5 w-px translate-x-1/2 bg-primary/35" />
          </div>

          <div className="grid w-full max-w-[300px] grid-cols-2">
            {/* Fast lane */}
            <div className="px-1">
              <div className="relative flex h-full flex-col items-center gap-2 rounded-2xl border border-border bg-surface/50 px-2 pt-3 pb-2.5 text-center">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-1 rounded-[inherit] border-2 border-primary opacity-0 motion-safe:animate-flow-ring"
                  style={{ animationDelay: "2.45s" }}
                />
                <span className="grid size-10 flex-none place-items-center rounded-xl border border-primary/55 bg-card text-lime-ink shadow-[0_12px_22px_-14px_var(--lime-glow),0_0_0_3px_color-mix(in_srgb,var(--accent)_95%,transparent)]">
                  <IconBolt className="size-5" stroke={1.9} />
                </span>
                <div>
                  <div className="font-heading text-[11.5px] leading-[1.2] font-bold tracking-[-0.01em]">
                    Instant AI answer
                  </div>
                  <div className="mt-0.5 text-[10px] leading-tight text-muted-foreground">
                    Confidence 96%
                  </div>
                </div>
              </div>
            </div>

            {/* Human lane */}
            <div className="px-1">
              <div className="relative flex h-full flex-col items-center gap-2 rounded-2xl border border-border bg-surface/50 px-2 pt-3 pb-2.5 text-center">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-1 rounded-[inherit] border-2 border-primary opacity-0 motion-safe:animate-flow-ring"
                  style={{ animationDelay: "2.55s" }}
                />
                <span className="grid size-10 flex-none place-items-center rounded-xl border border-border bg-card text-fg-soft shadow-[0_12px_22px_-14px_rgba(23,26,20,0.28),0_0_0_3px_color-mix(in_srgb,var(--background)_85%,transparent)]">
                  <span className="grid size-7 place-items-center rounded-full bg-[#DCE7FF] font-heading text-[9.5px] leading-none font-bold text-[#34528A] dark:bg-[#243352] dark:text-[#BDD3FF]">
                    DR
                  </span>
                </span>
                <div>
                  <div className="font-heading text-[11.5px] leading-[1.2] font-bold tracking-[-0.01em]">
                    Route to specialist
                  </div>
                  <div className="mt-0.5 text-[10px] leading-tight text-muted-foreground">
                    Daniel R. &middot; Tier 2
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Merge both lanes */}
          <div aria-hidden="true" className="relative h-6 w-full max-w-[300px]">
            <span className="absolute top-0 left-1/4 h-2.5 w-px -translate-x-1/2 bg-primary/35" />
            <span className="absolute top-0 right-1/4 h-2.5 w-px translate-x-1/2 bg-primary/35" />
            <span className="absolute top-2.5 right-1/4 left-1/4 h-px bg-primary/35" />
            <span className="absolute top-2.5 left-1/2 h-3.5 w-px -translate-x-1/2 bg-primary/35" />
          </div>

          {/* Resolved */}
          <div className="flex flex-col items-center">
            <div className="relative grid size-12 place-items-center rounded-full bg-primary text-primary-foreground shadow-[0_16px_30px_-14px_var(--lime-glow),0_0_0_4px_color-mix(in_srgb,var(--accent)_90%,transparent)]">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-1.5 rounded-[inherit] border-2 border-primary opacity-0 motion-safe:animate-flow-ring"
                style={{ animationDelay: "3.75s" }}
              />
              <IconCheck className="size-6" stroke={2.2} />
            </div>
            <div className="mt-1.5 text-center">
              <div className="font-heading text-[11.5px] leading-tight font-bold tracking-[-0.01em]">
                Resolved
              </div>
              <div className="mt-0.5 text-[10px] leading-tight text-muted-foreground">
                12s &middot; 5&#9733; CSAT
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Panel footer */}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-border/70 px-4 py-3.5 sm:px-6">
        <span className="inline-flex items-center gap-2 text-[11.5px] leading-snug text-muted-foreground sm:text-[12px]">
          <span
            aria-hidden="true"
            className="size-[7px] flex-none rounded-full bg-primary shadow-[0_0_0_4px_color-mix(in_srgb,var(--primary)_22%,transparent)]"
          />
          <span>
            <strong className="font-semibold text-foreground">
              72% resolved instantly
            </strong>
            <span className="max-sm:hidden">
              {" "}
              &middot; the rest routed in seconds
            </span>
          </span>
        </span>
        <span className="ml-auto inline-flex flex-none items-center gap-1.5 rounded-full border border-primary/35 bg-accent px-2.5 py-1.5 text-[10.5px] leading-none font-bold whitespace-nowrap text-lime-ink">
          <IconClock className="size-3 flex-none" stroke={2} />
          <span>
            1m 48s<span className="max-sm:hidden"> avg.</span> resolution
          </span>
        </span>
      </div>
    </div>
  );
}
