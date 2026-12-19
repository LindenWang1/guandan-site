import type { MetadataRoute } from "next";
import { LANGUAGE_PATHS, SITE_URL } from "./site";

const absolute = (path: string) => new URL(path, SITE_URL).href;
const languages = Object.fromEntries(
  Object.entries(LANGUAGE_PATHS)
    .filter(([language]) => language !== "x-default")
    .map(([language, path]) => [language, absolute(path)]),
);

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/zh"].map((path) => ({ url: absolute(path), alternates: { languages } }));
}
