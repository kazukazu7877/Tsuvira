import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface StartActionButtonProps {
  href?: string;
  label?: string;
  className?: string;
}

/**
 * Isolated START CTA component for the Tsuvira landing page.
 *
 * NOTE: A custom liquid-gradient START button reference was specified in the
 * product brief, but its exact source file is not present in the workspace.
 * This accessible temporary button uses centralised Tsuvira tokens and
 * refined motion transitions until the original component is supplied.
 */
export function StartActionButton({
  href = "/discover",
  label = "START",
  className,
}: StartActionButtonProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group relative inline-flex min-h-12 items-center justify-center gap-4 rounded-full border border-hero-ink/25 bg-hero-ink px-7 py-3 text-xs font-semibold tracking-[0.2em] text-foreground shadow-[0_14px_32px_-14px_rgba(0,0,0,0.6)] transition-[transform,background-color,box-shadow,border-color] duration-200 ease-out hover:-translate-y-0.5 hover:border-hero-ink hover:bg-card hover:shadow-[0_20px_38px_-14px_rgba(184,93,59,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hero-ink focus-visible:ring-offset-2 focus-visible:ring-offset-hero-canvas active:translate-y-0 active:scale-[0.985] sm:min-h-13 sm:px-8 sm:text-[13px]",
        className
      )}
    >
      <span>{label}</span>
      <span
        aria-hidden="true"
        className="flex size-7 items-center justify-center rounded-full bg-primary text-primary-foreground transition-[transform,background-color] duration-200 ease-out group-hover:translate-x-0.5 group-hover:bg-accent"
      >
        <ArrowRight className="size-3.5" />
      </span>
    </Link>
  );
}
