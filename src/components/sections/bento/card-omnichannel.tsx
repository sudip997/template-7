import { IconMessage } from "@tabler/icons-react";
import { cn } from "@/lib/utils";
import { BentoCard } from "../bento-card";

const CHANNELS = [
  { label: "Email", dot: "bg-primary" },
  { label: "Live chat", dot: "bg-[#7C9EFF]" },
  { label: "WhatsApp", dot: "bg-[#52C98A]" },
  { label: "Voice", dot: "bg-[#F0B45C]" },
] as const;

/**
 * Card 6 — Omnichannel ("Meet them everywhere"): 4 cols on desktop
 * (bottom row, right slot), one column of the 2-col tablet grid,
 * full width on mobile.
 */
export function CardOmnichannel() {
  return (
    <BentoCard className="lg:col-span-4">
      {/* Card header */}
      <div className="flex items-start gap-3">
        <span className="grid size-9 flex-none place-items-center rounded-[11px] bg-accent text-lime-ink">
          <IconMessage className="size-[19px]" stroke={1.9} />
        </span>
        <div className="min-w-0">
          <h3 className="font-heading text-[17px] leading-9 font-bold tracking-[-0.02em]">
            Meet them everywhere
          </h3>
          <p className="mt-1.5 text-[13.5px] leading-[1.55] text-fg-soft">
            Email, live chat, WhatsApp, and voice — all one thread.
          </p>
        </div>
      </div>

      {/* Channels + unified thread */}
      <div
        role="img"
        aria-label="Email, live chat, WhatsApp, and voice come together as one thread from Sofia, who is upgrading to Growth and wants to add three more seats."
        className="mt-auto pt-3.5"
      >
        <div className="grid grid-cols-2 gap-[7px]">
          {CHANNELS.map((channel) => (
            <span
              key={channel.label}
              className="flex h-[31px] items-center gap-[7px] rounded-full border border-border bg-surface px-2.5 text-[11px] leading-none font-semibold whitespace-nowrap text-fg-soft"
            >
              <i
                className={cn(
                  "size-[7px] flex-none rounded-full",
                  channel.dot,
                )}
              />
              {channel.label}
            </span>
          ))}
        </div>

        <div className="mt-2 flex items-center gap-2 rounded-[13px] border border-dashed border-muted-foreground/35 bg-linear-to-br from-accent/55 to-card px-2.5 py-2">
          <span className="grid size-[26px] flex-none place-items-center rounded-full bg-[#E9E0FF] font-heading text-[8.5px] leading-none font-bold tracking-[0.01em] text-[#5B3C99] dark:bg-[#33284F] dark:text-[#D9C8FF]">
            SM
          </span>
          <div className="min-w-0 flex-1">
            <strong className="block truncate text-[11px] leading-[1.3] font-semibold">
              Sofia · upgrading to Growth
            </strong>
            <span className="block truncate text-[10px] leading-[1.4] text-muted-foreground">
              We’d like to add three more seats…
            </span>
          </div>
          <span className="flex-none rounded-md bg-accent px-1.5 py-[3px] text-[9px] leading-none font-bold whitespace-nowrap text-lime-ink">
            1 thread
          </span>
        </div>
      </div>
    </BentoCard>
  );
}
