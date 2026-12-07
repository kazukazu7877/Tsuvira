import { RouteTransition } from "@/components/motion/MotionPrimitives";

/**
 * App Router template remounting on route change to provide a subtle,
 * non-blocking 280ms transition between `/`, `/discover`, `/recommendations`,
 * and `/destinations/[slug]`.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return <RouteTransition>{children}</RouteTransition>;
}
