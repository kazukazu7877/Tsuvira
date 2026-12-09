import { OpenAtlasIllustration } from "@/components/landing/OpenAtlasIllustration";
import { StartActionButton } from "@/components/landing/StartActionButton";

/**
 * Quiet Cartography homepage hero (`/`).
 * Renders immediately as a single composed plate underneath `PageEntrance`
 * without nested entrance delays fighting route navigation.
 */
export function HeroSection() {
  return (
    <section
      aria-labelledby="tsuvira-hero-heading"
      className="mx-auto flex w-full max-w-[74rem] flex-col justify-center px-5 pt-9 pb-12 sm:px-8 sm:pt-14 sm:pb-16 lg:min-h-[calc(100dvh-5.5rem)] lg:px-12 lg:py-12"
    >
      <div className="grid grid-cols-1 items-center gap-9 sm:gap-12 lg:grid-cols-[1.06fr_0.94fr] lg:gap-14">
        <div className="max-w-xl space-y-5">
          <p className="text-[11.5px] font-medium uppercase tracking-[0.16em] text-primary">
            YOUR NEXT DESTINATION, DISCOVERED.
          </p>

          <h1
            id="tsuvira-hero-heading"
            className="font-display text-[clamp(2.15rem,4.4vw,3.375rem)] font-normal leading-[1.06] tracking-[-0.02em] text-foreground"
          >
            Find somewhere that{" "}
            <span className="italic font-normal text-primary">feels right.</span>
          </h1>

          <p className="max-w-[40ch] text-[14.5px] leading-[1.65] text-foreground-secondary sm:text-[15.5px]">
            A more thoughtful way to discover where your next journey could take
            you.
          </p>

          <div className="pt-1">
            <StartActionButton href="/discover" label="START" />
          </div>
        </div>

        <div className="mx-auto w-full max-w-[31rem] lg:max-w-[33rem]">
          <OpenAtlasIllustration />
        </div>
      </div>
    </section>
  );
}
