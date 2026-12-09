"use client";

import { motion, useReducedMotion } from "motion/react";
import { StartActionButton } from "@/components/landing/StartActionButton";
import { tsuviraMotion } from "@/lib/motion";

interface ProcessStage {
  readonly number: string;
  readonly title: string;
  readonly description: string;
}

const DISCOVERY_STAGES: readonly ProcessStage[] = [
  {
    number: "01",
    title: "Understand your journey",
    description:
      "We start with ten thoughtful questions about your travel dates, budget, companions, surroundings and the experiences you enjoy.",
  },
  {
    number: "02",
    title: "Consider what truly matters",
    description:
      "We bring together the practical details and the kind of journey you want, considering season, travel time, comfort and destination character.",
  },
  {
    number: "03",
    title: "Discover up to five places",
    description:
      "Explore a considered shortlist of destinations, with clear explanations of what makes each one worth considering.",
  },
];

/**
 * Concise, visually connected 3-stage destination-discovery explanation below
 * the homepage hero. The sole scroll narrative on `/` without filler content.
 */
export function LandingStorySection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      aria-labelledby="how-tsuvira-works-heading"
      className="mx-auto w-full max-w-[74rem] border-t border-border px-5 py-14 sm:px-8 sm:py-18 lg:px-12 lg:py-22"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
        <div className="space-y-3 lg:sticky lg:top-24 lg:self-start">
          <p className="text-[12px] font-medium tracking-[0.08em] text-slate">
            The discovery journey
          </p>
          <h2
            id="how-tsuvira-works-heading"
            className="font-display text-[clamp(1.6rem,2.6vw,2.35rem)] font-normal leading-[1.15] tracking-[-0.015em] text-foreground"
          >
            From an open question to places that fit.
          </h2>
          <p className="max-w-[38ch] text-[14.5px] leading-[1.65] text-foreground-secondary sm:text-[15.5px]">
            Tsuvira considers your entire trip together before suggesting up to
            five destinations worth getting to know.
          </p>
        </div>

        <ol className="relative space-y-10 border-l border-border pl-6 sm:space-y-12 sm:pl-9">
          {DISCOVERY_STAGES.map((stage, index) => (
            <motion.li
              key={stage.number}
              initial={
                prefersReduced
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0.45, y: 8 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: prefersReduced ? 0 : tsuviraMotion.durations.content,
                delay: prefersReduced ? 0 : index * 0.05,
                ease: tsuviraMotion.easings.entrance,
              }}
              className="relative space-y-2.5"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[29px] top-1.5 flex size-2.5 items-center justify-center rounded-full border border-slate bg-card sm:-left-[41px]"
              >
                {index === 2 && (
                  <span className="size-1 rounded-full bg-sunlit" />
                )}
              </span>

              <div className="flex items-baseline gap-3">
                <span className="font-display text-[13px] font-medium tabular-nums text-slate">
                  {stage.number}
                </span>
                <span
                  aria-hidden="true"
                  className="h-px w-6 bg-border-strong"
                />
              </div>

              <h3 className="font-display text-[clamp(1.35rem,2.1vw,1.75rem)] font-normal leading-[1.2] tracking-[-0.01em] text-foreground">
                {stage.title}
              </h3>

              <p className="max-w-[48ch] text-[14.5px] leading-[1.68] text-foreground-secondary sm:text-[15.5px]">
                {stage.description}
              </p>
            </motion.li>
          ))}
        </ol>
      </div>

      {/* Single restrained closing invitation */}
      <div className="mt-16 flex flex-col items-start justify-between gap-5 border-t border-border pt-10 sm:mt-20 sm:flex-row sm:items-center sm:pt-12">
        <div className="space-y-1">
          <p className="font-display text-[clamp(1.35rem,2vw,1.7rem)] font-normal tracking-[-0.01em] text-foreground">
            Begin your journey brief.
          </p>
          <p className="text-[14px] text-foreground-secondary">
            Ten thoughtful questions to shape your shortlist.
          </p>
        </div>

        <StartActionButton href="/discover" label="Find your next destination" />
      </div>
    </section>
  );
}
