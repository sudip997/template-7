import type { ComponentType } from "react";
import {
  IconAdjustmentsHorizontal,
  IconArrowRight,
  IconArrowUp,
  IconBolt,
  IconBook,
  IconChartBar,
  IconChevronDown,
  IconDots,
  IconInbox,
  IconSearch,
  IconSparkles,
  IconStar,
  IconTicket,
  IconUsers,
} from "@tabler/icons-react";
import { cn } from "@/lib/utils";
import { CloverMark } from "@/components/brand/clover-mark";

export { CloverMark };

type IconComponent = ComponentType<{ className?: string; stroke?: number }>;

const avatarStyles = {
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

const conversations: Conversation[] = [
  {
    initials: "MC",
    avatar: avatarStyles.mc,
    name: "Maya Chen",
    time: "2m",
    subject: "Refund for order #4821",
    snippet: "I was charged twice for the same order…",
    active: true,
  },
  {
    initials: "DR",
    avatar: avatarStyles.dr,
    name: "Daniel Ross",
    time: "14m",
    subject: "Can't connect my workspace",
    snippet: "The integration keeps timing out when I try…",
    unread: true,
  },
  {
    initials: "SM",
    avatar: avatarStyles.sm,
    name: "Sofia Marino",
    time: "32m",
    subject: "Upgrade to the Growth plan",
    snippet: "We'd like to add three more seats to our…",
    unread: true,
  },
  {
    initials: "JP",
    avatar: avatarStyles.jp,
    name: "James Patel",
    time: "1h",
    subject: "Where is my order?",
    snippet: "It's been six days since I placed the order…",
  },
  {
    initials: "PN",
    avatar: avatarStyles.pn,
    name: "Priya Nair",
    time: "2h",
    subject: "Loving the new dashboard",
    snippet: "Just wanted to say the new analytics view…",
  },
];

const customerMessages = [
  {
    text: "Hi! I was charged twice for order #4821. Could you help me get a refund?",
    time: "10:24 AM · via chat",
  },
  {
    text: "It's showing as two separate charges on my statement too.",
    time: "10:25 AM",
  },
];

const agentReply =
  "No worries, Maya — let me pull up your order right now.";

const copilotDraft =
  "Hi Maya! I'm so sorry about the double charge — that's not the experience we want. I've confirmed it on our end and issued a full refund. It should be back on your card within 3–5 business days.";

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
        small ? "size-7 text-[10.5px]" : "size-8.5 text-[11.5px]",
        className,
      )}
    >
      {initials}
    </span>
  );
}

function SidebarItem({
  icon: Icon,
  label,
  active,
  count,
  muted,
  tag,
}: {
  icon: IconComponent;
  label: string;
  active?: boolean;
  count?: string;
  muted?: boolean;
  tag?: string;
}) {
  return (
    <span
      className={cn(
        "flex h-[34px] items-center gap-[9px] rounded-[9px] px-2.5 text-[13px] font-medium text-fg-soft",
        active && "bg-accent font-semibold text-foreground",
      )}
    >
      <Icon
        className={cn("size-[17px] flex-none text-muted-foreground", active && "text-lime-ink")}
        stroke={1.8}
      />
      {label}
      {count ? (
        <span
          className={cn(
            "ml-auto rounded-full px-1.5 py-px text-[11px] font-semibold",
            muted
              ? "bg-surface-2 text-muted-foreground"
              : "bg-primary text-primary-foreground",
          )}
        >
          {count}
        </span>
      ) : null}
      {tag ? (
        <span className="ml-auto rounded-md bg-accent px-1.5 py-0.5 text-[9.5px] font-bold tracking-[0.05em] text-lime-ink uppercase">
          {tag}
        </span>
      ) : null}
    </span>
  );
}

