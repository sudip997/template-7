import { IconClock, IconSparkles } from "@tabler/icons-react";
import { cn } from "@/lib/utils";

type Ticket = {
  subject: string;
  meta: string;
  priority: string;
  priorityClassName: string;
  agent: string;
  agentClassName: string;
  agentName: string;
  agentTeam: string;
  sla: string;
  autoRouted?: boolean;
};

const TICKETS: Ticket[] = [
  {
    subject: "Refund for order #4821",
    meta: "Maya Chen · Email · 2m ago",
    priority: "Urgent",
    priorityClassName: "bg-destructive/10 text-destructive",
    agent: "DR",
    agentClassName:
      "bg-[#DCE7FF] text-[#34528A] dark:bg-[#243352] dark:text-[#BDD3FF]",
    agentName: "Daniel R.",
    agentTeam: "Billing · Tier 2",
    sla: "4m",
    autoRouted: true,
  },
  {
    subject: "Can't connect my workspace",
    meta: "Daniel Ross · Chat · 14m ago",
    priority: "High",
    priorityClassName:
      "bg-[#FEF0C7] text-[#93370D] dark:bg-[#4A3718] dark:text-[#FFD58A]",
    agent: "SM",
    agentClassName:
      "bg-[#E9E0FF] text-[#5B3C99] dark:bg-[#33284F] dark:text-[#D9C8FF]",
    agentName: "Sofia M.",
    agentTeam: "Technical · Tier 1",
    sla: "12m",
  },
  {
    subject: "Upgrade to the Growth plan",
    meta: "Sofia Marino · Email · 32m ago",
    priority: "Normal",
    priorityClassName: "bg-surface-2 text-fg-soft",
    agent: "JP",
    agentClassName:
      "bg-[#D7F2E2] text-[#1F6A4A] dark:bg-[#1E3D30] dark:text-[#B4ECCF]",
    agentName: "James P.",
    agentTeam: "Accounts · Tier 1",
    sla: "1h",
  },
  {
    subject: "Where is my order?",
    meta: "James Patel · Chat · 1h ago",
    priority: "Low",
    priorityClassName: "bg-surface text-muted-foreground",
    agent: "PN",
    agentClassName:
      "bg-[#FFEAC2] text-[#8A5A14] dark:bg-[#473718] dark:text-[#FFDFA6]",
    agentName: "Priya N.",
    agentTeam: "Orders · Tier 1",
    sla: "3h",
  },
];

/**
 * Smart routing tab preview: a live queue where each ticket is already
 * matched to the right agent, with priority, SLA and auto-route hints.
 */
