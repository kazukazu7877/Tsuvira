import Image from "next/image";
import heroLofotenImg from "../../../public/images/hero-lofoten.jpg";
import { BrandHeader } from "@/components/layout/BrandHeader";
import { StartActionButton } from "@/components/landing/StartActionButton";

/**
 * Editorial full-viewport hero for Tsuvira's homepage (`/`).
 * Uses a verified local photograph of Strømsnes, Flakstadøya, Lofoten
 * rendered via next/image with static import blur placeholder and preload.
 */
export function HeroSection() {
  return (
    <div className="relative flex min-h-dvh flex-col overflow-hidden bg-[#0E1512] text-[#F7F4EE]">
      {/* Background editorial travel photograph */}
      <div className="absolute inset-0">
        <Image
          src={heroLofotenImg}
          alt="Winding coastal road leading past red timber cottages toward misty snow-dusted peaks and emerald fjord waters in Flakstadøya, Lofoten"
          fill
          preload
          fetchPriority="high"
          placeholder="blur"
          sizes="100vw"
          className="object-cover object-[62%_48%] sm:object-center"
        />
        {/* Tonal directional scrim for editorial legibility without murky flatness */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0C1310]/92 via-[#0C1310]/68 to-[#0C1310]/20"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0C1310]/90 via-transparent to-[#0C1310]/55"
        />
      </div>

      {/* Top wordmark bar */}
      <div className="relative z-10">
        <BrandHeader variant="overlay" />
      </div>

      {/* Hero core composition */}
      <main className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-end px-5 pb-10 pt-16 sm:justify-center sm:px-8 sm:py-16">
        <div className="max-w-2xl space-y-6 sm:space-y-8">
          <p className="inline-flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.24em] text-[#D8D3C8] sm:text-xs">
            <span
              aria-hidden="true"
              className="inline-block h-px w-7 bg-[#D07450]"
            />
            <span>Curated Destination Discovery</span>
          </p>

          <h1 className="font-display text-4xl font-medium leading-[1.03] tracking-tight text-[#FAF7F2] sm:text-6xl lg:text-[4.25rem]">
            YOUR NEXT DESTINATION,{" "}
            <span className="italic font-normal text-[#E9DFD1]">
              DISCOVERED!
            </span>
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-[#DCD7CC] sm:text-lg sm:leading-relaxed">
            Tell us where your journey begins, when you hope to go, your
            time, your budget, and how you want it to feel. Ten thoughtful
            questions—built to surface places that genuinely belong on your
            horizon.
          </p>

          <div className="pt-2">
            <StartActionButton href="/discover" label="START" />
          </div>
        </div>
      </main>

      {/* Subtle factual attribution footer */}
      <footer className="relative z-10 mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-2 px-5 pb-5 text-[11px] tracking-wide text-[#C4BFB4]/80 sm:px-8 sm:pb-6">
        <span>Flakstadøya, Lofoten Archipelago</span>
        <span>
          Photo by{" "}
          <a
            href="https://commons.wikimedia.org/wiki/File:Landscape_of_Str%C3%B8msnes_at_Sundstraumen,_Flakstad%C3%B8ya,_Lofoten,_Norway,_2015_April.jpg"
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-[#C4BFB4]/40 underline-offset-4 transition-colors hover:text-[#FAF7F2]"
          >
            Simo Räsänen (CC BY-SA 4.0)
          </a>
        </span>
      </footer>
    </div>
  );
}
