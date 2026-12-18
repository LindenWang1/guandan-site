import type { Metadata, Viewport } from "next";
import type { Copy } from "@/i18n/en";

export const viewport: Viewport = {
  themeColor: "#120d0b",
};

export function metadataFor(copy: Copy, path: string): Metadata {
  return {
    title: copy.meta.title,
    description: copy.meta.description,
    alternates: { canonical: path, languages: { en: "/", "zh-Hans": "/zh" } },
    openGraph: { title: copy.meta.title, description: copy.meta.description, type: "website" },
  };
}
