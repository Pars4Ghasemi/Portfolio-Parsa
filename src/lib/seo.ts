import type { Metadata } from "next";
import { site } from "@/config/site";
import { locales, type Locale } from "@/i18n/config";

/** Absolute URL including basePath. `path` is site-relative, e.g. "/en/blog/". */
export const absoluteUrl = (p: string): string =>
  `${site.url.replace(/\/$/, "")}${site.basePath}${p}`;

/** Canonical + hreflang (en, de, x-default -> en) for a language-neutral path like "/projects/". */
export function pageAlternates(lang: Locale, rest: string): NonNullable<Metadata["alternates"]> {
  return {
    canonical: absoluteUrl(`/${lang}${rest}`),
    languages: {
      ...Object.fromEntries(locales.map((l) => [l, absoluteUrl(`/${l}${rest}`)])),
      "x-default": absoluteUrl(`/en${rest}`),
    },
  };
}

export function pageMetadata(
  lang: Locale,
  rest: string,
  title: string,
  description: string,
  type: "website" | "article" = "website",
  published?: string,
): Metadata {
  const url = absoluteUrl(`/${lang}${rest}`);
  return {
    title,
    description,
    alternates: pageAlternates(lang, rest),
    openGraph: {
      type,
      title,
      description,
      url,
      siteName: site.name,
      images: [{ url: absoluteUrl("/og.png"), width: 1200, height: 630, alt: site.name }],
      locale: lang === "de" ? "de_DE" : "en_US",
      ...(published ? { publishedTime: published } : {}),
    },
    twitter: { card: "summary_large_image", title, description, images: [absoluteUrl("/og.png")] },
  };
}

/** Serialise JSON-LD safely for inline <script> (escapes "<"). */
export const jsonLdString = (data: unknown): string => JSON.stringify(data).replace(/</g, "\\u003c");
