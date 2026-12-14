"use client";

import { useEffect, useRef, useState } from "react";
import { EarthGlobe } from "@/components/landing/EarthGlobe";
import { HomeFooter } from "@/components/landing/HomeFooter";
import { StartActionButton } from "@/components/landing/StartActionButton";
import { TravelJournalIllustration } from "@/components/landing/TravelJournalIllustration";
import { cn } from "@/lib/utils";

interface GlobePose {
  readonly leftPct: number;
  readonly topPct: number;
  readonly scale: number;
  readonly opacity: number;
}

const DESKTOP_GLOBE_POSES: readonly GlobePose[] = [
  { leftPct: 74, topPct: 50, scale: 1.0, opacity: 0.98 }, // Hero (right)
  { leftPct: 50, topPct: 52, scale: 0.72, opacity: 0.06 }, // Chapter 01 (clean paper behind journal illustration)
  { leftPct: 24, topPct: 50, scale: 0.94, opacity: 0.96 }, // Chapter 02 (left)
  { leftPct: 76, topPct: 50, scale: 0.94, opacity: 0.96 }, // Chapter 03 (right)
  { leftPct: 76, topPct: 52, scale: 0.88, opacity: 0.94 }, // Closing (right beside closing CTA)
];

const TRUST_PRINCIPLES: readonly string[] = [
  "Your travel dates, pace, and preferred experiences set the direction.",
  "Practical considerations — budget, duration, and access — remain central throughout.",
  "Suggestions draw directly from documented geography and seasonal records.",
  "Every destination includes clear reasoning explaining why it fits your journey.",
  "Missing or uncertain specifics are stated openly and never presented as fact.",
];

const DISCOVERY_STEPS: readonly {
  number: string;
  title: string;
  description: string;
}[] = [
  {
    number: "01",
    title: "Understand your journey",
    description:
      "Ten thoughtful questions help us understand when you can travel, what matters to you and what kind of destinations appeal to you.",
  },
  {
    number: "02",
    title: "Find the right possibilities",
    description:
      "We consider your practical requirements alongside the environments, experiences and travel style you prefer.",
  },
  {
    number: "03",
    title: "Explore your shortlist",
    description:
      "Discover up to five eligible destinations and understand what makes each one worth considering.",
  },
];

/**
 * Refactored ScrollGlobe-inspired homepage (`/`).
 * Eliminates the raw demo's per-scroll-frame React re-renders, starry/neon chrome,
 * and sticky-scroll lockups by tracking active chapters with IntersectionObserver and
 * smoothly updating GPU transforms directly via DOM refs under `requestAnimationFrame`.
 */
