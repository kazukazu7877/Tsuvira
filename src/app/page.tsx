import { HeroSection } from "@/components/landing/HeroSection";
import { LandingStorySection } from "@/components/landing/LandingStorySection";

export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col">
      <HeroSection />
      <LandingStorySection />
    </main>
  );
}
