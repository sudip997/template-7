import {
  IconArrowRight,
  IconInbox,
  IconSparkles,
} from "@tabler/icons-react";
import { CloverMark } from "@/components/brand/clover-mark";
import { cn } from "@/lib/utils";
import { BentoCard } from "../bento-card";

const AVATAR = {
  mc: "bg-[#FCE3D2] text-[#8A4A24] dark:bg-[#4A2E1F] dark:text-[#FFD2B3]",
  dr: "bg-[#DCE7FF] text-[#34528A] dark:bg-[#243352] dark:text-[#BDD3FF]",
  sm: "bg-[#E9E0FF] text-[#5B3C99] dark:bg-[#33284F] dark:text-[#D9C8FF]",
  jp: "bg-[#D7F2E2] text-[#1F6A4A] dark:bg-[#1E3D30] dark:text-[#B4ECCF]",
  pn: "bg-[#FFEAC2] text-[#8A5A14] dark:bg-[#473718] dark:text-[#FFDFA6]",
  agent: "bg-logo-bg text-logo-fg",
} as const;

type Conversation = {
  initials: string;
  avatar: string;
  name: string;
  time: string;
  subject: string;
  snippet: string;
  active?: boolean;
  unread?: boolean;
};

const CONVERSATIONS: Conversation[] = [
  {
    initials: "MC",
    avatar: AVATAR.mc,
    name: "Maya Chen",
    time: "2m",
    subject: "Refund for order #4821",
    snippet: "I was charged twice for the same…",
    active: true,
  },
  {
    initials: "DR",
    avatar: AVATAR.dr,
    name: "Daniel Ross",
    time: "14m",
    subject: "Can't connect my workspace",
    snippet: "The integration keeps timing out…",
    unread: true,
  },
  {
    initials: "SM",
    avatar: AVATAR.sm,
    name: "Sofia Marino",
    time: "32m",
    subject: "Upgrade to the Growth plan",
    snippet: "We'd like to add three more seats…",
    unread: true,
  },
  {
    initials: "JP",
    avatar: AVATAR.jp,
    name: "James Patel",
    time: "1h",
    subject: "Where is my order?",
    snippet: "It's been six days since I placed…",
  },
  {
    initials: "PN",
    avatar: AVATAR.pn,
    name: "Priya Nair",
    time: "2h",
    subject: "Loving the new dashboard",
    snippet: "Just wanted to say the new…",
  },
];

function Avatar({
  initials,
  className,
  small,
}: {
  initials: string;
  className?: string;
  small?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-grid flex-none place-items-center rounded-full font-heading leading-none font-bold tracking-[0.01em]",
        small ? "size-[22px] text-[7.5px]" : "size-[26px] text-[8.5px]",
        className,
      )}
    >
      {initials}
    </span>
  );
}

function ChatBubble({
  agent,
  initials,
  avatarClass,
  meta,
  children,
}: {
  agent?: boolean;
  initials: string;
  avatarClass: string;
  meta: string;
  children: string;
}) {
  return (
    <div
      className={cn(
        "flex max-w-[94%] items-end gap-[7px]",
        agent && "ml-auto flex-row-reverse",
      )}
    >
      <Avatar small initials={initials} className={avatarClass} />
      <div className="min-w-0">
        <div
          className={cn(
            "rounded-[12px] rounded-bl-[4px] border border-border bg-surface px-2.5 py-[7px] text-[11.5px] leading-[1.5] text-fg-soft",
            agent &&
              "rounded-bl-[12px] rounded-br-[4px] border-primary/30 bg-accent text-foreground",
          )}
        >
          {children}
        </div>
        <div
          className={cn(
            "mt-[3px] pl-0.5 text-[9px] leading-none text-muted-foreground",
            agent && "pr-0.5 pl-0 text-right",
          )}
        >
          {meta}
        </div>
      </div>
    </div>
  );
}

/**
 * Card 1 — Shared inbox (featured): 7 cols × 2 rows on desktop,
 * full width on tablet, single column on mobile.
 */