export function ScrollGlobeLanding() {
  const [activeSection, setActiveSection] = useState(0);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const globeAnchorRef = useRef<HTMLDivElement | null>(null);
  const currentPoseRef = useRef<GlobePose>({ ...DESKTOP_GLOBE_POSES[0] });
  const targetPoseIndexRef = useRef(0);

  // Track which chapter is centred via IntersectionObserver (zero scroll-frame React updates)
  useEffect(() => {
    const els = sectionRefs.current.filter((el): el is HTMLElement => el !== null);
    if (els.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        let bestIndex = -1;
        let bestRatio = 0;
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= bestRatio) {
            const idx = els.indexOf(entry.target as HTMLElement);
            if (idx >= 0) {
              bestRatio = entry.intersectionRatio;
              bestIndex = idx;
            }
          }
        }
        if (bestIndex >= 0) {
          targetPoseIndexRef.current = bestIndex;
          setActiveSection(bestIndex);
        }
      },
      { threshold: [0.25, 0.45, 0.65] }
    );

    for (const el of els) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Smooth RAF-interpolated transform applied directly to the globe wrapper ref
  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isDesktop = () =>
      typeof window !== "undefined" && window.innerWidth >= 1024;

    let rafId = 0;

    const applyTransform = (pose: GlobePose) => {
      const node = globeAnchorRef.current;
      if (!node) return;
      if (!isDesktop()) {
        // Mobile keeps Earth calmly resting unobtrusively behind copy without blocking text
        node.style.transform =
          "translate3d(50vw, 48vh, 0) translate3d(-50%, -50%, 0) scale3d(0.88, 0.88, 1)";
        node.style.opacity = targetPoseIndexRef.current === 0 ? "0.22" : "0.12";
        return;
      }
      node.style.transform = `translate3d(${pose.leftPct}vw, ${pose.topPct}vh, 0) translate3d(-50%, -50%, 0) scale3d(${pose.scale}, ${pose.scale}, 1)`;
      node.style.opacity = String(pose.opacity);
    };

    if (prefersReduced) {
      applyTransform(DESKTOP_GLOBE_POSES[targetPoseIndexRef.current]);
      return;
    }

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      const target =
        DESKTOP_GLOBE_POSES[targetPoseIndexRef.current] ?? DESKTOP_GLOBE_POSES[0];
      const cur = currentPoseRef.current;
      const factor = 0.065;

      const next: GlobePose = {
        leftPct: cur.leftPct + (target.leftPct - cur.leftPct) * factor,
        topPct: cur.topPct + (target.topPct - cur.topPct) * factor,
        scale: cur.scale + (target.scale - cur.scale) * factor,
        opacity: cur.opacity + (target.opacity - cur.opacity) * factor,
      };
      currentPoseRef.current = next;
      applyTransform(next);
    };

    rafId = window.requestAnimationFrame(animate);
    const onResize = () => applyTransform(currentPoseRef.current);
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div className="relative w-full overflow-x-clip bg-background text-foreground">
      {/* Subtle chapter position indicator on wide viewports */}
      <nav
        aria-label="Homepage chapters"
        className="fixed right-5 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-center gap-3 xl:flex"
      >
        {["Intro", "About", "Principles", "Process", "Begin"].map((label, idx) => (
          <button
            key={label}
            type="button"
            onClick={() =>
              sectionRefs.current[idx]?.scrollIntoView({ behavior: "smooth" })
            }
            aria-label={`Jump to ${label}`}
            className={cn(
              "size-2.5 rounded-full border transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              activeSection === idx
                ? "border-marine bg-marine scale-110"
                : "border-border-strong bg-transparent hover:border-atlantic"
            )}
          />
        ))}
      </nav>

      {/* Fixed GPU-accelerated Earth sphere on desktop cleanly flanking alternate chapters */}
      <div
        ref={globeAnchorRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-0 hidden will-change-transform lg:block"
        style={{
          transform:
            "translate3d(74vw, 50vh, 0) translate3d(-50%, -50%, 0) scale3d(1, 1, 1)",
          opacity: 0.98,
        }}
      >
        <EarthGlobe />
      </div>

      {/* HERO VIEWPORT */}
      <section
        ref={(el) => {
          sectionRefs.current[0] = el;
        }}
        aria-labelledby="tsuvira-hero-heading"
        className="relative z-10 mx-auto flex min-h-[calc(100svh-4.25rem)] w-full max-w-[78rem] flex-col justify-center px-6 py-12 sm:px-10 lg:px-14"
      >
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.08fr_0.92fr]">
          <div className="max-w-[40rem] space-y-5 sm:space-y-6">
            <h1
              id="tsuvira-hero-heading"
              className="font-display text-[clamp(2.35rem,7.8vw,2.875rem)] font-normal leading-[1.06] tracking-[-0.02em] text-marine sm:text-[clamp(3.25rem,4.2vw,4rem)]"
            >
              YOUR NEXT DESTINATION,{" "}
              <span className="italic font-normal text-atlantic">
                DISCOVERED.
              </span>
            </h1>

            <p className="max-w-[38ch] text-[16px] leading-[1.6] text-foreground-secondary sm:text-[18.5px]">
              Not sure where to go next? Let&apos;s find somewhere that feels
              right.
            </p>

            <div className="flex flex-wrap items-center gap-5 pt-1">
              <StartActionButton href="/discover" label="Start discovering" />
            </div>

            <p className="pt-2 text-[13px] font-medium text-atlantic">
              Scroll to explore how Tsuvira chooses destinations
            </p>
          </div>

          {/* Mobile clean inline Earth visual on initial viewport without obscuring copy */}
          <div className="flex justify-center lg:hidden">
            <EarthGlobe className="relative aspect-square w-[240px] sm:w-[300px]" />
          </div>
        </div>
      </section>

      {/* CHAPTER 01 — WHAT TSUVIRA IS */}
      <section
        ref={(el) => {
          sectionRefs.current[1] = el;
        }}
        aria-labelledby="chapter-what-heading"
        className="relative z-10 mx-auto flex min-h-[82vh] w-full max-w-[78rem] items-center border-t border-border/80 px-6 py-20 sm:px-10 sm:py-24 lg:min-h-[90vh] lg:px-14"
      >
        <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
          <div className="max-w-[34rem] space-y-4">
            <p className="text-[12.5px] font-medium tracking-[0.06em] text-atlantic">
              01 · Destination focus
            </p>
            <h2
              id="chapter-what-heading"
              className="font-display text-[clamp(1.85rem,3vw,2.65rem)] font-normal leading-[1.14] tracking-[-0.015em] text-marine"
            >
              A better way to decide where to go.
            </h2>
            <p className="text-[15.5px] leading-[1.7] text-foreground-secondary sm:text-[16.5px]">
              Sometimes you know you want to travel, but the destination is the
              hardest part. Tsuvira helps you discover places that fit your
              preferences, budget, time and idea of a good journey.
            </p>
            <p className="border-l-2 border-sand pl-4 text-[14.5px] leading-[1.65] text-marine">
              Tsuvira recommends destinations, not itineraries — helping you pick
              the right place without generating rigid day-by-day trip
              schedules or booking feeds.
            </p>
          </div>

          <div className="flex justify-start lg:justify-end">
            <TravelJournalIllustration />
          </div>
        </div>
      </section>

      {/* CHAPTER 02 — WHY TRUST TSUVIRA */}
      <section
        ref={(el) => {
          sectionRefs.current[2] = el;
        }}
        aria-labelledby="chapter-trust-heading"
        className="relative z-10 mx-auto flex min-h-[82vh] w-full max-w-[78rem] items-center border-t border-border/80 px-6 py-20 sm:px-10 sm:py-24 lg:min-h-[90vh] lg:px-14"
      >
        <div className="w-full lg:ml-auto lg:w-[54%] lg:max-w-[42rem]">
          <div className="space-y-3">
            <p className="text-[12.5px] font-medium tracking-[0.06em] text-atlantic">
              02 · Grounded reasoning
            </p>
            <h2
              id="chapter-trust-heading"
              className="font-display text-[clamp(1.85rem,3vw,2.65rem)] font-normal leading-[1.14] tracking-[-0.015em] text-marine"
            >
              Recommendations with a reason behind them.
            </h2>
          </div>

          <ul className="mt-8 divide-y divide-border/80 border-y border-border/80">
            {TRUST_PRINCIPLES.map((principle, idx) => (
              <li
                key={idx}
                className="flex items-baseline gap-4 py-4 text-[15px] leading-[1.6] text-foreground-secondary sm:text-[16px]"
              >
                <span className="font-display text-[13px] font-medium tabular-nums text-atlantic">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span>{principle}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CHAPTER 03 — HOW DISCOVERY WORKS */}
      <section
        ref={(el) => {
          sectionRefs.current[3] = el;
        }}
        aria-labelledby="chapter-how-heading"
        className="relative z-10 mx-auto flex min-h-[82vh] w-full max-w-[78rem] flex-col justify-center border-t border-border/80 px-6 py-20 sm:px-10 sm:py-24 lg:min-h-[90vh] lg:px-14"
      >
        <div className="lg:w-[54%] lg:max-w-[40rem]">
          <div className="space-y-3">
            <p className="text-[12.5px] font-medium tracking-[0.06em] text-atlantic">
              03 · The journey
            </p>
            <h2
              id="chapter-how-heading"
              className="font-display text-[clamp(1.85rem,3vw,2.65rem)] font-normal leading-[1.14] tracking-[-0.015em] text-marine"
            >
              From a few answers to places worth exploring.
            </h2>
          </div>

          <ol className="relative mt-10 space-y-10 border-l border-border-strong pl-6 sm:pl-8">
            {DISCOVERY_STEPS.map((step, idx) => (
              <li key={step.number} className="relative space-y-2">
                <span
                  aria-hidden="true"
                  className="absolute -left-[29px] top-1.5 flex size-2.5 items-center justify-center rounded-full border border-atlantic bg-card sm:-left-[37px]"
                >
                  {idx === 2 && (
                    <span className="size-1 rounded-full bg-sand" />
                  )}
                </span>

                <div className="flex items-baseline gap-3">
                  <span className="font-display text-[13px] font-medium tabular-nums text-atlantic">
                    {step.number}
                  </span>
                  <span aria-hidden="true" className="h-px w-6 bg-border-strong" />
                </div>

                <h3 className="font-display text-[clamp(1.35rem,2.1vw,1.7rem)] font-normal leading-[1.2] text-marine">
                  {step.title}
                </h3>

                <p className="text-[15px] leading-[1.68] text-foreground-secondary sm:text-[15.5px]">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CLOSING INVITATION */}
      <section
        ref={(el) => {
          sectionRefs.current[4] = el;
        }}
        aria-labelledby="chapter-closing-heading"
        className="relative z-10 mx-auto flex min-h-[62vh] w-full max-w-[78rem] flex-col justify-center border-t border-border/80 px-6 py-20 sm:px-10 sm:py-24 lg:px-14"
      >
        <div className="flex max-w-[36rem] flex-col items-start gap-6 text-left">
          <h2
            id="chapter-closing-heading"
            className="font-display text-[clamp(1.85rem,3vw,2.65rem)] font-normal leading-[1.16] tracking-[-0.015em] text-marine"
          >
            Somewhere wonderful is waiting to be discovered.
          </h2>
          <StartActionButton href="/discover" label="Start discovering" />
        </div>
      </section>

      <HomeFooter />
    </div>
  );
}
