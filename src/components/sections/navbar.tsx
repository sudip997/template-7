"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
} from "motion/react";
import { useTheme } from "next-themes";
import {
  IconArrowRight,
  IconChevronRight,
  IconMenu2,
  IconMoon,
  IconSun,
  IconX,
} from "@tabler/icons-react";
import { CloverMark } from "@/components/brand/clover-mark";
import { buttonVariants } from "@/components/ui/button";
import { useActiveSection } from "@/hooks/use-active-section";
import { cn } from "@/lib/utils";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const NAV_ITEMS = [
  { label: "Product", href: "#product" },
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "Customers", href: "#customers" },
] as const;

const SECTION_IDS = NAV_ITEMS.map((item) => item.href.slice(1));

const iconTransition = { duration: 0.22, ease: EASE } as const;

const subscribeToMount = () => () => {};
const getMountedOnClient = () => true;
const getMountedOnServer = () => false;

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    subscribeToMount,
    getMountedOnClient,
    getMountedOnServer,
  );
  const reduceMotion = useReducedMotion();

  const isDark = mounted && resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={
        mounted
          ? isDark
            ? "Switch to light theme"
            : "Switch to dark theme"
          : "Toggle theme"
      }
      className="relative grid size-9.5 flex-none place-items-center rounded-full border border-border/80 bg-card/70 text-fg-soft shadow-[var(--shadow-outline)] transition-colors duration-200 hover:border-border hover:bg-card hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
    >
      <AnimatePresence initial={false} mode="wait">
        <motion.span
          key={isDark ? "moon" : "sun"}
          initial={
            reduceMotion ? false : { opacity: 0, rotate: -40, scale: 0.6 }
          }
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={
            reduceMotion
              ? { opacity: 0 }
              : { opacity: 0, rotate: 40, scale: 0.6 }
          }
          transition={reduceMotion ? { duration: 0 } : iconTransition}
          className="grid place-items-center"
        >
          {isDark ? (
            <IconMoon className="size-[18px]" stroke={1.8} />
          ) : (
            <IconSun className="size-[18px]" stroke={1.8} />
          )}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

