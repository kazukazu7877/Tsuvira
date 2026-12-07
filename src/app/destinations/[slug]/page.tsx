import { Suspense } from "react";
import type { Metadata } from "next";
import { DestinationPlaceholder } from "@/components/destinations/DestinationPlaceholder";
import { BrandHeader } from "@/components/layout/BrandHeader";

export const metadata: Metadata = {
  title: "Destination",
  description:
    "Reserved dynamic destination route architecture for Tsuvira's Horizon destination experience.",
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
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
            Horizon route
          </span>
        }
      />
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-4 py-8 sm:px-8 sm:py-12">
        <Suspense
          fallback={
            <div className="mx-auto w-full max-w-3xl rounded-2xl border border-border bg-card p-8 text-sm text-muted-foreground">
              Loading destination boundary...
            </div>
          }
        >
          <DestinationContent params={props.params} />
        </Suspense>
      </main>
    </div>
  );
}
