import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist, Geist_Mono, Noto_Serif_SC } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  axes: ["opsz"],
});

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const notoSerifSC = Noto_Serif_SC({
  variable: "--font-noto-serif-sc",
  weight: ["600", "900"],
  preload: false,
});

export const metadata: Metadata = {
  title: "Guandan: the partnership card game, online and against AI",
  description:
    "Play Guandan (掼蛋) with friends in private rooms or practice against five levels of AI, including a neural network that taught itself the game.",
};

export const viewport: Viewport = {
  themeColor: "#120d0b",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const fontVariables = [bricolage, geist, geistMono, notoSerifSC].map((font) => font.variable).join(" ");
  return (
    <html lang="en" className={`${fontVariables} antialiased`}>
      <body className="grain min-h-dvh">{children}</body>
    </html>
  );
}
