"use client";

import { useState } from "react";
import {
  Check,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { ValidatedRefinementProposal } from "@/lib/ai/refinement-applier";
import { applyRefinementChangesToProfile } from "@/lib/ai/refinement-applier";
import type {
  AskShortlistOutcome,
  ExplainedDestinationItem,
  ExplainShortlistOutcome,
  RefineShortlistOutcome,
} from "@/lib/ai/service";
import type { DiscoveryProfile } from "@/lib/discovery/types";
import type { RankedDestinationRecommendation } from "@/lib/recommendations/types";
import { cn } from "@/lib/utils";

interface AskTsuviraPanelProps {
  profile: DiscoveryProfile;
  destinations: readonly RankedDestinationRecommendation[];
  aiConfigured: boolean | null;
  aiExplanations: Readonly<Record<string, ExplainedDestinationItem>>;
  onExplanationsReady: (
    items: readonly ExplainedDestinationItem[],
    notice?: string
  ) => void;
  onApplyConfirmedRefinement: (nextProfile: DiscoveryProfile) => void;
  onRevertRefinement?: () => void;
  hasAppliedRefinement: boolean;
}

interface ConversationMessage {
  readonly id: string;
  readonly role: "user" | "assistant";
  readonly text: string;
}

const SUGGESTED_QUESTIONS: readonly string[] = [
  "Which of these places is quieter?",
  "Compare the destinations for a relaxed trip.",
  "Which destination offers the experiences I selected?",
  "Help me understand the differences.",
  "What should I consider before choosing?",
];

const SUGGESTED_REFINEMENTS: readonly string[] = [
  "I'd prefer somewhere quieter.",
  "Can we look at less expensive options?",
  "Show me somewhere with more nature.",
  "I want a slower-paced holiday.",
];

export function AskTsuviraPanel({
  profile,
  destinations,
  aiConfigured,
  aiExplanations,
  onExplanationsReady,
  onApplyConfirmedRefinement,
  onRevertRefinement,
  hasAppliedRefinement,
}: AskTsuviraPanelProps) {
  const [isOpen, setIsOpen] = useState<boolean>(true);
  const [consentAccepted, setConsentAccepted] = useState<boolean>(false);
  const [consentDeclined, setConsentDeclined] = useState<boolean>(false);
  const [mode, setMode] = useState<"ask" | "refine">("ask");

  const [inputValue, setInputValue] = useState<string>("");
  const [history, setHistory] = useState<ConversationMessage[]>([]);
  const [isLoadingAsk, setIsLoadingAsk] = useState<boolean>(false);
  const [isLoadingExplain, setIsLoadingExplain] = useState<boolean>(false);
  const [isLoadingRefine, setIsLoadingRefine] = useState<boolean>(false);
  const [statusNote, setStatusNote] = useState<string | null>(null);
  const [pendingRefinement, setPendingRefinement] = useState<{
    summary: string;
    needsClarification?: boolean;
    clarificationPrompt?: string;
    proposals: readonly ValidatedRefinementProposal[];
  } | null>(null);

  const destinationIds = destinations.map((d) => d.destination.identity.slug);
  const hasAnyAiNotes = Object.keys(aiExplanations).length > 0;

  async function handlePersonaliseExplanations() {
    if (!consentAccepted || aiConfigured !== true || destinationIds.length === 0) {
      return;
    }
    setIsLoadingExplain(true);
    setStatusNote(null);

    try {
      const res = await fetch("/api/ai/explain-shortlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ profile, destinationIds }),
      });
      const data = (await res.json()) as ExplainShortlistOutcome;
      if (!res.ok) {
        setStatusNote(
          data.notice ||
            "AI explanations could not be generated right now. Verified catalogue notes remain active."
        );
        return;
      }
      onExplanationsReady(data.explanations, data.notice);
      if (data.notice) setStatusNote(data.notice);
    } catch {
      setStatusNote(
        "Unable to reach the explanation service. Verified factual notes remain shown."
      );
    } finally {
      setIsLoadingExplain(false);
    }
  }

  async function submitQuestion(textToSend?: string) {
    const question = (textToSend ?? inputValue).trim();
    if (
      question.length < 3 ||
      !consentAccepted ||
      aiConfigured !== true ||
      isLoadingAsk
    ) {
      return;
    }

    setInputValue("");
    setStatusNote(null);
    setIsLoadingAsk(true);

    const userMsg: ConversationMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      text: question,
    };
    const nextHistory = [...history, userMsg];
    setHistory(nextHistory);

    try {
      const res = await fetch("/api/ai/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          profile,
          destinationIds,
          question,
          history: nextHistory.slice(-6).map((m) => ({
            role: m.role,
            text: m.text,
          })),
        }),
      });

      const data = (await res.json()) as AskShortlistOutcome;
      if (!res.ok || data.status !== "ok" || !data.answer) {
        setStatusNote(
          data.errorMessage ||
            "Ask Tsuvira could not answer that right now. Please try again."
        );
        return;
      }

      setHistory((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          text: data.answer!,
        },
      ]);
    } catch {
      setStatusNote("Network issue while contacting Ask Tsuvira.");
    } finally {
      setIsLoadingAsk(false);
    }
  }

  async function submitRefinement(textToSend?: string) {
    const requestText = (textToSend ?? inputValue).trim();
    if (
      requestText.length < 3 ||
      !consentAccepted ||
      aiConfigured !== true ||
      isLoadingRefine
    ) {
      return;
    }

    setInputValue("");
    setStatusNote(null);
    setPendingRefinement(null);
    setIsLoadingRefine(true);

    try {
      const res = await fetch("/api/ai/refine", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          profile,
          destinationIds,
          requestText,
        }),
      });
      const data = (await res.json()) as RefineShortlistOutcome;
      if (!res.ok || data.status !== "ok") {
        setStatusNote(
          data.errorMessage ||
            "Could not interpret that adjustment right now."
        );
        return;
      }

      setPendingRefinement({
        summary: data.summary ?? "Suggested preference update",
        needsClarification: data.needsClarification,
        clarificationPrompt: data.clarificationPrompt,
        proposals: data.proposals,
      });
    } catch {
      setStatusNote("Unable to reach the shortlist adjustment service.");
    } finally {
      setIsLoadingRefine(false);
    }
  }

  function handleConfirmRefinement() {
    if (!pendingRefinement || pendingRefinement.proposals.length === 0) return;
    const nextProfile = applyRefinementChangesToProfile(
      profile,
      pendingRefinement.proposals.map((p) => p.change)
    );
    setPendingRefinement(null);
    setHistory([]);
    onApplyConfirmedRefinement(nextProfile);
  }

  return (
    <section
      aria-labelledby="ask-tsuvira-heading"
      className="rounded-sm border border-border bg-card/85 p-5 sm:p-7"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Sparkles
              aria-hidden="true"
              className="size-3.5 text-primary"
            />
            <h2
              id="ask-tsuvira-heading"
              className="font-display text-[1.45rem] font-normal tracking-[-0.01em] text-foreground"
            >
              Ask Tsuvira
            </h2>
          </div>
          <p className="text-[14px] leading-relaxed text-foreground-secondary">
            Curious about a place on your shortlist? Ask a question and explore
            it a little further.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-controls="ask-tsuvira-body"
          className="inline-flex shrink-0 items-center gap-1 rounded-full border border-border px-3 py-1 text-xs font-medium text-foreground-secondary transition-colors hover:border-foreground/40 hover:text-foreground"
        >
          <span>{isOpen ? "Hide" : "Open"}</span>
          {isOpen ? (
            <ChevronUp aria-hidden="true" className="size-3.5" />
          ) : (
            <ChevronDown aria-hidden="true" className="size-3.5" />
          )}
        </button>
      </div>

      {hasAppliedRefinement && onRevertRefinement && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border/80 pt-3 text-[13px] text-foreground-secondary">
          <span>Showing destinations after your confirmed adjustment.</span>
          <button
            type="button"
            onClick={onRevertRefinement}
            className="inline-flex items-center gap-1.5 font-medium text-primary underline underline-offset-4 hover:text-primary-hover"
          >
            <RotateCcw aria-hidden="true" className="size-3" />
            <span>Revert to original brief</span>
          </button>
        </div>
      )}

      {isOpen && (
        <div id="ask-tsuvira-body" className="mt-5 space-y-5 border-t border-border/80 pt-5">
          {aiConfigured === false ? (
            <div
              role="status"
              className="rounded-sm border border-border bg-background/80 p-4 text-[13.5px] leading-relaxed text-foreground-secondary"
            >
              <p className="font-medium text-foreground">
                AI companion unavailable in this environment
              </p>
              <p className="mt-1">
                <code>GEMINI_API_KEY</code> must be configured on the server to
                enable Ask Tsuvira, personalised shortlist notes, and
                conversational refinement. Your verified shortlist above remains
                fully available.
              </p>
            </div>
          ) : consentDeclined ? (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-sm border border-border bg-background/70 p-4 text-[13.5px] text-foreground-secondary">
              <span>
                Continuing without AI assistance. Verified catalogue notes
                remain active above.
              </span>
              <button
                type="button"
                onClick={() => {
                  setConsentDeclined(false);
                  setConsentAccepted(true);
                }}
                className="font-medium text-primary underline underline-offset-4 hover:text-primary-hover"
              >
                Enable Ask Tsuvira
              </button>
            </div>
          ) : !consentAccepted ? (
            <div className="space-y-4 rounded-sm border border-border bg-background/70 p-4">
              <p className="text-[13.5px] leading-relaxed text-foreground-secondary">
                Tsuvira uses Google Gemini to help explain and compare your
                shortlisted destinations. The preferences and destination
                details needed for your question are sent to Google&apos;s AI
                service to generate a response.
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                <Button
                  type="button"
                  onClick={() => setConsentAccepted(true)}
                  disabled={aiConfigured === null}
                  className="h-9 rounded-full bg-primary px-4 text-[13px] font-medium text-primary-foreground hover:bg-primary-hover"
                >
                  Continue with Ask Tsuvira
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setConsentDeclined(true)}
                  className="h-9 rounded-full border-border-strong bg-transparent px-4 text-[13px] font-medium text-foreground-secondary hover:text-foreground"
                >
                  Continue without AI
                </Button>
              </div>
            </div>
          ) : (
            <>
              {/* Toolbar: switch Ask vs Adjust shortlist + Personalise notes */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div
                  role="tablist"
                  aria-label="Ask Tsuvira mode"
                  className="inline-flex rounded-full border border-border bg-background p-0.5 text-[12.5px]"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mode === "ask"}
                    onClick={() => {
                      setMode("ask");
                      setStatusNote(null);
                    }}
                    className={cn(
                      "rounded-full px-3 py-1 font-medium transition-colors",
                      mode === "ask"
                        ? "bg-primary text-primary-foreground"
                        : "text-foreground-secondary hover:text-foreground"
                    )}
                  >
                    Compare & explore
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mode === "refine"}
                    onClick={() => {
                      setMode("refine");
                      setStatusNote(null);
                    }}
                    className={cn(
                      "rounded-full px-3 py-1 font-medium transition-colors",
                      mode === "refine"
                        ? "bg-primary text-primary-foreground"
                        : "text-foreground-secondary hover:text-foreground"
                    )}
                  >
                    Adjust preferences
                  </button>
                </div>

                {!hasAnyAiNotes && destinations.length > 0 && (
                  <button
                    type="button"
                    onClick={handlePersonaliseExplanations}
                    disabled={isLoadingExplain}
                    className="text-[13px] font-medium text-primary underline underline-offset-4 transition-colors hover:text-primary-hover disabled:opacity-50"
                  >
                    {isLoadingExplain
                      ? "Writing tailored notes..."
                      : "Personalise shortlist notes"}
                  </button>
                )}
              </div>

              {/* Conversation transcript (Compare & explore mode) */}
              {mode === "ask" && history.length > 0 && (
                <div className="space-y-3 rounded-sm border border-border/80 bg-background/60 p-4">
                  {history.map((msg) => (
                    <div
                      key={msg.id}
                      className={cn(
                        "text-[14px] leading-relaxed",
                        msg.role === "user"
                          ? "font-medium text-foreground"
                          : "border-l-2 border-primary/35 pl-3 text-foreground-secondary"
                      )}
                    >
                      {msg.text}
                    </div>
                  ))}
                  {isLoadingAsk && (
                    <p className="text-[13px] text-foreground-secondary">
                      Reviewing your shortlist details...
                    </p>
                  )}
                </div>
              )}

              {/* Pending structured adjustment confirmation (Adjust preferences mode) */}
              {mode === "refine" && pendingRefinement && (
                <div className="space-y-3 rounded-sm border border-primary/30 bg-selection-bg/45 p-4">
                  <p className="text-[14px] font-medium text-foreground">
                    {pendingRefinement.summary}
                  </p>

                  {pendingRefinement.needsClarification ||
                  pendingRefinement.proposals.length === 0 ? (
                    <p className="text-[13.5px] leading-relaxed text-foreground-secondary">
                      {pendingRefinement.clarificationPrompt ||
                        "Try asking to lower your budget, slow down the pace, or prioritise quieter places or nature."}
                    </p>
                  ) : (
                    <>
                      <ul className="space-y-2 text-[13.5px]">
                        {pendingRefinement.proposals.map((item, idx) => (
                          <li
                            key={idx}
                            className="border-l-2 border-primary/40 pl-3"
                          >
                            <div className="font-medium text-foreground">
                              {item.change.label}
                            </div>
                            <div className="text-foreground-secondary">
                              {item.beforeSummary} → {item.afterSummary}
                            </div>
                          </li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap items-center gap-2.5 pt-1">
                        <Button
                          type="button"
                          onClick={handleConfirmRefinement}
                          className="h-9 rounded-full bg-primary px-4 text-[13px] font-medium text-primary-foreground hover:bg-primary-hover"
                        >
                          <Check aria-hidden="true" className="size-3.5" />
                          <span>Apply changes &amp; update shortlist</span>
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => setPendingRefinement(null)}
                          className="h-9 rounded-full border-border-strong bg-transparent px-4 text-[13px] font-medium text-foreground-secondary hover:text-foreground"
                        >
                          <X aria-hidden="true" className="size-3.5" />
                          <span>Keep original</span>
                        </Button>
                      </div>
                    </>
                  )}
                </div>
              )}

              {/* Input form */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (mode === "ask") {
                    submitQuestion();
                  } else {
                    submitRefinement();
                  }
                }}
                className="flex flex-col gap-2.5 sm:flex-row"
              >
                <Input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  maxLength={mode === "ask" ? 400 : 350}
                  placeholder={
                    mode === "ask"
                      ? "Ask about climate, pace, terrain, or differences..."
                      : "e.g. I'd prefer somewhere quieter or less expensive..."
                  }
                  aria-label={
                    mode === "ask"
                      ? "Ask a question about your shortlisted destinations"
                      : "Describe how you would like to adjust your shortlist"
                  }
                  className="h-10 flex-1 border-input bg-background text-[14px] placeholder:text-muted-foreground/80"
                />
                <Button
                  type="submit"
                  disabled={
                    inputValue.trim().length < 3 ||
                    isLoadingAsk ||
                    isLoadingRefine
                  }
                  className="h-10 shrink-0 rounded-full bg-primary px-5 text-[13.5px] font-medium text-primary-foreground hover:bg-primary-hover disabled:opacity-50"
                >
                  <Send aria-hidden="true" className="size-3.5" />
                  <span>
                    {isLoadingAsk || isLoadingRefine
                      ? "Thinking..."
                      : mode === "ask"
                        ? "Send"
                        : "Review change"}
                  </span>
                </Button>
              </form>

              {statusNote && (
                <p
                  role="status"
                  className="text-[13px] leading-relaxed text-destructive"
                >
                  {statusNote}
                </p>
              )}

              {/* Suggested prompts */}
              <div className="space-y-1.5">
                <p className="text-[11.5px] font-medium uppercase tracking-[0.12em] text-muted-foreground">
                  {mode === "ask" ? "Suggested questions" : "Example adjustments"}
                </p>
                <div className="flex flex-wrap gap-2">
                  {(mode === "ask"
                    ? SUGGESTED_QUESTIONS
                    : SUGGESTED_REFINEMENTS
                  ).map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      disabled={isLoadingAsk || isLoadingRefine}
                      onClick={() =>
                        mode === "ask"
                          ? submitQuestion(suggestion)
                          : submitRefinement(suggestion)
                      }
                      className="rounded-full border border-border bg-background px-3 py-1 text-left text-[12.5px] text-foreground-secondary transition-colors hover:border-primary/50 hover:text-foreground disabled:opacity-50"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </section>
  );
}
