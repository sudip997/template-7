import { IconTrendingUp } from "@tabler/icons-react";
import { cn } from "@/lib/utils";

const GAUGE_RADIUS = 54;
const GAUGE_CIRCUMFERENCE = 2 * Math.PI * GAUGE_RADIUS;
const HEALTH_SCORE = 94;
const GAUGE_DASH = (GAUGE_CIRCUMFERENCE * HEALTH_SCORE) / 100;

const STATS = [
  { label: "Avg. first response", value: "48s", delta: "+18%", extra: " faster" },
  { label: "Tickets resolved", value: "1,284", delta: "+9.1%", extra: "" },
  { label: "Resolved by AI", value: "64%", delta: "+12%", extra: "" },
] as const;

const BAR_TONES = {
  peak: "bg-primary shadow-[0_10px_20px_-12px_var(--lime-glow)]",
  high: "bg-[color-mix(in_srgb,var(--primary)_76%,var(--card))]",
  midHigh: "bg-[color-mix(in_srgb,var(--primary)_62%,var(--card))]",
  mid: "bg-[color-mix(in_srgb,var(--primary)_46%,var(--card))]",
  low: "bg-[color-mix(in_srgb,var(--primary)_32%,var(--card))]",
  faint: "bg-surface-2",
} as const;

const DAYS = [
  { day: "Mon", height: 52, tone: BAR_TONES.mid, peak: false },
  { day: "Tue", height: 78, tone: BAR_TONES.high, peak: false },
  { day: "Wed", height: 46, tone: BAR_TONES.low, peak: false },
  { day: "Thu", height: 68, tone: BAR_TONES.midHigh, peak: false },
  { day: "Fri", height: 90, tone: BAR_TONES.peak, peak: true },
  { day: "Sat", height: 34, tone: BAR_TONES.low, peak: false },
  { day: "Sun", height: 18, tone: BAR_TONES.faint, peak: false },
] as const;

/**
 * Insights tab preview: a support-health gauge on the left, three headline
 * metrics on top right, and a chunky weekly resolution chart underneath.
 */
