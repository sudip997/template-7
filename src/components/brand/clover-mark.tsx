import { cn } from "@/lib/utils";

/**
 * Clover logo mark: four rounded petals with a small "stem" stroke.
 * Uses the logo tokens so it adapts automatically to light and dark themes.
 */
export function CloverMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "grid size-6.5 flex-none place-items-center rounded-lg bg-logo-bg text-logo-fg",
        className,
      )}
    >
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="size-[15px]"
        aria-hidden="true"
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
    </span>
  );
}