export function RoutingPreview() {
  return (
    <div className="flex flex-1 flex-col">
      {/* Queue header */}
      <div className="flex items-center justify-between gap-2 border-b border-border/70 px-4 py-3.5 sm:gap-3 sm:px-6 sm:py-4">
        <div className="flex min-w-0 items-center gap-2 sm:gap-2.5">
          <span className="font-heading text-[12.5px] leading-none font-bold tracking-[-0.01em] whitespace-nowrap sm:text-[13px]">
            Today&rsquo;s queue
          </span>
          <span className="inline-flex flex-none items-center gap-1.5 rounded-full border border-border bg-surface px-2 py-1 text-[10px] leading-none font-semibold text-fg-soft sm:px-2.5 sm:text-[10.5px]">
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-primary motion-safe:animate-pulse-ring"
            />
            Live
          </span>
        </div>
        <span className="flex-none text-right text-[11px] leading-none whitespace-nowrap text-muted-foreground sm:text-[11.5px]">
          <span className="sm:hidden">12 online</span>
          <span className="max-sm:hidden">12 agents online</span>
        </span>
      </div>

      {/* Ticket list */}
      <div className="flex min-w-0 flex-1 flex-col gap-2 p-3 sm:gap-2.5 sm:p-5 lg:p-6">
        {TICKETS.map((ticket) => (
          <div
            key={ticket.subject}
            className={cn(
              "grid grid-cols-[46px_minmax(0,1fr)_auto] items-center gap-x-2 gap-y-1.5 rounded-2xl border px-3 py-2.5 sm:grid-cols-[54px_minmax(0,1fr)_auto] sm:gap-x-3 sm:px-3.5 sm:py-3 md:grid-cols-[54px_minmax(0,1fr)_auto_auto]",
              ticket.autoRouted
                ? "border-primary/40 bg-accent/55"
                : "border-border bg-surface/50",
            )}
          >
            <span
              className={cn(
                "col-start-1 row-start-2 inline-flex h-6 w-full items-center justify-center rounded-full text-[9.5px] leading-none font-bold whitespace-nowrap sm:row-span-2 sm:row-start-1 sm:text-[10px]",
                ticket.priorityClassName,
              )}
            >
              {ticket.priority}
            </span>

            <div className="col-span-2 col-start-1 row-start-1 flex min-w-0 items-center gap-1.5 sm:col-span-1 sm:col-start-2 sm:gap-2">
              <span className="line-clamp-2 min-w-0 text-[12.5px] leading-[1.25] font-semibold sm:line-clamp-1 sm:text-[13px] sm:leading-tight">
                {ticket.subject}
              </span>
              {ticket.autoRouted && (
                <span className="hidden flex-none items-center gap-1 rounded-full border border-primary/35 bg-card px-2 py-0.5 text-[10px] leading-none font-bold text-lime-ink sm:inline-flex">
                  <IconSparkles className="size-3" stroke={2} />
                  Auto-routed
                </span>
              )}
            </div>

            <div className="col-span-2 col-start-2 row-start-2 flex min-w-0 items-center gap-1 text-[10.5px] leading-none text-muted-foreground sm:col-span-1 sm:col-start-2 sm:row-start-2 sm:gap-1.5 sm:text-[11.5px]">
              {ticket.autoRouted && (
                <IconSparkles
                  aria-hidden="true"
                  className="size-3 flex-none text-lime-ink sm:hidden"
                  stroke={2}
                />
              )}
              <span className="truncate">{ticket.meta}</span>
              {ticket.autoRouted && (
                <span className="sr-only sm:hidden"> · Auto-routed</span>
              )}
            </div>

            <div className="hidden md:col-start-3 md:row-span-2 md:row-start-1 md:flex md:items-center md:gap-2">
              <span
                className={cn(
                  "grid size-7 flex-none place-items-center rounded-full font-heading text-[9.5px] leading-none font-bold",
                  ticket.agentClassName,
                )}
              >
                {ticket.agent}
              </span>
              <div className="w-[86px]">
                <div className="truncate text-[11.5px] leading-tight font-semibold">
                  {ticket.agentName}
                </div>
                <div className="mt-0.5 truncate text-[10.5px] text-muted-foreground">
                  {ticket.agentTeam}
                </div>
              </div>
            </div>

            <span className="col-start-3 row-start-1 inline-flex h-6 flex-none items-center justify-self-end gap-1 rounded-full border border-border bg-card px-2 text-[10.5px] leading-none font-semibold text-fg-soft sm:row-span-2 sm:row-start-1 sm:self-center md:col-start-4">
              <IconClock className="size-3" stroke={1.9} />
              {ticket.sla}
            </span>
          </div>
        ))}

        {/* Queue footer */}
        <div className="mt-auto flex items-center justify-between gap-2 rounded-xl border border-border bg-surface px-3 py-2.5 text-[11px] leading-snug sm:gap-3 sm:px-3.5 sm:text-[11.5px]">
          <span className="text-muted-foreground">
            <strong className="font-semibold text-foreground">83%</strong>{" "}
            auto-routed this week
          </span>
          <span className="flex-none text-muted-foreground">
            <span className="sm:hidden">Avg. </span>
            <span className="max-sm:hidden">Avg. first response </span>
            <strong className="font-semibold text-foreground">48s</strong>
          </span>
        </div>
      </div>
    </div>
  );
}
