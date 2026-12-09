"use client";

import {
  Suspense,
  createContext,
  useCallback,
  useContext,
  useMemo,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { MotionConfig } from "motion/react";
import { BrandHeader } from "@/components/layout/BrandHeader";

interface RouteTransitionContextValue {
  currentPath: string;
  navigate: (href: string) => void;
}

const RouteTransitionContext = createContext<RouteTransitionContextValue>({
  currentPath: "/",
  navigate: () => {},
});

export function useRouteTransition() {
  return useContext(RouteTransitionContext);
}

function InnerAppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  const navigate = useCallback(
    (href: string) => {
      const targetPath = href.split("?")[0]?.split("#")[0] || "/";
      if (targetPath === pathname) {
        if (targetPath === "/" && typeof window !== "undefined") {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
        return;
      }

      router.push(href, { scroll: true });
      if (typeof window !== "undefined") {
        window.requestAnimationFrame(() => {
          window.scrollTo({ top: 0, behavior: "auto" });
        });
      }
    },
    [pathname, router]
  );

  const contextValue = useMemo(
    () => ({
      currentPath: pathname,
      navigate,
    }),
    [navigate, pathname]
  );

  return (
    <RouteTransitionContext.Provider value={contextValue}>
      {children}
    </RouteTransitionContext.Provider>
  );
}

/**
 * Persistent application shell keeping `<BrandHeader />` permanently mounted
 * across every route with zero layout shifts or exit-timer stalls.
 * `usePathname()` lives behind `<Suspense>` so Next.js Cache Components can
 * prerender dynamic routes cleanly without blocking header stability.
 */
export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <Suspense
        fallback={
          <div className="flex min-h-dvh flex-col bg-background text-foreground">
            <BrandHeader />
            <div className="flex flex-1 flex-col">{children}</div>
          </div>
        }
      >
        <InnerAppShell>
          <div className="flex min-h-dvh flex-col bg-background text-foreground">
            <BrandHeader />
            <div className="flex flex-1 flex-col">{children}</div>
          </div>
        </InnerAppShell>
      </Suspense>
    </MotionConfig>
  );
}
