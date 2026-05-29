import type { Metadata } from "next";
import { Syne, Space_Grotesk, Newsreader } from "next/font/google";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400"],
  style: ["italic", "normal"],
  variable: "--font-newsreader",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MOJO — Photography & Vinyl",
  description:
    "Mojo is a photographer and vinyl selector. Weddings & events behind the lens by day — warm, analog DJ sets behind the decks by night.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${spaceGrotesk.variable} ${newsreader.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