export function CardInbox() {
  return (
    <BentoCard className="md:col-span-2 lg:col-span-7 lg:row-span-2">
      {/* Soft lime glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[170px] -right-[150px] size-[340px] rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)] opacity-45"
      />

      {/* Card header */}
      <div className="relative z-[1] flex items-start gap-3">
        <span className="grid size-9 flex-none place-items-center rounded-[11px] bg-accent text-lime-ink">
          <IconInbox className="size-[19px]" stroke={1.9} />
        </span>
        <div className="min-w-0">
          <h3 className="font-heading text-[17px] leading-9 font-bold tracking-[-0.02em] lg:text-[21px] lg:tracking-[-0.03em]">
            Shared inbox
          </h3>
          <p className="mt-1.5 max-w-[470px] text-[13.5px] leading-[1.55] text-fg-soft lg:text-sm">
            Every email, chat, and ticket lands in one calm, shared queue —
            with full customer context attached.
          </p>
        </div>
      </div>

      {/* Inbox preview */}
      <div
        role="img"
        aria-label="Preview of the Clover shared inbox: a conversation with Maya Chen about a refund, alongside a Copilot-suggested reply."
        className="relative z-[1] mt-[18px] flex min-h-0 flex-1 flex-col overflow-hidden rounded-[18px] border border-border bg-card shadow-[0_24px_50px_-36px_rgba(10,12,8,0.38)] max-sm:mt-4"
      >
        {/* Top bar */}
        <div className="flex h-10 flex-none items-center gap-3 border-b border-border px-3.5 max-sm:gap-2 max-sm:px-3">
          <span className="flex flex-none gap-[5px] max-sm:hidden">
            <i className="size-2 rounded-full bg-[#EE9A8E]" />
            <i className="size-2 rounded-full bg-[#F2CE85]" />
            <i className="size-2 rounded-full bg-[#A6D98A]" />
          </span>
          <span className="flex items-center gap-1.5 font-heading text-[12.5px] leading-none font-bold tracking-[-0.01em] whitespace-nowrap">
            <CloverMark className="size-[18px] rounded-[6px] [&_svg]:size-[11px]" />
            Clover
            <span className="ml-0.5 hidden items-center rounded-lg border border-border bg-surface px-1.5 py-[3px] text-[10.5px] leading-none font-medium text-fg-soft sm:inline-flex">
              Acme Support
            </span>
          </span>
          <span className="ml-auto flex w-[186px] items-center justify-between gap-2 overflow-hidden rounded-[9px] border border-border bg-surface py-[5px] pr-1.5 pl-2.5 text-[10.5px] leading-none whitespace-nowrap text-muted-foreground max-sm:hidden">
            <span className="truncate">Search conversations…</span>
            <kbd className="rounded-[5px] border border-border bg-card px-1.5 py-px font-sans text-[9.5px] leading-[1.3] text-fg-soft">
              ⌘K
            </kbd>
          </span>
        </div>

        <div className="grid min-h-0 flex-1 grid-cols-1 md:grid-cols-[200px_minmax(0,1fr)] xl:grid-cols-[212px_minmax(0,1fr)]">
          {/* Conversation list */}
          <div className="hidden min-w-0 flex-col gap-0.5 overflow-hidden border-r border-border bg-surface p-2.5 md:flex">
            <div className="flex items-center gap-1.5 px-1.5 pb-1 font-heading text-[13px] leading-none font-bold tracking-[-0.01em]">
              Inbox
              <span className="rounded-full bg-accent px-1.5 py-px font-sans text-[10px] font-bold text-lime-ink">
                24
              </span>
            </div>
            <div className="flex gap-1 px-0.5 pb-1.5">
              <span className="rounded-full bg-foreground px-2 py-[3px] text-[10px] leading-none font-semibold text-background">
                All
              </span>
              <span className="rounded-full px-2 py-[3px] text-[10px] leading-none font-medium text-muted-foreground">
                Assigned
              </span>
              <span className="rounded-full px-2 py-[3px] text-[10px] leading-none font-medium text-muted-foreground">
                Urgent
              </span>
            </div>

            {CONVERSATIONS.map((conversation) => (
              <div
                key={conversation.name}
                className={cn(
                  "flex min-w-0 flex-none gap-2 rounded-[10px] border px-[7px] py-[7px]",
                  conversation.active
                    ? "border-primary/40 bg-accent"
                    : "border-transparent",
                )}
              >
                <Avatar
                  initials={conversation.initials}
                  className={conversation.avatar}
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-1.5">
                    <span
                      className={cn(
                        "truncate text-[11px] leading-tight font-semibold",
                        conversation.unread && "font-bold",
                      )}
                    >
                      {conversation.name}
                    </span>
                    <span
                      className={cn(
                        "flex-none text-[9.5px] leading-tight text-muted-foreground",
                        conversation.active && "font-semibold text-lime-ink",
                      )}
                    >
                      {conversation.time}
                    </span>
                  </div>
                  <div className="mt-px truncate text-[10.5px] leading-[1.35] font-medium">
                    {conversation.subject}
                  </div>
                  <div className="mt-px truncate text-[10px] leading-[1.35] text-muted-foreground">
                    {conversation.snippet}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Open conversation */}
          <div className="flex min-h-0 min-w-0 flex-col bg-card">
            <div className="flex flex-none items-center gap-2 border-b border-border px-3.5 py-2 max-sm:px-3">
              <Avatar small initials="MC" className={AVATAR.mc} />
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 font-heading text-xs leading-[1.2] font-bold tracking-[-0.01em] whitespace-nowrap">
                  Maya Chen
                  <span className="rounded-md bg-accent px-1.5 py-0.5 text-[8.5px] leading-none font-bold tracking-[0.06em] text-lime-ink uppercase">
                    Urgent
                  </span>
                </div>
                <div className="mt-0.5 truncate text-[10px] leading-[1.2] text-muted-foreground">
                  Order #4821 · Refund request
                </div>
              </div>
              <span className="ml-auto inline-flex flex-none items-center gap-1.5 rounded-full border border-border bg-surface px-2 py-[3px] text-[10px] leading-none font-semibold whitespace-nowrap text-fg-soft">
                <i className="size-1.5 rounded-full bg-primary" />
                Open
              </span>
            </div>

            <div className="flex min-h-0 flex-1 flex-col gap-2 px-3.5 pt-3 pb-0.5 max-sm:px-3">
              <ChatBubble
                initials="MC"
                avatarClass={AVATAR.mc}
                meta="10:24 AM · via chat"
              >
                Hi! I was charged twice for order #4821. Could you help me get a
                refund?
              </ChatBubble>
              <ChatBubble
                agent
                initials="AR"
                avatarClass={AVATAR.agent}
                meta="10:26 AM · You"
              >
                No worries, Maya — let me pull up your order right now.
              </ChatBubble>
            </div>

            {/* Copilot draft */}
            <div className="mx-3.5 mt-1.5 mb-3 flex-none rounded-[14px] border border-primary/45 bg-linear-to-br from-accent/80 to-card px-3 py-2.5 shadow-[var(--shadow-ai)] max-sm:mx-3">
              <div className="flex items-center gap-1.5">
                <span className="grid size-[22px] flex-none place-items-center rounded-[7px] bg-primary text-primary-foreground">
                  <IconSparkles className="size-[13px]" stroke={2} />
                </span>
                <strong className="font-heading text-[11.5px] leading-none font-bold tracking-[-0.01em] whitespace-nowrap">
                  Copilot draft
                </strong>
                <span className="rounded-[5px] bg-primary/20 px-1.5 py-0.5 text-[8.5px] leading-none font-bold tracking-[0.06em] whitespace-nowrap text-lime-ink uppercase">
                  Suggested
                </span>
                <span className="ml-auto text-[9.5px] leading-none whitespace-nowrap text-muted-foreground max-sm:hidden">
                  Friendly · Confident
                </span>
              </div>

              <p className="mt-[7px] text-[11.5px] leading-[1.55] text-fg-soft">
                Hi Maya! I’m so sorry about the double charge — I’ve confirmed
                it on our end and issued a full refund. It should be back on
                your card within 3–5 business days.
              </p>

              <div className="mt-[9px] flex items-center gap-1.5">
                <span className="inline-flex h-[26px] items-center gap-1 rounded-lg bg-foreground px-2.5 text-[10.5px] leading-none font-semibold whitespace-nowrap text-background">
                  Send reply
                  <IconArrowRight className="size-3" stroke={2.2} />
                </span>
                <span className="inline-flex h-[26px] items-center rounded-lg border border-border bg-card px-2.5 text-[10.5px] leading-none font-semibold whitespace-nowrap text-fg-soft">
                  Edit draft
                </span>
                <span className="inline-flex h-[26px] items-center rounded-lg border border-border bg-card px-2.5 text-[10.5px] leading-none font-semibold whitespace-nowrap text-fg-soft max-[360px]:hidden">
                  Regenerate
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </BentoCard>
  );
}
