import { Suspense } from "react";
import type { Metadata } from "next";
import { DestinationPlaceholder } from "@/components/destinations/DestinationPlaceholder";

export const metadata: Metadata = {
  title: "Destination Guide",
  description:
    "Destination guide foundation for Tsuvira's upcoming destination experience.",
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
    <main className="mx-auto flex w-full max-w-[74rem] flex-1 flex-col justify-center px-5 py-10 sm:px-8 sm:py-14 lg:px-12">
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
  );
}
