import { Suspense } from "react";
import type { Metadata } from "next";
import { DestinationPlaceholder } from "@/components/destinations/DestinationPlaceholder";
import { BrandHeader } from "@/components/layout/BrandHeader";

export const metadata: Metadata = {
  title: "Destination Guide",
  description:
    "Reserved destination guide route for Tsuvira's upcoming destination experience.",
};

async function DestinationContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <DestinationPlaceholder slug={slug} />;
}

export default function DestinationPage(
  props: PageProps<"/destinations/[slug]">
) {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <BrandHeader
        variant="editorial"
        rightSlot={
          <span className="text-xs font-medium tracking-wide text-muted-foreground">
            Destination guide
          </span>
        }
      />
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-5 py-10 sm:px-8 sm:py-14 lg:px-12">
        <Suspense
          fallback={
            <div className="mx-auto w-full max-w-[44rem] py-8 text-sm text-foreground-secondary">
              Loading destination guide...
            </div>
          }
        >
          <DestinationContent params={props.params} />
        </Suspense>
      </main>
    </div>
  );
}
