import {
  IconBrandGmail,
  IconBrandIntercom,
  IconBrandNotion,
  IconBrandSlack,
  IconBrandStripe,
  IconBrandWhatsapp,
  IconBrandZapier,
  IconTrendingUp,
} from "@tabler/icons-react";
import { cn } from "@/lib/utils";

const VIEWBOX = 330;
const CENTER = VIEWBOX / 2;
const RADIUS = 124;
const RADIUS_PERCENT = (RADIUS / VIEWBOX) * 100;

const APPS = [
  { name: "Slack", icon: IconBrandSlack, hot: true },
  { name: "Gmail", icon: IconBrandGmail, hot: false },
  { name: "Stripe", icon: IconBrandStripe, hot: false },
  { name: "Zapier", icon: IconBrandZapier, hot: false },
  { name: "WhatsApp", icon: IconBrandWhatsapp, hot: false },
  { name: "Intercom", icon: IconBrandIntercom, hot: false },
  { name: "Notion", icon: IconBrandNotion, hot: true },
] as const;

const RAD = Math.PI / 180;
const START = -90;
const STEP = 360 / APPS.length;

const NODES = APPS.map((app, index) => {
  const deg = START + STEP * index;
  return {
    ...app,
    deg,
    left: 50 + RADIUS_PERCENT * Math.cos(deg * RAD),
    top: 50 + RADIUS_PERCENT * Math.sin(deg * RAD),
  };
});

const ORBIT_MOTION =
  "animate-orbit motion-reduce:animate-none group-hover/orbit:[animation-play-state:paused]";
const COUNTER_MOTION =
  "animate-orbit-reverse motion-reduce:animate-none group-hover/orbit:[animation-play-state:paused]";

/**
 * Integrations tab preview: seven connected apps orbiting the Clover hub.
 * The ring rotates slowly while each app counter-rotates so icons and
 * labels stay upright. Hovering pauses the orbit; reduced-motion visitors
 * get the same layout as a still diagram.
 */
