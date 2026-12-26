"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { cn } from "@/lib/utils";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: EASE },
  },
};

/* -------------------------------------------------------------------------- */
/*  Fictional brand marks — 24×24 grid, monochrome via currentColor            */
/* -------------------------------------------------------------------------- */

function NorthwindMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="size-full"
    >
      <path
        d="M11.15 3.2 3.7 20.3l7.45-4.7Z"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeLinejoin="round"
      />
      <path
        d="M12.85 3.2 20.3 20.3l-7.45-4.7Z"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function LumioMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="size-full"
    >
      <circle
        cx="12"
        cy="12"
        r="7.4"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeDasharray="37 9.5"
        transform="rotate(-25 12 12)"
      />
      <circle cx="12" cy="12" r="2.6" fill="currentColor" />
    </svg>
  );
}

function KestrelMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="size-full"
    >
      <path
        d="M11.2 19 2.7 5l7.05 4.4Z"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeLinejoin="round"
      />
      <path
        d="M12.8 19 21.3 5l-7.05 4.4Z"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function OrbitMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="size-full"
    >
      <circle cx="12" cy="12" r="4.3" fill="currentColor" />
      <ellipse
        cx="12"
        cy="12"
        rx="10"
        ry="4.4"
        transform="rotate(-28 12 12)"
        stroke="currentColor"
        strokeWidth="1.8"
      />
    </svg>
  );
}

function FathomMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="size-full"
    >
      <path
        d="m3.8 6.4 8.2 5.2 8.2-5.2"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="m6.7 11.6 5.3 3.4 5.3-3.4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="m9.6 16.2 2.4 1.55 2.4-1.55"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function FernMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="size-full"
    >
      <path
        d="M12 3.4c4.6 3 5.2 7.4 0 12.6-5.2-5.2-4.6-9.6 0-12.6Z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path
        d="M12 20.4V6.8"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

function VertexMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="size-full"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 3.3 21.2 19.9H2.8L12 3.3Zm0 7.9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function HalcyonMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="size-full"
    >
      <path
        d="M5.5 15.1a6.5 6.5 0 0 1 13 0"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path
        d="M8.3 15.1a3.7 3.7 0 0 1 7.4 0"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path
        d="M3 16h18"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/*  Brand list — swap names, marks or wordmark styles here                     */
/* -------------------------------------------------------------------------- */

type PartnerLogo = {
  name: string;
  mark: ReactNode;
  wordmark: ReactNode;
  wordmarkClassName: string;
};

export const PARTNER_LOGOS: readonly PartnerLogo[] = [
  {
    name: "Northwind",
    mark: <NorthwindMark />,
    wordmark: "Northwind",
    wordmarkClassName: "font-semibold tracking-[-0.02em]",
  },
  {
    name: "lumio",
    mark: <LumioMark />,
    wordmark: "lumio",
    wordmarkClassName: "font-extrabold tracking-[-0.035em]",
  },
  {
    name: "Kestrel",
    mark: <KestrelMark />,
    wordmark: "KESTREL",
    wordmarkClassName:
      "text-[14px] font-bold tracking-[0.16em] max-sm:text-[13px]",
  },
  {
    name: "Orbit Labs",
    mark: <OrbitMark />,
    wordmark: (
      <>
        Orbit <span className="font-medium">Labs</span>
      </>
    ),
    wordmarkClassName: "font-bold tracking-[-0.025em]",
  },
  {
    name: "fathom",
    mark: <FathomMark />,
    wordmark: "fathom",
    wordmarkClassName: "font-semibold tracking-[0.01em]",
  },
  {
    name: "Fern & Co.",
    mark: <FernMark />,
    wordmark: (
      <>
        Fern <span className="font-medium">&amp; Co.</span>
      </>
    ),
    wordmarkClassName: "font-bold tracking-[-0.02em]",
  },
  {
    name: "Vertex",
    mark: <VertexMark />,
    wordmark: "Vertex",
    wordmarkClassName: "font-extrabold tracking-[-0.04em]",
  },
  {
    name: "Halcyon",
    mark: <HalcyonMark />,
    wordmark: "Halcyon",
    wordmarkClassName: "font-medium tracking-[0.015em]",
  },
];

