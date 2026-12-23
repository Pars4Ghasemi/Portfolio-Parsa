"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, type Locale } from "@/i18n/config";

interface Props {
  lang: Locale;
  label: string;
  names: Record<Locale, string>;
}

/**
 * Swaps the leading locale segment of the current path. usePathname() excludes
 * basePath, and next/link re-adds it, so this works on GitHub Pages too.
 */
export function LangSwitch({ lang, label, names }: Props) {
  const pathname = usePathname() || `/${lang}/`;
  const rest = pathname.replace(/^\/(en|de)(?=\/|$)/, "");
  const tail = rest === "" ? "/" : rest.endsWith("/") ? rest : `${rest}/`;

  return (
    <ul className="flex items-center gap-3 font-mono text-xs uppercase tracking-wider" aria-label={label}>
      {locales.map((l) => (
        <li key={l}>
          <Link
            href={`/${l}${tail}`}
            hrefLang={l}
            lang={l}
            aria-label={names[l]}
            aria-current={l === lang ? "true" : undefined}
            className={
              l === lang
                ? "border-b border-accent pb-0.5 text-ink"
                : "pb-0.5 text-muted transition-colors hover:text-ink"
            }
          >
            {l}
          </Link>
        </li>
      ))}
    </ul>
  );
}
