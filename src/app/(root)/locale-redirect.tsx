"use client";

import { useEffect } from "react";

export function LocaleRedirect({ locales, fallback }: { locales: string[]; fallback: string }) {
  useEffect(() => {
    const preferred = navigator.languages.map((l) => l.slice(0, 2).toLowerCase()).find((l) => locales.includes(l));
    const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
    window.location.replace(`${base}/${preferred ?? fallback}/`);
  }, [locales, fallback]);
  return null;
}