export function Navbar() {
  const reduceMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const activeSection = useActiveSection(SECTION_IDS);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Subtle elevation once the page leaves the top.
  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        setScrolled(window.scrollY > 8);
        frame = 0;
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  // Mobile menu: scroll lock, Escape to close, focus handling.
  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    const previousPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const focusFrame = requestAnimationFrame(() => {
      panelRef.current
        ?.querySelector<HTMLElement>("a, button")
        ?.focus({ preventScroll: true });
    });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus({ preventScroll: true });
      }
    };

    const desktop = window.matchMedia("(min-width: 1024px)");
    const onBreakpoint = (event: MediaQueryListEvent) => {
      if (event.matches) setMenuOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onBreakpoint);

    return () => {
      cancelAnimationFrame(focusFrame);
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPaddingRight;
      window.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onBreakpoint);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);
  const elevated = scrolled || menuOpen;
  const highlightedHref =
    hoveredHref ?? (activeSection ? `#${activeSection}` : null);

  return (
    <>
      {/* Mobile backdrop (outside the header so the header's backdrop-filter
          does not become its containing block) */}
      <AnimatePresence>
        {menuOpen && (
          <motion.button
            key="mobile-backdrop"
            type="button"
            tabIndex={-1}
            aria-label="Close menu"
            onClick={closeMenu}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.2 }}
            className="fixed inset-0 z-40 cursor-default bg-foreground/25 backdrop-blur-[2px] lg:hidden"
          />
        )}
      </AnimatePresence>

      <header
        id="top"
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow] duration-300",
          elevated
            ? "border-b border-border/70 bg-background/80 shadow-[0_18px_40px_-32px_rgba(23,26,20,0.45)] backdrop-blur-xl"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-full focus:bg-foreground focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-background"
        >
          Skip to content
        </a>

        <motion.div
          initial={reduceMotion ? false : { y: -24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: reduceMotion ? 0 : 0.7, ease: EASE }}
          className={cn(
            "relative z-50 mx-auto flex w-full max-w-[1120px] items-center justify-between gap-4 px-6 transition-[height] duration-300 max-sm:px-[18px]",
            scrolled ? "h-16" : "h-18 max-sm:h-16",
          )}
        >
          {/* Brand */}
          <a
            href="#top"
            aria-label="Clover — back to top"
            className="group flex flex-none items-center gap-2.5 rounded-full focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
          >
            <CloverMark className="size-7 rounded-[9px] transition-transform duration-300 group-hover:-rotate-6" />
            <span className="font-heading text-[18px] leading-none font-bold tracking-[-0.03em]">
              Clover
            </span>
          </a>

          {/* Desktop links */}
          <nav aria-label="Primary" className="hidden lg:block">
            <LayoutGroup id="navbar">
              <ul
                className="flex items-center gap-1"
                onMouseLeave={() => setHoveredHref(null)}
              >
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.href.slice(1);
                  const isHighlighted = highlightedHref === item.href;

                  return (
                    <li key={item.href} className="relative">
                      <a
                        href={item.href}
                        onMouseEnter={() => setHoveredHref(item.href)}
                        onFocus={() => setHoveredHref(item.href)}
                        onBlur={() => setHoveredHref(null)}
                        aria-current={isActive ? "page" : undefined}
                        className={cn(
                          "relative inline-flex h-9 items-center rounded-full px-3.5 text-[13.5px] font-medium tracking-[-0.005em] transition-colors duration-200 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none",
                          isHighlighted ? "text-foreground" : "text-fg-soft",
                        )}
                      >
                        {isHighlighted && (
                          <motion.span
                            layoutId="navbar-link-highlight"
                            aria-hidden="true"
                            className={cn(
                              "absolute inset-0 rounded-full",
                              isActive ? "bg-accent" : "bg-surface",
                            )}
                            transition={
                              reduceMotion
                                ? { duration: 0 }
                                : { type: "spring", stiffness: 420, damping: 34 }
                            }
                          />
                        )}
                        <span className="relative z-10 flex items-center gap-1.5">
                          {item.label}
                          {isActive && (
                            <span
                              aria-hidden="true"
                              className="size-1.5 rounded-full bg-primary"
                            />
                          )}
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </LayoutGroup>
          </nav>

          {/* Actions */}
          <div className="flex flex-none items-center gap-1.5 sm:gap-2">
            <ThemeToggle />

            <a
              href="#login"
              className="hidden h-9 items-center rounded-full px-3 text-[13.5px] font-medium text-fg-soft transition-colors hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none sm:inline-flex"
            >
              Log in
            </a>

            <a
              href="#get-started"
              className={cn(
                buttonVariants({ variant: "default", size: "lg" }),
                "hidden h-10 rounded-full px-5 text-[13.5px] font-semibold tracking-[-0.01em] shadow-[var(--shadow-btn)] hover:-translate-y-0.5 hover:bg-primary hover:shadow-[var(--shadow-btn-hover)] active:translate-y-0 sm:inline-flex",
              )}
            >
              Start free trial
              <IconArrowRight
                className="size-4 transition-transform duration-200 group-hover/button:translate-x-0.5"
                stroke={2}
              />
            </a>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="grid size-9.5 flex-none place-items-center rounded-full border border-border/80 bg-card/70 text-foreground shadow-[var(--shadow-outline)] transition-colors hover:bg-card focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none lg:hidden"
            >
              <AnimatePresence initial={false} mode="wait">
                <motion.span
                  key={menuOpen ? "close" : "menu"}
                  initial={reduceMotion ? false : { opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.7 }}
                  transition={reduceMotion ? { duration: 0 } : iconTransition}
                  className="grid place-items-center"
                >
                  {menuOpen ? (
                    <IconX className="size-[19px]" stroke={1.8} />
                  ) : (
                    <IconMenu2 className="size-[19px]" stroke={1.8} />
                  )}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </motion.div>

        {/* Mobile panel */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              ref={panelRef}
              key="mobile-panel"
              id="mobile-menu"
              initial={
                reduceMotion ? false : { opacity: 0, y: -10, scale: 0.985 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                reduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: -8, scale: 0.99 }
              }
              transition={{ duration: reduceMotion ? 0 : 0.28, ease: EASE }}
              className="absolute top-full right-3 left-3 z-50 mt-2 max-h-[calc(100dvh-5.5rem)] origin-top overflow-x-hidden overflow-y-auto overscroll-contain rounded-2xl border border-border bg-card p-2 shadow-[var(--shadow-float)] sm:right-6 sm:left-auto sm:w-[380px] sm:origin-top-right lg:hidden"
            >
              <nav aria-label="Mobile primary">
                <ul className="flex flex-col gap-0.5">
                  {NAV_ITEMS.map((item) => {
                    const isActive = activeSection === item.href.slice(1);

                    return (
                      <li key={item.href}>
                        <a
                          href={item.href}
                          onClick={closeMenu}
                          aria-current={isActive ? "page" : undefined}
                          className={cn(
                            "flex items-center justify-between gap-3 rounded-xl px-3.5 py-3 text-[15px] font-medium transition-colors focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none",
                            isActive
                              ? "bg-accent text-foreground"
                              : "text-fg-soft hover:bg-surface hover:text-foreground",
                          )}
                        >
                          <span className="flex items-center gap-2">
                            {isActive && (
                              <span
                                aria-hidden="true"
                                className="size-1.5 rounded-full bg-primary"
                              />
                            )}
                            {item.label}
                          </span>
                          <IconChevronRight
                            aria-hidden="true"
                            className="size-4 flex-none text-muted-foreground"
                            stroke={1.8}
                          />
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <div className="mt-2 grid gap-2 border-t border-border/70 p-2 pt-3">
                <a
                  href="#login"
                  onClick={closeMenu}
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "h-11 w-full rounded-full border-border bg-card text-[14px] font-semibold text-foreground shadow-[var(--shadow-outline)]",
                  )}
                >
                  Log in
                </a>
                <a
                  href="#get-started"
                  onClick={closeMenu}
                  className={cn(
                    buttonVariants({ variant: "default", size: "lg" }),
                    "h-11 w-full rounded-full text-[14px] font-semibold shadow-[var(--shadow-btn)]",
                  )}
                >
                  Start free trial
                  <IconArrowRight
                    className="size-4 transition-transform duration-200 group-hover/button:translate-x-0.5"
                    stroke={2}
                  />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
