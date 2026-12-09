import type { Metadata, Viewport } from "next";
import { Literata, Work_Sans } from "next/font/google";
import { AppShell } from "@/components/layout/AppShell";
import "./globals.css";

const tsuviraDisplay = Literata({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-tsuvira-display",
  display: "swap",
});

const tsuviraSans = Work_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-tsuvira-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "TSUVIRA — Your Next Destination, Discovered.",
    template: "%s · TSUVIRA",
  },
  description:
    "Find a place that feels right for the way you want to travel.",
};

export const viewport: Viewport = {
  themeColor: "#F2F1EC",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${tsuviraDisplay.variable} ${tsuviraSans.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
