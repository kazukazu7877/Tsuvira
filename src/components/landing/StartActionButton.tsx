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
 * product brief, but its exact source file was not present in the workspace.
 * This is a clean, accessible temporary placeholder component styled with
 * Tsuvira's design tokens so the original liquid-gradient component can drop in
 * here without touching surrounding layout code.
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
        "group relative inline-flex min-h-13 items-center justify-center gap-3.5 rounded-full border border-[#F7F4EE]/25 bg-[#F7F4EE] px-8 py-3.5 text-sm font-semibold tracking-[0.18em] text-[#171D1A] shadow-[0_14px_34px_-12px_rgba(0,0,0,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FAF7F2] hover:shadow-[0_18px_40px_-10px_rgba(184,93,59,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7F4EE] focus-visible:ring-offset-2 focus-visible:ring-offset-[#121916] active:translate-y-0",
        className
      )}
    >
      <span>{label}</span>
      <span
        aria-hidden="true"
        className="flex size-7 items-center justify-center rounded-full bg-[#1F3A32] text-[#FAF7F2] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:bg-[#B85D3B]"
      >
        <ArrowRight className="size-3.5" />
      </span>
    </Link>
  );
}
