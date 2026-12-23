"use client";

import { usePathname } from "next/navigation";
import { NotFoundView } from "@/components/content/not-found-view";
import { defaultLocale, isLocale } from "@/i18n/config";

// Rendered when a page inside [lang] calls notFound(). Not-found receives no
// params, so the language is derived from the (basePath-stripped) pathname.
export default function LangNotFound() {
  const seg = (usePathname() ?? "").split("/")[1] ?? "";
  return <NotFoundView lang={isLocale(seg) ? seg : defaultLocale} />;
}
