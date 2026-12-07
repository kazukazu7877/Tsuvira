import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const tsuviraSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-tsuvira-sans",
  display: "swap",
});

const tsuviraDisplay = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-tsuvira-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "TSUVIRA — Your Next Destination, Discovered.",
    template: "%s · TSUVIRA",
  },
  description:
    "Tsuvira is a travel discovery platform helping travellers find destinations aligned with their dates, available time, budget, companions, and rhythm.",
};

export const viewport: Viewport = {
  themeColor: "#F7F4EE",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${tsuviraSans.variable} ${tsuviraDisplay.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans">
        {children}
      </body>
    </html>
  );
}
