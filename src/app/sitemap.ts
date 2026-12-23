import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { getPostSlugs, getProjectSlugs } from "@/lib/content";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const rests = [
    "/",
    "/projects/",
    "/blog/",
    "/imprint/",
    "/privacy/",
    ...getProjectSlugs().map((s) => `/projects/${s}/`),
    ...getPostSlugs().map((s) => `/blog/${s}/`),
  ];
  return rests.flatMap((rest) =>
    locales.map((lang) => ({
      url: absoluteUrl(`/${lang}${rest}`),
      alternates: {
        languages: {
          ...Object.fromEntries(locales.map((l) => [l, absoluteUrl(`/${l}${rest}`)])),
          "x-default": absoluteUrl(`/en${rest}`),
        },
      },
    })),
  );
}
