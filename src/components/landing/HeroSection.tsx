import Image from "next/image";
import heroLofotenImg from "../../../public/images/hero-lofoten.jpg";
import { BrandHeader } from "@/components/layout/BrandHeader";
import { StartActionButton } from "@/components/landing/StartActionButton";
import {
  EditorialReveal,
  ImageReveal,
} from "@/components/motion/MotionPrimitives";
import { tsuviraMotion } from "@/lib/motion";

/**
 * Editorial travel hero for Tsuvira (`/`).
 *
 * Desktop (`sm+`): Asymmetrical full-bleed canvas preserving the sunlit fjord,
 * cottages, and winding Lofoten road on the right while holding typography in a
 * restrained left tonal gradient.
 * Mobile (`<sm`): Deliberately split two-zone editorial cover—panoramic upper
 * photograph fading smoothly into the dark obsidian-pine typography band so
 * both landscape and START remain visible without crowding.
 */
export function HeroSection() {
  const stagger = tsuviraMotion.landingStaggerMs;

  return (
    <div className="relative flex min-h-dvh flex-col overflow-hidden bg-hero-canvas text-hero-ink">
      {/* Upper panoramic viewport on mobile; full-bleed background on desktop */}
      <div className="relative h-[38dvh] min-h-[205px] max-h-[340px] shrink-0 overflow-hidden sm:absolute sm:inset-0 sm:h-auto sm:max-h-none">
        <ImageReveal delayMs={stagger.image} className="h-full w-full">
          <Image
            src={heroLofotenImg}
            alt="Winding coastal road leading past red timber cottages toward misty snow-dusted peaks and emerald fjord waters in Flakstadøya, Lofoten"
            fill
            preload
            fetchPriority="high"
            placeholder="blur"
            sizes="100vw"
            className="object-cover object-[58%_45%] sm:object-[64%_50%]"
          />
        </ImageReveal>

        {/* Mobile bottom melt into hero canvas + subtle header readability gradient */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-hero-canvas/65 via-transparent to-hero-canvas sm:hidden"
        />

        {/* Desktop tonal scrim concentrated cleanly along the left reading plane */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden sm:block"
          style={{
            background:
              "linear-gradient(100deg, var(--hero-scrim-start) 0%, var(--hero-scrim-mid) 46%, var(--hero-scrim-end) 85%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden bg-gradient-to-t from-hero-canvas/85 via-transparent to-hero-canvas/45 sm:block"
        />

        {/* Mobile floating header inside the panoramic photograph */}
        <div className="relative z-10 sm:hidden">
          <EditorialReveal delayMs={stagger.wordmark} distanceY={8}>
            <BrandHeader variant="overlay" />
          </EditorialReveal>
        </div>
      </div>

      {/* Desktop top wordmark bar */}
      <div className="relative z-10 hidden sm:block">
        <EditorialReveal delayMs={stagger.wordmark} distanceY={8}>
          <BrandHeader
            variant="overlay"
            rightSlot={
              <span className="text-xs tracking-[0.14em] text-hero-ink-muted">
                68°05′N · Lofoten
              </span>
            }
          />
        </EditorialReveal>
      </div>

      {/* Main editorial typography & START composition */}
      <main className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-between px-5 pb-4 pt-2 sm:justify-end sm:px-8 sm:pb-14 sm:pt-20 lg:px-12 lg:pb-16">
        <div className="max-w-xl space-y-4 sm:max-w-2xl sm:space-y-6">
          <EditorialReveal delayMs={stagger.eyebrow} distanceY={10}>
            <p className="inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] text-hero-ink-secondary sm:text-xs">
              <span
                aria-hidden="true"
                className="inline-block h-px w-8 bg-terracotta"
              />
              <span>Personalised destination discovery</span>
            </p>
          </EditorialReveal>

          <EditorialReveal delayMs={stagger.tagline} distanceY={14}>
            <h1 className="font-display text-[2.45rem] font-medium leading-[0.98] tracking-tight text-hero-ink sm:text-[4.1rem] lg:text-[5rem]">
              YOUR NEXT
              <br />
              DESTINATION,{" "}
              <span className="italic font-normal text-hero-ink-secondary">
                DISCOVERED.
              </span>
            </h1>
          </EditorialReveal>

          <EditorialReveal delayMs={stagger.copy} distanceY={10}>
            <p className="max-w-md text-[14.5px] leading-relaxed text-hero-ink-secondary sm:max-w-lg sm:text-[17px] sm:leading-relaxed">
              Share where your journey begins, when you hope to travel and the
              kind of days you want—to uncover destinations that truly fit.
            </p>
          </EditorialReveal>

          <EditorialReveal delayMs={stagger.cta} distanceY={10}>
            <div className="pt-1 sm:pt-2">
              <StartActionButton href="/discover" label="START" />
            </div>
          </EditorialReveal>
        </div>
      </main>

      {/* Quiet bottom attribution bar respecting mobile safe area */}
      <footer className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-2 sm:px-8 sm:pb-6 lg:px-12">
        <EditorialReveal delayMs={stagger.attribution} distanceY={6}>
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-hero-ink/12 pt-3 text-[11px] tracking-wide text-hero-ink-muted">
            <span>Flakstadøya, Lofoten Archipelago</span>
            <span>
              Photo by{" "}
              <a
                href="https://commons.wikimedia.org/wiki/File:Landscape_of_Str%C3%B8msnes_at_Sundstraumen,_Flakstad%C3%B8ya,_Lofoten,_Norway,_2015_April.jpg"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-hero-ink/30 underline-offset-4 transition-colors hover:text-hero-ink"
              >
                Simo Räsänen (CC BY-SA 4.0)
              </a>
            </span>
          </div>
        </EditorialReveal>
      </footer>
    </div>
  );
}