export function IntegrationsPreview() {
  return (
    <div className="flex h-full flex-col">
      {/* Panel header */}
      <div className="flex items-center justify-between gap-3 border-b border-border/70 px-4 py-3.5 sm:px-6 sm:py-4">
        <div className="min-w-0">
          <div className="font-heading text-[13px] leading-none font-bold tracking-[-0.01em]">
            Connected apps
          </div>
          <div className="mt-1.5 text-[11px] leading-snug text-muted-foreground sm:text-[11.5px]">
            Two-way sync across your whole stack
          </div>
        </div>
        <span className="inline-flex flex-none items-center gap-1.5 rounded-full border border-border bg-surface px-2.5 py-1 text-[10px] leading-none font-semibold whitespace-nowrap text-fg-soft sm:text-[10.5px]">
          <span
            aria-hidden="true"
            className="size-1.5 rounded-full bg-primary shadow-[0_0_0_4px_color-mix(in_srgb,var(--primary)_22%,transparent)]"
          />
          7 live
        </span>
      </div>

      {/* Orbit diagram */}
      <div className="group/orbit relative flex flex-1 items-center justify-center overflow-hidden px-2 py-3">
        {/* Floating event pills — only when there is room beside the orbit */}
        <span className="absolute top-[88px] left-0 hidden items-center gap-1.5 rounded-full border border-border bg-card px-2.5 py-1.5 text-[10px] leading-none font-semibold whitespace-nowrap text-fg-soft shadow-[0_10px_18px_-12px_rgba(23,26,20,0.28)] xl:inline-flex">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-primary" />
          Message <span className="font-medium text-muted-foreground">synced</span>
        </span>
        <span className="absolute top-[230px] right-0 hidden items-center gap-1.5 rounded-full border border-border bg-card px-2.5 py-1.5 text-[10px] leading-none font-semibold whitespace-nowrap text-fg-soft shadow-[0_10px_18px_-12px_rgba(23,26,20,0.28)] xl:inline-flex">
          Refund <span className="font-medium text-muted-foreground">sent</span>
          <span aria-hidden="true" className="size-1.5 rounded-full bg-primary" />
        </span>

        <div
          role="img"
          aria-label="Clover hub at the centre with seven connected apps orbiting around it: Slack, Gmail, Stripe, Zapier, WhatsApp, Intercom and Notion. All seven apps synced two seconds ago."
          className="relative aspect-square w-full max-w-[330px] flex-none"
        >
          {/* Static decorative rings */}
          <svg
            aria-hidden="true"
            viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`}
            className="absolute inset-0 size-full text-primary"
          >
            <circle
              cx={CENTER}
              cy={CENTER}
              r={164}
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.22"
              strokeWidth="1.5"
              strokeDasharray="3 9"
              strokeLinecap="round"
            />
            <circle
              cx={CENTER}
              cy={CENTER}
              r={RADIUS}
              fill="none"
              stroke="var(--border)"
              strokeWidth="1.5"
            />
            <circle
              cx={CENTER}
              cy={CENTER}
              r={66}
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.3"
              strokeWidth="1.5"
              strokeDasharray="4 7"
              strokeLinecap="round"
            />
          </svg>

          {/* Rotating orbit: app tiles travel around the hub */}
          <div className={cn("absolute inset-0", ORBIT_MOTION)}>
            {NODES.map((node) => {
              const Icon = node.icon;

              return (
                <div
                  key={node.name}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${node.left}%`, top: `${node.top}%` }}
                >
                  <div
                    className={cn(
                      "flex flex-col items-center gap-1.5",
                      COUNTER_MOTION,
                    )}
                  >
                    <span
                      className={cn(
                        "grid size-11 flex-none place-items-center rounded-[14px] border bg-card text-foreground ring-4 sm:size-[54px] sm:rounded-[17px]",
                        node.hot
                          ? "border-primary/60 ring-accent/95 shadow-[0_14px_26px_-14px_var(--lime-glow)]"
                          : "border-border ring-background/85 shadow-[0_14px_24px_-14px_rgba(23,26,20,0.32)]",
                      )}
                    >
                      <Icon className="size-5 sm:size-[25px]" stroke={1.8} />
                    </span>
                    <span className="rounded-full bg-background/90 px-1.5 py-[3px] text-[10px] leading-none font-semibold whitespace-nowrap text-fg-soft sm:text-[11px]">
                      {node.name}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Fixed hub */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 size-[200px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)] blur-[8px] sm:size-[230px]"
          />
          <div className="absolute top-1/2 left-1/2 z-10 grid size-[72px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[22px] border border-border bg-logo-bg text-logo-fg shadow-[0_22px_38px_-18px_rgba(23,26,20,0.55)] ring-4 ring-card sm:size-[88px] sm:rounded-[26px]">
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
              className="size-8 sm:size-10"
            >
              <circle cx="8.6" cy="8.6" r="4.4" />
              <circle cx="15.4" cy="8.6" r="4.4" />
              <circle cx="8.6" cy="15.4" r="4.4" />
              <circle cx="15.4" cy="15.4" r="4.4" />
              <path
                d="M12 16.5c.3 2 1.6 3.6 3.8 4.2"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <div className="absolute top-1/2 left-1/2 z-20 inline-flex -translate-x-1/2 translate-y-[48px] items-center gap-1.5 rounded-full border border-primary/40 bg-accent px-2 py-[3px] font-heading text-[10px] leading-none font-bold tracking-[-0.01em] whitespace-nowrap text-lime-ink sm:translate-y-[58px]">
            <span aria-hidden="true" className="size-[5px] rounded-full bg-primary" />
            Clover hub
          </div>
        </div>
      </div>

      {/* Panel footer */}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-border/70 px-4 py-3.5 sm:px-6">
        <span className="inline-flex items-center gap-2 text-[11.5px] leading-none text-muted-foreground sm:text-[12px]">
          <span
            aria-hidden="true"
            className="size-[7px] flex-none rounded-full bg-primary shadow-[0_0_0_4px_color-mix(in_srgb,var(--primary)_22%,transparent)]"
          />
          <span className="whitespace-nowrap">
            <strong className="font-semibold text-foreground">
              All 7 apps synced
            </strong>
            <span className="max-sm:hidden"> &middot; 2 seconds ago</span>
          </span>
        </span>
        <span className="ml-auto inline-flex flex-none items-center gap-1.5 rounded-full border border-primary/35 bg-accent px-2.5 py-1.5 text-[10.5px] leading-none font-bold whitespace-nowrap text-lime-ink">
          <IconTrendingUp className="size-3 flex-none" stroke={2.2} />
          42+ integrations
        </span>
      </div>
    </div>
  );
}