export function InsightsPreview() {
  return (
    <div className="flex h-full flex-col">
      {/* Panel header */}
      <div className="flex items-center justify-between gap-3 border-b border-border/70 px-4 py-3.5 sm:px-6 sm:py-4">
        <div className="min-w-0">
          <div className="font-heading text-[13px] leading-none font-bold tracking-[-0.01em]">
            Support overview
          </div>
          <div className="mt-1.5 text-[11px] leading-snug text-muted-foreground sm:text-[11.5px]">
            30-day health snapshot
          </div>
        </div>
        <span className="flex-none rounded-full border border-border bg-surface px-2.5 py-1 text-[10px] leading-none font-semibold whitespace-nowrap text-fg-soft sm:text-[10.5px]">
          Last 30 days
        </span>
      </div>

      {/* Body */}
      <div className="grid min-w-0 flex-1 gap-3 p-3 sm:p-5 lg:grid-cols-[158px_minmax(0,1fr)] lg:gap-5 lg:px-6 lg:py-5">
        {/* Health gauge */}
        <div className="relative flex min-w-0 items-center gap-3 overflow-hidden rounded-[18px] border border-border bg-surface px-3 py-3 sm:gap-4 sm:px-4 sm:py-3.5 lg:flex-col lg:justify-center lg:gap-3.5 lg:px-2.5 lg:py-4">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[42%] left-1/2 size-[190px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)] opacity-80"
          />
          <div
            role="img"
            aria-label={`Support health score: ${HEALTH_SCORE} out of 100, on track.`}
            className="relative size-[84px] flex-none sm:size-[92px] lg:size-[128px]"
          >
            <svg
              viewBox="0 0 128 128"
              fill="none"
              aria-hidden="true"
              className="size-full -rotate-90"
            >
              <circle
                cx="64"
                cy="64"
                r={GAUGE_RADIUS}
                className="stroke-surface-2"
                strokeWidth="10"
              />
              <circle
                cx="64"
                cy="64"
                r={GAUGE_RADIUS}
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={`${GAUGE_DASH.toFixed(2)} ${GAUGE_CIRCUMFERENCE.toFixed(2)}`}
                className="stroke-primary"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-0.5">
              <span className="font-heading text-[26px] leading-none font-bold tracking-[-0.045em] lg:text-[34px]">
                {HEALTH_SCORE}
              </span>
              <span className="text-center text-[9px] leading-[1.15] font-medium text-muted-foreground lg:text-[10.5px]">
                Support
                <br />
                health
              </span>
            </div>
          </div>

          <div className="relative flex flex-col items-start gap-2 lg:items-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/40 bg-accent px-2.5 py-1.5 text-[11px] leading-none font-bold text-lime-ink">
              <span
                aria-hidden="true"
                className="size-[5px] rounded-full bg-primary"
              />
              On track
            </span>
            <span className="text-[10px] leading-[1.35] text-muted-foreground">
              <strong className="font-semibold text-fg-soft">+6 pts</strong> vs
              last month
            </span>
          </div>
        </div>

        {/* Stats + chart */}
        <div className="flex min-w-0 flex-col gap-3.5">
          <div className="grid grid-cols-3 gap-1.5 sm:gap-2.5">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="min-w-0 rounded-2xl border border-border bg-surface px-2 py-2.5 sm:px-3.5 sm:py-3"
              >
                <div className="text-[10px] leading-[1.3] font-medium text-muted-foreground sm:text-[10.5px] sm:whitespace-nowrap">
                  {stat.label}
                </div>
                <div className="mt-1.5 font-heading text-[clamp(1.05rem,2vw,1.45rem)] leading-none font-bold tracking-[-0.035em]">
                  {stat.value}
                </div>
                <div className="mt-1.5 flex items-center gap-1 text-[10px] leading-none font-semibold whitespace-nowrap text-lime-ink sm:mt-2 sm:text-[10.5px]">
                  <IconTrendingUp className="size-2.5 flex-none sm:size-3" stroke={2.2} />
                  <span className="min-w-0">
                    {stat.delta}
                    {stat.extra && (
                      <span className="max-sm:hidden">{stat.extra}</span>
                    )}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="flex min-h-0 min-w-0 flex-1 flex-col rounded-[18px] border border-border bg-surface px-3 pt-3 pb-3 sm:px-4 sm:pt-3.5">
            <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1.5">
              <span className="text-[12px] leading-none font-semibold">
                Conversations resolved{" "}
                <span className="font-medium text-muted-foreground">
                  &middot; this week
                </span>
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-primary/35 bg-accent px-2 py-1 text-[10px] leading-none font-bold whitespace-nowrap text-lime-ink">
                <IconTrendingUp className="size-[11px] flex-none" stroke={2.2} />
                +12% vs last week
              </span>
            </div>

            <div
              role="img"
              aria-label="Weekly conversations resolved: Monday 52, Tuesday 78, Wednesday 46, Thursday 68, Friday peak at 90, Saturday 34, Sunday 18."
              className="mt-3 grid flex-1 grid-cols-7 items-end gap-1.5 pt-1 max-lg:h-[132px] max-lg:flex-none sm:gap-2.5"
            >
              {DAYS.map((entry) => (
                <div
                  key={entry.day}
                  className="flex h-full min-w-0 flex-col items-center justify-end gap-1.5"
                >
                  <div className="flex min-h-0 w-full flex-1 items-end justify-center">
                    <span
                      className={cn(
                        "block w-full max-w-[34px] rounded-[10px] sm:max-w-[46px] sm:rounded-[11px]",
                        entry.tone,
                      )}
                      style={{ height: `${entry.height}%` }}
                    />
                  </div>
                  <span
                    className={cn(
                      "text-[10px] leading-none",
                      entry.peak
                        ? "font-semibold text-foreground"
                        : "text-muted-foreground",
                    )}
                  >
                    {entry.day}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
