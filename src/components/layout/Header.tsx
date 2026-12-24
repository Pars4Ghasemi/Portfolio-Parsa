import Link from "next/link";
import { site } from "@/config/site";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";
import { LangSwitch } from "./LangSwitch";

interface Props {
  lang: Locale;
  t: Dictionary;
}

const linkClass = "text-muted transition-colors hover:text-ink";

export function Header({ lang, t }: Props) {
  const anchors = [
    { href: `/${lang}/#about`, label: t.nav.summary },
    { href: `/${lang}/#projects`, label: t.nav.projects },
    { href: `/${lang}/#cv`, label: t.nav.cv },
    { href: `/${lang}/#foundations`, label: t.depth.heading },
    { href: `/${lang}/#contact`, label: t.contact.heading },
  ];
  return (
    <header className="border-b border-rule bg-surface">
      <div className="mx-auto flex max-w-6xl flex-wrap items-baseline justify-between gap-x-8 gap-y-3 px-5 py-3 sm:px-6">
        <Link href={`/${lang}/`} className="font-display text-lg font-semibold tracking-tight">
          {site.name}
        </Link>
        <nav aria-label={t.nav.primary} className="order-3 w-full text-sm sm:order-none sm:w-auto">
          <ul className="flex flex-wrap gap-x-6 gap-y-1">
            {anchors.map((a) => (
              <li key={a.href}>
                <Link href={a.href} className={linkClass}>
                  {a.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href={`/${lang}/blog/`} className={linkClass}>
                {t.nav.blog}
              </Link>
            </li>
          </ul>
        </nav>
        <LangSwitch lang={lang} label={t.lang.label} names={{ en: t.lang.en, de: t.lang.de }} />
      </div>
    </header>
  );
}
