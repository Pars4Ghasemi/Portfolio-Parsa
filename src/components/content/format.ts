import type { Locale } from "@/i18n/config";

export const formatDate = (iso: string, lang: Locale): string =>
  new Intl.DateTimeFormat(lang === "de" ? "de-DE" : "en-GB", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(iso));
