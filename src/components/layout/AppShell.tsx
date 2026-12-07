"use client";

import {
  Suspense,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { MotionConfig, motion, useReducedMotion } from "motion/react";
import { BrandHeader } from "@/components/layout/BrandHeader";
import { tsuviraMotion } from "@/lib/motion";

interface RouteTransitionContextValue {
  isExiting: boolean;
  currentPath: string;
  navigate: (href: string) => void;
}

const RouteTransitionContext = createContext<RouteTransitionContextValue>({
  isExiting: false,
  currentPath: "/",
  navigate: () => {},
});

export function useRouteTransition() {
  return useContext(RouteTransitionContext);
}

function RoutePathnameObserver({
  onPathnameChange,
}: {
  onPathnameChange: (pathname: string) => void;
}) {
  const pathname = usePathname();

  useEffect(() => {
    onPathnameChange(pathname);
  }, [onPathnameChange, pathname]);

  return null;
}

/**
 * Application shell keeping `<BrandHeader />` permanently mounted across all routes
 * so navigating back to `/` via the TSUVIRA wordmark never remounts or flickers.
 * `usePathname()` is isolated in a `<Suspense fallback={null}>` leaf so Next.js 16
 * Cache Components prerendering succeeds on dynamic routes without blocking.
 */
export function AppShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const prefersReduced = useReducedMotion();
  const [currentPath, setCurrentPath] = useState<string>("/");
  const [exitingFrom, setExitingFrom] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  const isExiting = exitingFrom !== null && exitingFrom === currentPath;

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => clearTimer, [clearTimer]);

  const handlePathnameChange = useCallback(
    (nextPathname: string) => {
      setCurrentPath((prevPath) => {
        if (prevPath !== nextPathname && typeof window !== "undefined") {
          window.scrollTo({ top: 0, behavior: "instant" });
        }
        return nextPathname;
      });
      setExitingFrom((prev) => (prev && prev !== nextPathname ? null : prev));
    },
    []
  );

  const navigate = useCallback(
    (href: string) => {
      const targetPath = href.split("?")[0]?.split("#")[0] || "/";
      const activePath =
        typeof window !== "undefined" ? window.location.pathname : currentPath;
      if (targetPath === activePath) {
        return;
      }

      clearTimer();

      if (prefersReduced) {
        router.push(href);
        return;
      }

      setExitingFrom(activePath);
      const exitMs = Math.round(tsuviraMotion.durations.routeExit * 1000);
      timerRef.current = window.setTimeout(() => {
        router.push(href);
        timerRef.current = window.setTimeout(() => {
          setExitingFrom(null);
        }, 400);
      }, exitMs);
    },
    [clearTimer, currentPath, prefersReduced, router]
  );

  const contextValue = useMemo(
    () => ({
      isExiting,
      currentPath,
      navigate,
    }),
    [currentPath, isExiting, navigate]
  );

  return (
    <MotionConfig reducedMotion="user">
      <RouteTransitionContext.Provider value={contextValue}>
        <Suspense fallback={null}>
          <RoutePathnameObserver onPathnameChange={handlePathnameChange} />
        </Suspense>

        <div className="flex min-h-dvh flex-col bg-background text-foreground">
          <BrandHeader />

          <motion.div
            className="flex flex-1 flex-col"
            animate={
              isExiting
                ? tsuviraMotion.variants.route.exit
                : { opacity: 1, y: 0 }
            }
            transition={{
              duration: isExiting ? tsuviraMotion.durations.routeExit : 0.18,
              ease: isExiting
                ? tsuviraMotion.easings.exit
                : tsuviraMotion.easings.entrance,
            }}
          >
            {children}
          </motion.div>
        </div>
      </RouteTransitionContext.Provider>
    </MotionConfig>
  );
}
