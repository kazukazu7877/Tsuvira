import { PageEntrance } from "@/components/motion/MotionPrimitives";

/**
 * App Router template serving as the single page-content entrance owner
 * underneath the persistent `BrandHeader` in `AppShell`.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return <PageEntrance>{children}</PageEntrance>;
}
