import { Bricolage_Grotesque, Geist, Geist_Mono, Noto_Sans_SC, Noto_Serif_SC } from "next/font/google";

const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"], axes: ["opsz"] });
const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const notoSansSC = Noto_Sans_SC({ variable: "--font-noto-sans-sc", preload: false });
const notoSerifSC = Noto_Serif_SC({ variable: "--font-noto-serif-sc", weight: ["600", "900"], preload: false });

export const fontVariables = [bricolage, geist, geistMono, notoSansSC, notoSerifSC].map((font) => font.variable).join(" ");
