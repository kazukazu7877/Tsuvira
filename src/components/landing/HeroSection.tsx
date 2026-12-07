import { OpenAtlasIllustration } from "@/components/landing/OpenAtlasIllustration";
import { StartActionButton } from "@/components/landing/StartActionButton";
import { EditorialReveal } from "@/components/motion/MotionPrimitives";
import { tsuviraMotion } from "@/lib/motion";

/**
 * Image-free Quiet Cartography homepage (`/`).
 * Pairs Newsreader editorial typography on the left with the Open Atlas
 * topographic plate on the right, sitting on the same Limestone canvas as
 * all inner routes so navigation remains seamless without contrast jumps.
 */
export function HeroSection() {
  const stagger = tsuviraMotion.landingStagger;

  return (
    <main className="mx-auto flex w-full max-w-[74rem] flex-1 flex-col justify-center px-5 py-6 sm:px-8 sm:py-12 lg:px-12 lg:py-14">
      <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:gap-14">
        {/* Left editorial typography & primary action */}
        <div className="max-w-2xl space-y-5 sm:space-y-6">
          <EditorialReveal delay={stagger.headline} distanceY={12}>
            <h1 className="font-display text-[2.3rem] min-[375px]:text-[2.65rem] font-normal leading-[0.98] tracking-[-0.02em] text-foreground sm:text-[4rem] lg:text-[4.85rem] xl:text-[5.25rem]">
              YOUR NEXT
              <br />
              DESTINATION,{" "}
              <span className="italic font-normal text-primary">
                DISCOVERED.
              </span>
            </h1>
          </EditorialReveal>

          <EditorialReveal delay={stagger.copy} distanceY={8}>
            <p className="max-w-md text-[16.5px] leading-relaxed text-foreground-secondary sm:text-[18px]">
              Find places that fit the way you want to travel.
            </p>
          </EditorialReveal>

          <EditorialReveal delay={stagger.cta} distanceY={8}>
            <div className="pt-1 sm:pt-2">
              <StartActionButton href="/discover" label="START" />
            </div>
          </EditorialReveal>
        </div>

        {/* Right cartographic Open Atlas plate */}
        <EditorialReveal
          delay={stagger.atlas}
          distanceY={10}
          className="mx-auto w-full max-w-[34rem] lg:max-w-none"
        >
          <OpenAtlasIllustration />
        </EditorialReveal>
      </div>
    </main>
  );
}
