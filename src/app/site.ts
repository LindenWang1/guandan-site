import type { Metadata, Viewport } from "next";
import { createElement } from "react";
import type { Copy } from "@/i18n/en";

export const viewport: Viewport = {
  themeColor: "#120d0b",
};

/** The public address of the site, for absolute share links and the sitemap. Set NEXT_PUBLIC_SITE_URL when deploying. */
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const SITE_URL = new URL(
  process.env.NEXT_PUBLIC_SITE_URL ?? (vercelHost ? `https://${vercelHost}` : "http://localhost:3217"),
);

export const LANGUAGE_PATHS = { en: "/", "zh-Hans": "/zh", "x-default": "/" };

const OG_LOCALES: Record<string, string> = { en: "en_US", zh: "zh_CN" };

export function metadataFor(copy: Copy, path: string): Metadata {
  return {
    metadataBase: SITE_URL,
    title: copy.meta.title,
    description: copy.meta.description,
    alternates: { canonical: path, languages: LANGUAGE_PATHS },
    openGraph: {
      title: copy.meta.title,
      description: copy.meta.description,
      type: "website",
      url: path,
      siteName: copy.header.brand,
      locale: OG_LOCALES[copy.locale],
    },
    twitter: { card: "summary_large_image", title: copy.meta.title, description: copy.meta.description },
  };
}

/** Without JavaScript the scroll reveals never run, so the content they hold is shown as it is. */
export function NoScriptReveal() {
  return createElement("noscript", {
    dangerouslySetInnerHTML: { __html: "<style>[data-reveal]{opacity:1!important;transform:none!important;filter:none!important}</style>" },
  });
}
