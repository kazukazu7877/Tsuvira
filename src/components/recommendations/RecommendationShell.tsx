"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Compass, Layers } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { RECOMMENDATION_WORKFLOW_STAGES } from "@/lib/recommendations/scoring";
import {
  clearPendingDiscoveryProfile,
  readPendingDiscoveryProfile,
  requestDestinationRecommendations,
} from "@/lib/recommendations/service";
import type { RecommendationServiceResponse } from "@/lib/recommendations/types";

/**
 * Client boundary for `/recommendations`.
 * Displays the validated DiscoveryProfile handed off from `/discover` and documents
 * the 4-stage recommendation pipeline without inventing mock destinations or prices.
 */
export function RecommendationShell() {
  const [response, setResponse] =
    useState<RecommendationServiceResponse | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [showPayload, setShowPayload] = useState(false);

  useEffect(() => {
    let active = true;

    async function hydrateBoundary() {
      const profile = readPendingDiscoveryProfile();
      if (!profile) {
        if (active) setLoaded(true);
        return;
      }

      const result = await requestDestinationRecommendations(profile);
      if (active) {
        setResponse(result);
        setLoaded(true);
      }
    }

    hydrateBoundary();

    return () => {
      active = false;
    };
  }, []);

  if (!loaded) {
    return (
      <div className="mx-auto w-full max-w-3xl rounded-2xl border border-border bg-card p-8 text-sm text-muted-foreground">
        Preparing recommendation service boundary...
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-3xl space-y-6">
      {response ? (
        <section
          aria-labelledby="recommendation-boundary-heading"
          className="rounded-2xl border border-border/90 bg-card p-6 shadow-[0_1px_2px_rgba(23,29,26,0.04),0_18px_48px_-24px_rgba(23,29,26,0.14)] sm:p-8"
        >
          <div className="flex flex-wrap items-center gap-2">
            <Badge
              variant="secondary"
              className="gap-1.5 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
            >
              <CheckCircle2 className="size-3.5" />
              <span>Discovery profile validated</span>
            </Badge>
            <Badge
              variant="outline"
              className="rounded-full border-border px-3 py-1 font-mono text-[11px] text-muted-foreground"
            >
              Top {response.topLimit} slot architecture
            </Badge>
          </div>

          <h1
            id="recommendation-boundary-heading"
            className="mt-4 font-display text-3xl font-medium tracking-tight text-foreground sm:text-4xl"
          >
            Recommendation service boundary ready
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
            {response.notice}
          </p>

          <Separator className="my-6 bg-border/80" />

          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                Submitted discovery brief
              </h2>
              <button
                type="button"
                onClick={() => setShowPayload((prev) => !prev)}
                className="text-xs font-medium text-primary underline underline-offset-4 hover:text-primary/80"
              >
                {showPayload ? "Hide typed JSON payload" : "Inspect typed JSON payload"}
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3 rounded-xl border border-border/80 bg-background/50 p-4 text-sm sm:grid-cols-2">
              <div>
                <span className="block text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                  Origin
                </span>
                <span className="font-medium text-foreground">
                  {response.profile.departureLocation}
                </span>
              </div>
              <div>
                <span className="block text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                  Travel window
                </span>
                <span className="font-medium text-foreground">
                  {response.profile.travelWindow.flexible
                    ? "Flexible"
                    : response.profile.travelWindow.months.join(", ")}
                </span>
              </div>
              <div>
                <span className="block text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                  Duration & pace
                </span>
                <span className="font-medium text-foreground">
                  {response.profile.duration} · {response.profile.travelPace}
                </span>
              </div>
              <div>
                <span className="block text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                  Per-person total budget
                </span>
                <span className="font-medium text-foreground">
                  {response.profile.budget.flexible
                    ? "Flexible / not decided"
                    : `${response.profile.budget.currency} ${response.profile.budget.amount?.toLocaleString("en-US")}`}
                </span>
              </div>
            </div>

            {showPayload ? (
              <pre className="max-h-80 overflow-x-auto rounded-xl border border-border bg-[#171D1A] p-4 font-mono text-xs leading-relaxed text-[#F7F4EE]">
                {JSON.stringify(response.profile, null, 2)}
              </pre>
            ) : null}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href="/discover"
              onClick={() => clearPendingDiscoveryProfile()}
              className={cn(
                buttonVariants({ variant: "outline" }),
                "h-11 rounded-full px-5"
              )}
            >
              <ArrowLeft className="size-4" />
              <span>Start a new discovery</span>
            </Link>
          </div>
        </section>
      ) : (
        <section
          aria-labelledby="recommendation-empty-heading"
          className="rounded-2xl border border-border/90 bg-card p-6 shadow-[0_1px_2px_rgba(23,29,26,0.04),0_18px_48px_-24px_rgba(23,29,26,0.14)] sm:p-8"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
            Recommendations foundation
          </p>
          <h1
            id="recommendation-empty-heading"
            className="mt-2 font-display text-3xl font-medium tracking-tight text-foreground sm:text-4xl"
          >
            Complete the discovery brief first
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
            Tsuvira does not invent placeholder recommendations or synthetic
            destination scores. Answer the ten discovery questions to pass a
            validated profile into this service boundary.
          </p>
          <div className="mt-6">
            <Link
              href="/discover"
              className={cn(
                buttonVariants({ variant: "default" }),
                "h-11 rounded-full bg-primary px-6 text-primary-foreground hover:bg-primary/90"
              )}
            >
              <Compass className="size-4" />
              <span>Go to discovery</span>
            </Link>
          </div>
        </section>
      )}

      {/* 4-stage pipeline contract */}
      <section
        aria-labelledby="pipeline-architecture-heading"
        className="rounded-2xl border border-border/80 bg-card/70 p-6 sm:p-8"
      >
        <div className="flex items-center gap-2.5">
          <Layers aria-hidden="true" className="size-4 text-primary" />
          <h2
            id="pipeline-architecture-heading"
            className="text-xs font-semibold uppercase tracking-[0.16em] text-foreground"
          >
            Intended recommendation pipeline
          </h2>
        </div>

        <ol className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {RECOMMENDATION_WORKFLOW_STAGES.map((stage) => (
            <li
              key={stage.id}
              className="rounded-xl border border-border/75 bg-background/60 p-4"
            >
              <span className="font-mono text-[11px] font-medium text-accent">
                STAGE 0{stage.step}
              </span>
              <h3 className="mt-1 text-sm font-semibold text-foreground">
                {stage.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                {stage.description}
              </p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
