import type { Metadata, Viewport } from "next";
import { Newsreader, Source_Sans_3 } from "next/font/google";
import { AppShell } from "@/components/layout/AppShell";
import "./globals.css";

const tsuviraDisplay = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-tsuvira-display",
  display: "swap",
});

const tsuviraSans = Source_Sans_3({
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
    "Tsuvira helps travellers find destinations that fit their dates, available time, budget, companions, and pace.",
};

export const viewport: Viewport = {
  themeColor: "#F3F1EA",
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