const GROUP_GAP =
  "shrink-0 gap-x-14 pr-14 max-lg:gap-x-12 max-lg:pr-12 max-sm:gap-x-10 max-sm:pr-10";

/**
 * Each half of the marquee track repeats the logo set this many times.
 * One half has to be wider than the viewport: when the animation is near
 * the end of its cycle, the visible window sits entirely inside the second
 * half, so a shorter half would run out of logos and leave a blank gap
 * before the loop restarts (visible on screens wider than ~1250px).
 * 4 repeats ≈ 4400–4970px, enough for 4K/ultrawide viewports.
 */
const REPEATS_PER_HALF = 4;

function LogoItem({
  logo,
  hidden = false,
}: {
  logo: PartnerLogo;
  hidden?: boolean;
}) {
  return (
    <li
      aria-hidden={hidden ? true : undefined}
      className="flex flex-none items-center gap-[9px] text-muted-foreground transition-colors duration-200 hover:text-foreground"
    >
      <span
        aria-hidden="true"
        className="grid size-[22px] flex-none place-items-center max-sm:size-5"
      >
        {logo.mark}
      </span>
      <span
        className={cn(
          "font-heading text-[17px] leading-none whitespace-nowrap max-sm:text-[15.5px]",
          logo.wordmarkClassName,
        )}
      >
        {logo.wordmark}
      </span>
    </li>
  );
}

/**
 * One half of the marquee track. Carries its own trailing gap so the seam
 * between both halves matches the spacing between individual logos.
 * Only the first copy of the first half is exposed to assistive tech.
 */
function MarqueeHalf({ clone = false }: { clone?: boolean }) {
  return (
    <ul
      aria-hidden={clone ? true : undefined}
      className={cn("flex items-center", GROUP_GAP)}
    >
      {Array.from({ length: REPEATS_PER_HALF }).map((_, copy) =>
        PARTNER_LOGOS.map((logo) => (
          <LogoItem
            key={`${copy}-${logo.name}`}
            logo={logo}
            hidden={clone || copy > 0}
          />
        )),
      )}
    </ul>
  );
}

export function LogoCloud() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="trusted-by"
      aria-labelledby="logo-cloud-heading"
      className="relative scroll-mt-20 mt-12 bg-background pt-14 pb-18 text-foreground max-sm:pt-14 max-sm:pb-14"
    >
      <motion.div
        variants={container}
        initial={reduceMotion ? false : "hidden"}
        whileInView="show"
        viewport={{ once: true, amount: 0.35 }}
      >
        <motion.h2
          id="logo-cloud-heading"
          variants={fadeUp}
          className="mx-auto flex max-w-[1120px] items-center justify-center gap-4 px-6 text-center text-[13px] leading-[1.4] font-medium tracking-[0.005em] text-muted-foreground max-sm:px-[18px] max-sm:text-[12.5px]"
        >
          <span
            aria-hidden="true"
            className="hidden h-px w-10 flex-none bg-border sm:block"
          />
          <span>
            Trusted by{" "}
            <strong className="font-semibold text-foreground">4,000+</strong>{" "}
            customer-obsessed teams
          </span>
          <span
            aria-hidden="true"
            className="hidden h-px w-10 flex-none bg-border sm:block"
          />
        </motion.h2>

        <motion.div variants={fadeUp} className="mt-12 sm:mt-14">
          {/* Infinite marquee: two identical halves, each carrying its own
              trailing gap, so translating -50% loops seamlessly. */}
          <div className="group relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] motion-reduce:hidden max-sm:[mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)] mx-7 md:mx-20 lg:mx-50">
            <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
              <MarqueeHalf />
              <MarqueeHalf clone />
            </div>
          </div>

          {/* Static wrapped grid when the visitor prefers reduced motion */}
          <ul className="mx-auto hidden max-w-[1120px] flex-wrap items-center justify-center gap-x-10 gap-y-6 px-6 motion-reduce:flex max-sm:gap-x-8 max-sm:px-[18px]">
            {PARTNER_LOGOS.map((logo) => (
              <LogoItem key={logo.name} logo={logo} />
            ))}
          </ul>
        </motion.div>
      </motion.div>
    </section>
  );
}
