import Link from "next/link";
import { cn } from "@/lib/utils";

interface BrandHeaderProps {
  /** Visual variant for dark hero overlay vs light editorial surfaces */
  variant?: "overlay" | "editorial";
  /** Optional right-side contextual slot (e.g. step counter on /discover) */
  rightSlot?: React.ReactNode;
  className?: string;
}

/**
 * Refined TSUVIRA wordmark and minimal horizon glyph.
 * Intentionally restrained: no unnecessary top-level navigation clutter.
 */
export function BrandHeader({
  variant = "editorial",
  rightSlot,
  className,
}: BrandHeaderProps) {
  const isOverlay = variant === "overlay";

  return (
    <header
      className={cn(
        "w-full",
        isOverlay
          ? "text-[#F7F4EE]"
          : "border-b border-border/70 bg-background/85 text-foreground backdrop-blur-sm",
        className
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-8">
        <Link
          href="/"
          aria-label="TSUVIRA home"
          className={cn(
            "group inline-flex min-w-0 items-center gap-2.5 rounded-md py-1.5 transition-opacity focus-visible:outline-none focus-visible:ring-2 sm:gap-3",
            isOverlay
              ? "focus-visible:ring-[#F7F4EE]/70"
              : "focus-visible:ring-ring"
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              "flex size-7 shrink-0 items-center justify-center rounded-full border transition-colors",
              isOverlay
                ? "border-[#F7F4EE]/30 bg-[#F7F4EE]/10 text-[#F7F4EE] group-hover:border-[#F7F4EE]/60"
                : "border-primary/20 bg-primary/5 text-primary group-hover:border-primary/45"
            )}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="size-3.5"
              stroke="currentColor"
              strokeWidth={1.6}
            >
              <path d="M3 15.5h18" strokeLinecap="round" />
              <path d="M7.5 15.5a4.5 4.5 0 0 1 9 0" strokeLinecap="round" />
              <circle cx="12" cy="7" r="1" fill="currentColor" stroke="none" />
            </svg>
          </span>
          <span className="font-display text-lg font-semibold tracking-[0.18em] sm:text-[1.35rem] sm:tracking-[0.22em]">
            TSUVIRA
          </span>
        </Link>

        {rightSlot ? (
          <div className="flex shrink-0 items-center whitespace-nowrap">
            {rightSlot}
          </div>
        ) : null}
      </div>
    </header>
  );
}
