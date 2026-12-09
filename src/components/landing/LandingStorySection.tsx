"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { StartActionButton } from "@/components/landing/StartActionButton";
import { tsuviraMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface StoryChapter {
  readonly number: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
}

const STORY_CHAPTERS: readonly StoryChapter[] = [
  {
    number: "01",
    eyebrow: "First · Tell us what matters",
    title: "Start with the journey you have in mind.",
    description:
      "Share when you can travel, how much time you have, the experiences you enjoy, the places that draw you in, and your budget across ten thoughtful questions.",
  },
  {
    number: "02",
    eyebrow: "Next · Look beyond the obvious",
    title: "The right destination is about the whole journey.",
    description:
      "Season, surroundings, travel time, comfort, and pace all shape whether a place truly fits. Tsuvira considers every detail together rather than relying on a single wish.",
  },
  {
    number: "03",
    eyebrow: "Finally · Discover places worth exploring",
    title: "Up to five places worth getting to know.",
    description:
      "Explore a considered shortlist of up to five destinations matched to your preferences, with clear grounded explanations and AI assistance to compare options.",
  },
];

function ChapterPlateArtwork({ activeStep }: { activeStep: number }) {
  if (activeStep === 0) {
    return (
      <svg
        viewBox="0 0 420 340"
        fill="none"
        className="h-auto w-full"
        aria-hidden="true"
      >
        <rect x="16" y="16" width="388" height="308" rx="2" stroke="var(--border)" strokeWidth="1" />
        <line x1="48" y1="68" x2="372" y2="68" stroke="var(--border)" strokeWidth="0.8" />
        <circle cx="64" cy="48" r="10" stroke="var(--primary)" strokeWidth="1.2" fill="var(--selection-bg)" />
        <circle cx="64" cy="48" r="2.5" fill="var(--aged-highlight)" />
        <line x1="88" y1="45" x2="210" y2="45" stroke="var(--border-strong)" strokeWidth="1.4" />
        <line x1="88" y1="53" x2="154" y2="53" stroke="var(--border)" strokeWidth="1" />

        {/* Editorial 10-beat discovery folio bars */}
        {Array.from({ length: 10 }).map((_, idx) => {
          const x = 48 + idx * 33;
          const active = idx < 4;
          return (
            <rect
              key={idx}
              x={x}
              y="92"
              width="25"
              height="3.5"
              rx="1.75"
              fill={active ? "var(--primary)" : "var(--border)"}
            />
          );
        })}

        {/* Three abstract preference vignettes: calendar grid, landscape ridge, budget compass */}
        <g transform="translate(48 124)">
          <rect width="98" height="106" rx="2" fill="var(--background)" stroke="var(--border)" />
          <line x1="14" y1="24" x2="84" y2="24" stroke="var(--border-strong)" strokeWidth="1" />
          {[0, 1, 2].map((row) =>
            [0, 1, 2, 3].map((col) => (
              <rect
                key={`${row}-${col}`}
                x={16 + col * 18}
                y={38 + row * 18}
                width="10"
                height="10"
                rx="1.5"
                fill={
                  row === 1 && (col === 1 || col === 2)
                    ? "var(--primary)"
                    : "var(--background-secondary)"
                }
              />
            ))
          )}
        </g>

        <g transform="translate(161 124)">
          <rect width="98" height="106" rx="2" fill="var(--background)" stroke="var(--border)" />
          <path
            d="M12 78 C28 54 44 46 58 60 C72 40 82 52 88 78"
            stroke="var(--primary)"
            strokeWidth="1.4"
            fill="var(--selection-bg)"
            fillOpacity="0.6"
          />
          <circle cx="72" cy="30" r="8" stroke="var(--aged-highlight)" strokeWidth="1.2" />
        </g>

        <g transform="translate(274 124)">
          <rect width="98" height="106" rx="2" fill="var(--background)" stroke="var(--border)" />
          <circle cx="49" cy="48" r="22" stroke="var(--border-strong)" strokeWidth="1" />
          <path d="M49 32 L54 48 L49 44 L44 48 Z" fill="var(--primary)" />
          <line x1="22" y1="84" x2="76" y2="84" stroke="var(--border-strong)" strokeWidth="1" />
        </g>

        <line x1="48" y1="264" x2="372" y2="264" stroke="var(--border)" strokeWidth="0.8" />
        <line x1="48" y1="286" x2="236" y2="286" stroke="var(--border-strong)" strokeWidth="1.2" />
      </svg>
    );
  }

  if (activeStep === 1) {
    return (
      <svg
        viewBox="0 0 420 340"
        fill="none"
        className="h-auto w-full"
        aria-hidden="true"
      >
        <rect x="16" y="16" width="388" height="308" rx="2" stroke="var(--border)" strokeWidth="1" />
        {/* Intersecting climate, terrain, timing & comfort arcs */}
        <circle cx="176" cy="156" r="82" stroke="var(--primary)" strokeOpacity="0.45" strokeWidth="1.2" fill="var(--selection-bg)" fillOpacity="0.28" />
        <circle cx="246" cy="156" r="82" stroke="var(--aged-highlight)" strokeOpacity="0.55" strokeWidth="1.2" />
        <circle cx="211" cy="206" r="76" stroke="var(--border-strong)" strokeWidth="1.1" />

        {/* Central confluence intersection */}
        <circle cx="211" cy="168" r="22" fill="var(--card)" stroke="var(--primary)" strokeWidth="1.5" />
        <circle cx="211" cy="168" r="7" fill="var(--primary)" />
        <circle cx="211" cy="168" r="2.2" fill="var(--card)" />

        {/* Subtle topographic lines inside background */}
        <path d="M46 278 Q210 242 374 282" stroke="var(--border)" strokeWidth="0.9" strokeDasharray="3 4" />
        <path d="M46 58 Q210 82 374 52" stroke="var(--border)" strokeWidth="0.9" />

        {/* Four subtle geometric anchors */}
        <circle cx="136" cy="128" r="4" fill="var(--card)" stroke="var(--primary)" strokeWidth="1.4" />
        <circle cx="286" cy="128" r="4" fill="var(--card)" stroke="var(--aged-highlight)" strokeWidth="1.4" />
        <circle cx="211" cy="252" r="4" fill="var(--card)" stroke="var(--primary)" strokeWidth="1.4" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 420 340"
      fill="none"
      className="h-auto w-full"
      aria-hidden="true"
    >
      <rect x="16" y="16" width="388" height="308" rx="2" stroke="var(--border)" strokeWidth="1" />
      {/* Subtle coastline & contour relief */}
      <path
        d="M40 250 C96 206 146 184 206 164 C266 144 316 96 380 86"
        stroke="var(--border)"
        strokeWidth="1"
      />
      <path
        d="M40 282 C110 240 166 216 232 196 C298 176 340 132 380 122"
        stroke="var(--border)"
        strokeWidth="0.85"
        strokeDasharray="3 4"
      />

      {/* Five honest route waypoints along one considered itinerary arc */}
      <path
        d="M66 226 C118 178 164 196 208 156 C248 120 296 144 352 94"
        stroke="var(--primary)"
        strokeWidth="1.65"
        strokeLinecap="round"
      />

      {[
        { x: 66, y: 226, label: "01", primary: true },
        { x: 138, y: 186, label: "02", primary: false },
        { x: 208, y: 156, label: "03", primary: true },
        { x: 282, y: 132, label: "04", primary: false },
        { x: 352, y: 94, label: "05", primary: false },
      ].map((pt) => (
        <g key={pt.label} transform={`translate(${pt.x} ${pt.y})`}>
          {pt.primary && (
            <circle r="13" stroke="var(--primary)" strokeOpacity="0.22" strokeWidth="1" />
          )}
          <circle
            r="6"
            fill="var(--card)"
            stroke={pt.primary ? "var(--primary)" : "var(--aged-highlight)"}
            strokeWidth="1.5"
          />
          <circle
            r="2.2"
            fill={pt.primary ? "var(--primary)" : "var(--aged-highlight)"}
          />
          <line
            x1="-12"
            y1="22"
            x2="24"
            y2="22"
            stroke="var(--border-strong)"
            strokeWidth="1.1"
          />
        </g>
      ))}
    </svg>
  );
}

/**
 * Editorial scroll story explaining how Tsuvira moves from ten personal
 * travel questions to a considered shortlist of up to five destinations.
 */
export function LandingStorySection() {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const chapterRefs = useRef<Array<HTMLElement | null>>([]);

  useEffect(() => {
    const elements = chapterRefs.current.filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0 || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute("data-chapter-index"));
            if (!Number.isNaN(idx)) {
              setActiveIndex(idx);
            }
          }
        }
      },
      {
        rootMargin: "-32% 0px -48% 0px",
        threshold: 0.1,
      }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      aria-labelledby="story-intro-heading"
      className="mx-auto w-full max-w-[74rem] border-t border-border px-5 py-16 sm:px-8 sm:py-22 lg:px-12 lg:py-24"
    >
      {/* Section introduction */}
      <div className="max-w-2xl space-y-3.5">
        <p className="text-[11.5px] font-medium uppercase tracking-[0.16em] text-primary">
          How Tsuvira works
        </p>
        <h2
          id="story-intro-heading"
          className="font-display text-[clamp(1.7rem,2.8vw,2.45rem)] font-normal leading-[1.12] tracking-[-0.015em] text-foreground"
        >
          A little thought goes a long way.
        </h2>
        <p className="max-w-[44ch] text-[15px] leading-[1.65] text-foreground-secondary sm:text-[15.5px]">
          Finding the right place is about more than choosing somewhere
          beautiful. It is about finding somewhere that fits the way you want to
          travel.
        </p>
      </div>

      {/* Three connected chapters + desktop sticky cartographic folio */}
      <div className="mt-14 grid grid-cols-1 items-start gap-12 lg:mt-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div className="relative space-y-12 border-l border-border pl-6 sm:space-y-16 sm:pl-9">
          {STORY_CHAPTERS.map((chapter, index) => {
            const isActive = activeIndex === index;

            return (
              <motion.article
                key={chapter.number}
                ref={(el) => {
                  chapterRefs.current[index] = el;
                }}
                data-chapter-index={index}
                initial={
                  prefersReduced
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0.45, y: 8 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: prefersReduced ? 0 : tsuviraMotion.durations.content,
                  ease: tsuviraMotion.easings.entrance,
                }}
                className="relative space-y-3"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute -left-[30px] top-1.5 flex size-3 items-center justify-center rounded-full border transition-colors duration-200 sm:-left-[42px]",
                    isActive
                      ? "border-primary bg-primary"
                      : "border-border-strong bg-background"
                  )}
                />

                <p className="text-[11.5px] font-medium uppercase tracking-[0.14em] text-primary">
                  {chapter.number} · {chapter.eyebrow}
                </p>

                <h3 className="font-display text-[clamp(1.45rem,2.3vw,2.05rem)] font-normal leading-[1.16] tracking-[-0.01em] text-foreground">
                  {chapter.title}
                </h3>

                <p className="max-w-[44ch] text-[14.5px] leading-[1.68] text-foreground-secondary sm:text-[15.5px]">
                  {chapter.description}
                </p>

                {/* Mobile inline archival plate so each chapter remains visually anchored on small screens */}
                <div className="pt-3 lg:hidden">
                  <div className="max-w-sm rounded-sm border border-border bg-card/85 p-4">
                    <ChapterPlateArtwork activeStep={index} />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Desktop sticky companion plate */}
        <div className="hidden lg:sticky lg:top-24 lg:block">
          <div className="rounded-sm border border-border bg-card/85 p-6">
            <div className="mb-4 flex items-center justify-between border-b border-border/80 pb-3 text-[11.5px] font-medium uppercase tracking-[0.14em] text-foreground-secondary">
              <span>
                Chapter {STORY_CHAPTERS[activeIndex]?.number ?? "01"}
              </span>
              <span className="text-primary">
                {activeIndex === 0
                  ? "Preferences"
                  : activeIndex === 1
                    ? "Balance"
                    : "Shortlist"}
              </span>
            </div>

            <motion.div
              key={activeIndex}
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0.35 }}
              animate={{ opacity: 1 }}
              transition={{
                duration: prefersReduced ? 0 : 0.22,
                ease: tsuviraMotion.easings.entrance,
              }}
            >
              <ChapterPlateArtwork activeStep={activeIndex} />
            </motion.div>

            <p className="mt-4 text-[13.5px] leading-relaxed text-foreground-secondary">
              {activeIndex === 0 &&
                "Ten calm questions capture your dates, budget, companions, and pace."}
              {activeIndex === 1 &&
                "Season, landscape, comfort, and practical fit are considered together."}
              {activeIndex === 2 &&
                "Up to five destinations emerge with honest explanations you can explore further."}
            </p>
          </div>
        </div>
      </div>

      {/* Closing invitation */}
      <div className="mt-20 border-t border-border pt-14 sm:mt-24 sm:pt-16">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-lg space-y-3">
            <h2 className="font-display text-[clamp(1.65rem,2.6vw,2.25rem)] font-normal leading-[1.15] tracking-[-0.015em] text-foreground">
              Your next destination might be closer than you think.
            </h2>
            <p className="max-w-[42ch] text-[14.5px] leading-[1.65] text-foreground-secondary sm:text-[15.5px]">
              Tell us what matters to you. We&apos;ll help you discover where to
              go next.
            </p>
          </div>

          <StartActionButton href="/discover" label="Start discovering" />
        </div>
      </div>
    </section>
  );
}
