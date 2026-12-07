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
 * Client-side Next.js Link coordinated with `AppShell` route transitions.
 * Preserves modifier-key clicks, prefetching, and native browser tab actions.
 */
export function TransitionLink({
  href,
  onClick,
  onNavigateClick,
  prefetch = true,
  children,
  ...rest
}: TransitionLinkProps) {
  const { navigate, currentPath } = useRouteTransition();
  const hrefString = typeof href === "string" ? href : href.pathname ?? "/";

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    if (event.defaultPrevented) return;

    // Allow native browser behavior for new tabs, middle clicks, or downloads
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

    event.preventDefault();
    onNavigateClick?.();

    const targetPath = hrefString.split("?")[0]?.split("#")[0] || "/";
    if (targetPath === currentPath) {
      return;
    }

    navigate(hrefString);
  }

  return (
    <Link href={href} prefetch={prefetch} onClick={handleClick} {...rest}>
      {children}
    </Link>
  );
}
