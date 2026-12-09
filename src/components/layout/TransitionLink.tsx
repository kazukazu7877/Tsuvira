"use client";

import type { MouseEvent } from "react";
import Link, { type LinkProps } from "next/link";
import { useRouteTransition } from "@/components/layout/AppShell";

type TransitionLinkProps = LinkProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps> & {
    children: React.ReactNode;
    onNavigateClick?: () => void;
  };

/**
 * Direct Next.js client `<Link>` coordinated cleanly with `AppShell`.
 * Performs immediate prefetched client navigation with zero `setTimeout` exit
 * delay, and smoothly returns scrolled home visits back to top when already on `/`.
 */
export function TransitionLink({
  href,
  onClick,
  onNavigateClick,
  prefetch = true,
  scroll = true,
  children,
  ...rest
}: TransitionLinkProps) {
  const { currentPath } = useRouteTransition();
  const hrefString = typeof href === "string" ? href : href.pathname ?? "/";

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    if (event.defaultPrevented) return;

    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      rest.target === "_blank"
    ) {
      return;
    }

    onNavigateClick?.();

    const targetPath = hrefString.split("?")[0]?.split("#")[0] || "/";
    if (targetPath === currentPath) {
      event.preventDefault();
      if (targetPath === "/" && typeof window !== "undefined") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }

    if (scroll && typeof window !== "undefined") {
      window.requestAnimationFrame(() => {
        window.scrollTo({ top: 0, behavior: "auto" });
      });
    }
  }

  return (
    <Link
      href={href}
      prefetch={prefetch}
      scroll={scroll}
      onClick={handleClick}
      {...rest}
    >
      {children}
    </Link>
  );
}
