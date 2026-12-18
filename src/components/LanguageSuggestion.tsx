"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useCopy } from "@/i18n/LocaleProvider";
import { useToast } from "./Toast";

const DISMISSED_KEY = "guandan-language-suggestion";

const prefersChinese = () => navigator.languages.some((language) => language.toLowerCase().startsWith("zh"));

/** Offers the Chinese page once to readers whose browser prefers Chinese, and never redirects on its own. */
export function LanguageSuggestion() {
  const copy = useCopy();
  const showToast = useToast();
  const router = useRouter();
  useEffect(() => {
    if (copy.locale !== "en" || localStorage.getItem(DISMISSED_KEY) || !prefersChinese()) return;
    const remember = () => localStorage.setItem(DISMISSED_KEY, "1");
    const timer = window.setTimeout(
      () =>
        showToast({
          text: copy.suggestion.message,
          lang: copy.suggestion.lang,
          onDismiss: remember,
          action: {
            label: copy.suggestion.accept,
            onSelect: () => {
              remember();
              router.push(copy.switchLanguage.href);
            },
          },
        }),
      1500,
    );
    return () => window.clearTimeout(timer);
  }, [copy, showToast, router]);
  return null;
}
