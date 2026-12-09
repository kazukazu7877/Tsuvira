import Image from "next/image";
import { StartActionButton } from "@/components/landing/StartActionButton";

/**
 * Photograph-led Mountain Slate homepage hero (`/`).
 * Places overlay copy across the lower-left shadowed mountain ridge over
 * the user's sunrise horizon photograph (`tsuvira-home-hero.webp`), leaving
 * the sun, sky, and distant misty peaks bright and unobstructed.
 */
export function HeroSection() {
  return (
    <section
      aria-labelledby="tsuvira-hero-heading"
      className="mx-auto w-full max-w-[74rem] px-4 pt-3 pb-8 sm:px-8 sm:pt-6 sm:pb-12 lg:px-12 lg:pt-7 lg:pb-14"
    >
      <div className="relative min-h-[385px] aspect-[10/11] w-full overflow-hidden rounded-xl border border-border/70 bg-[#252C32] sm:aspect-[16/10] lg:aspect-[16/9]">
        <Image
          src="/images/tsuvira-home-hero.webp"
          alt="Morning sunlight rising above mist-veiled layered mountain ranges toward a quiet distant horizon"
          fill
          priority
          sizes="(min-width: 1280px) 1088px, (min-width: 640px) 92vw, 760px"
          className="object-cover object-[50%_42%]"
        />

        {/* Restrained directional corner & bottom scrims preserving sunlit mountain glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#192026]/86 via-[#192026]/26 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#192026]/74 via-transparent to-transparent"
        />

        <div className="relative z-10 flex h-full flex-col justify-end p-5 sm:p-10 lg:p-14">
          <div className="max-w-xl space-y-2.5 sm:space-y-4">
            <h1
              id="tsuvira-hero-heading"
              className="font-display text-[clamp(2.125rem,3.6vw,3.25rem)] font-normal leading-[1.09] tracking-[-0.015em] text-[#F8F7F3]"
            >
              YOUR NEXT DESTINATION,{" "}
              <span className="italic font-normal text-[#DFD2B8]">
                DISCOVERED.
              </span>
            </h1>

            <p className="max-w-[38ch] text-[14px] leading-[1.6] text-[#F2F1EC]/90 sm:text-[15.5px]">
              Find a place that feels right for the way you want to travel.
            </p>

            <div className="pt-1.5">
              <StartActionButton
                href="/discover"
                label="Start discovering"
                variant="hero"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