function ChatBubble({
  agent,
  initials,
  avatarClass,
  time,
  children,
}: {
  agent?: boolean;
  initials: string;
  avatarClass: string;
  time: string;
  children: string;
}) {
  return (
    <div
      className={cn(
        "mb-[9px] flex max-w-[94%] items-end gap-[9px] max-sm:max-w-full",
        agent && "ml-auto flex-row-reverse",
      )}
    >
      <Avatar small initials={initials} className={avatarClass} />
      <div>
        <div
          className={cn(
            "rounded-[14px] rounded-bl-[4px] border border-border/70 bg-surface px-3 py-2 text-[13px] leading-[1.5]",
            agent && "rounded-bl-[14px] rounded-br-[4px] border-primary/30 bg-accent",
          )}
        >
          {children}
        </div>
        <div
          className={cn(
            "mt-1 pl-0.5 text-[11px] text-muted-foreground",
            agent && "pr-0.5 pl-0 text-right",
          )}
        >
          {time}
        </div>
      </div>
    </div>
  );
}

/**
 * Decorative product preview for the hero: a support inbox with an open
 * conversation and a Copilot-suggested reply. Purely presentational.
 */
export function HeroDashboard() {
  return (
    <div className="relative z-[2] overflow-hidden rounded-[22px] border border-border bg-card text-left text-[13px] leading-[1.45] text-foreground shadow-[var(--shadow-card)]">
      {/* Top bar */}
      <div className="flex h-[54px] items-center gap-3.5 border-b border-border bg-card px-4 max-sm:gap-2 max-sm:px-3">
        <div className="flex flex-none gap-1.5 max-[720px]:hidden" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-[#EE9A8E]" />
          <span className="size-2.5 rounded-full bg-[#F2CE85]" />
          <span className="size-2.5 rounded-full bg-[#A6D98A]" />
        </div>
        <div className="flex min-w-0 items-center gap-2">
          <CloverMark />
          <span className="font-heading text-[14.5px] font-bold tracking-[-0.02em] whitespace-nowrap">
            Clover
          </span>
          <span className="ml-1 inline-flex items-center gap-1 rounded-lg border border-border bg-surface px-2 py-1 text-xs font-medium whitespace-nowrap text-fg-soft max-sm:hidden">
            Acme Support
            <IconChevronDown className="size-3" stroke={2} />
          </span>
        </div>
        <div className="mx-auto flex w-[min(330px,36%)] items-center gap-2 overflow-hidden rounded-[10px] border border-border/70 bg-surface px-2.5 py-[7px] text-[12.5px] whitespace-nowrap text-muted-foreground max-[960px]:hidden">
          <IconSearch className="size-4 flex-none" stroke={1.8} />
          <span className="truncate">Search conversations, customers…</span>
          <kbd className="ml-auto rounded-md border border-border bg-card px-1.5 py-0.5 font-sans text-[11px] text-muted-foreground">
            ⌘K
          </kbd>
        </div>
      </div>

      <div className="grid h-[548px] grid-cols-[206px_306px_minmax(0,1fr)] max-[1180px]:grid-cols-[190px_276px_minmax(0,1fr)] max-[900px]:h-[540px] max-[900px]:grid-cols-[262px_minmax(0,1fr)] max-[720px]:h-auto max-[720px]:grid-cols-[minmax(0,1fr)]">
        {/* Sidebar */}
        <aside className="flex min-w-0 flex-col border-r border-border bg-surface px-2.5 pt-3.5 pb-3 max-[900px]:hidden">
          <div className="px-2.5 py-1.5 text-[10.5px] font-semibold tracking-[0.08em] text-muted-foreground uppercase">
            Workspace
          </div>
          <nav className="mb-2.5 flex flex-col gap-0.5">
            <SidebarItem icon={IconInbox} label="Inbox" active count="24" />
            <SidebarItem icon={IconTicket} label="Tickets" count="18" muted />
            <SidebarItem icon={IconUsers} label="Customers" />
            <SidebarItem icon={IconChartBar} label="Analytics" />
            <SidebarItem icon={IconBook} label="Knowledge" />
          </nav>
          <div className="px-2.5 py-1.5 text-[10.5px] font-semibold tracking-[0.08em] text-muted-foreground uppercase">
            Automation
          </div>
          <nav className="mb-2.5 flex flex-col gap-0.5">
            <SidebarItem icon={IconSparkles} label="Copilot" tag="New" />
            <SidebarItem icon={IconBolt} label="Macros" />
            <SidebarItem icon={IconAdjustmentsHorizontal} label="Settings" />
          </nav>
          <div className="mt-auto rounded-xl border border-border bg-card p-3">
            <div className="flex justify-between text-xs font-semibold">
              <span className="font-medium text-fg-soft">Copilot usage</span>
              <span>72%</span>
            </div>
            <div className="mt-2 mb-2 h-1.5 overflow-hidden rounded-full bg-surface-2">
              <span className="block h-full w-[72%] rounded-full bg-linear-to-r from-primary to-[#B7F34A]" />
            </div>
            <p className="text-[11px] leading-[1.4] text-muted-foreground">
              1,440 of 2,000 drafts this month
            </p>
          </div>
        </aside>

        {/* Inbox list */}
        <div className="flex min-w-0 flex-col border-r border-border bg-card max-[720px]:hidden">
          <div className="flex items-center justify-between pt-3 pr-3 pb-1.5 pl-4">
            <div className="flex items-center gap-2 font-heading text-[15px] font-bold tracking-[-0.01em]">
              Inbox
              <span className="rounded-full bg-accent px-1.5 py-px font-sans text-[11px] font-semibold text-lime-ink">
                24
              </span>
            </div>
            <span className="grid size-7 flex-none place-items-center rounded-[9px] text-muted-foreground">
              <IconAdjustmentsHorizontal className="size-4" stroke={1.8} />
            </span>
          </div>
          <div className="flex gap-1 px-3 pb-2">
            <span className="rounded-full bg-foreground px-2.5 py-1 text-xs font-semibold text-background">
              All
            </span>
            <span className="rounded-full px-2.5 py-1 text-xs font-medium text-muted-foreground">
              Assigned
            </span>
            <span className="rounded-full px-2.5 py-1 text-xs font-medium text-muted-foreground">
              Urgent
            </span>
          </div>
          <div className="flex flex-col gap-0.5 overflow-hidden px-2">
            {conversations.map((conversation) => (
              <div
                key={conversation.name}
                className={cn(
                  "grid grid-cols-[34px_minmax(0,1fr)] gap-2.5 rounded-xl border border-transparent px-2.5 py-[9px]",
                  conversation.active && "border-primary/35 bg-accent/70",
                )}
              >
                <Avatar initials={conversation.initials} className={conversation.avatar} />
                <div className="min-w-0">
                  <div className="flex items-baseline justify-between gap-2">
                    <span
                      className={cn(
                        "text-[13px] font-semibold",
                        conversation.unread && "font-bold",
                      )}
                    >
                      {conversation.name}
                    </span>
                    <span
                      className={cn(
                        "flex-none text-[11px] text-muted-foreground",
                        conversation.active && "font-semibold text-lime-ink",
                      )}
                    >
                      {conversation.time}
                    </span>
                  </div>
                  <div className="mt-0.5 truncate text-[12.5px] font-medium">
                    {conversation.subject}
                  </div>
                  <div className="mt-px truncate text-xs text-muted-foreground">
                    {conversation.snippet}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Conversation */}
        <div className="flex min-w-0 flex-col bg-card max-[720px]:min-h-[500px]">
          <div className="flex items-center justify-between gap-2.5 border-b border-border px-4 py-[11px] max-sm:px-3">
            <div className="flex min-w-0 items-center gap-2.5">
              <Avatar small initials="MC" className={avatarStyles.mc} />
              <div className="min-w-0">
                <div className="flex items-center gap-2 font-heading text-sm font-bold tracking-[-0.01em] whitespace-nowrap">
                  Maya Chen
                  <span className="rounded-md bg-accent px-1.5 py-0.5 text-[9.5px] font-bold tracking-[0.05em] text-lime-ink uppercase">
                    Urgent
                  </span>
                </div>
                <div className="mt-px truncate text-xs text-muted-foreground">
                  Order #4821 · Refund request
                </div>
              </div>
            </div>
            <div className="flex flex-none items-center gap-1 max-[960px]:hidden">
              <span className="mr-1 inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-2.5 py-[3px] text-[11px] font-semibold whitespace-nowrap text-fg-soft">
                <i className="size-1.5 rounded-full bg-primary" />
                Open
              </span>
              <span className="grid size-7 flex-none place-items-center rounded-[9px] text-muted-foreground">
                <IconStar className="size-4" stroke={1.8} />
              </span>
              <span className="grid size-7 flex-none place-items-center rounded-[9px] text-muted-foreground">
                <IconDots className="size-4" stroke={2} />
              </span>
            </div>
          </div>

          <div className="flex-1 overflow-hidden bg-[radial-gradient(circle_at_1px_1px,var(--dot)_1px,transparent_0)] px-[18px] pt-3.5 pb-1 [background-size:18px_18px] max-sm:px-3">
            <div className="mb-3 flex justify-center">
              <span className="rounded-full border border-border/70 bg-surface px-2.5 py-0.5 text-[11px] text-muted-foreground">
                Today · 10:24 AM
              </span>
            </div>

            {customerMessages.map((message) => (
              <ChatBubble
                key={message.time}
                initials="MC"
                avatarClass={avatarStyles.mc}
                time={message.time}
              >
                {message.text}
              </ChatBubble>
            ))}

            <ChatBubble
              agent
              initials="AR"
              avatarClass={avatarStyles.agent}
              time="10:26 AM · You"
            >
              {agentReply}
            </ChatBubble>

            <div className="mt-3 rounded-2xl border border-primary/40 bg-linear-to-br from-accent/80 to-card px-3.5 py-3 shadow-[var(--shadow-ai)]">
              <div className="mb-[7px] flex items-center gap-[7px]">
                <span className="grid size-6 flex-none place-items-center rounded-lg bg-primary text-primary-foreground">
                  <IconSparkles className="size-3.5" stroke={2} />
                </span>
                <span className="font-heading text-[12.5px] font-bold tracking-[-0.01em] whitespace-nowrap">
                  Copilot draft
                </span>
                <span className="rounded-md bg-accent px-1.5 py-0.5 text-[9.5px] font-bold tracking-[0.05em] whitespace-nowrap text-lime-ink uppercase">
                  Suggested
                </span>
                <span className="ml-auto text-[11px] whitespace-nowrap text-muted-foreground max-[1180px]:hidden">
                  Friendly · Confident
                </span>
              </div>
              <p className="text-[13px] leading-[1.58] text-fg-soft">{copilotDraft}</p>
              <div className="mt-[11px] flex items-center gap-1.5">
                <span className="inline-flex h-7 items-center gap-1.5 rounded-lg bg-foreground px-2.75 text-xs font-semibold whitespace-nowrap text-background">
                  Send reply
                  <IconArrowRight className="size-3.25" stroke={2.2} />
                </span>
                <span className="inline-flex h-7 items-center rounded-lg border border-border bg-card px-2.75 text-xs font-semibold whitespace-nowrap text-fg-soft">
                  Edit draft
                </span>
                <span className="inline-flex h-7 items-center rounded-lg border border-border bg-card px-2.75 text-xs font-semibold whitespace-nowrap text-fg-soft">
                  Regenerate
                </span>
              </div>
            </div>
          </div>

          <div className="mx-3.5 mt-2 mb-[13px] flex items-center gap-2 rounded-[14px] border border-border bg-card py-1.25 pr-1.5 pl-3.5 shadow-[var(--shadow-composer)] max-sm:mx-2.5">
            <span className="flex-1 text-[13px] text-muted-foreground">Write a reply…</span>
            <span className="grid size-7 flex-none place-items-center text-lime-ink">
              <IconSparkles className="size-4" stroke={2} />
            </span>
            <span className="grid size-7.5 flex-none place-items-center rounded-[9px] bg-primary text-primary-foreground">
              <IconArrowUp className="size-[15px]" stroke={2.2} />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
