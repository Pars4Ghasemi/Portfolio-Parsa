import Link from "next/link";
import { PageShell } from "@/components/content/page-shell";
import { getDictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";

export function NotFoundView({ lang }: { lang: Locale }) {
  const t = getDictionary(lang).notFound;
  return (
    <PageShell>
      <p className="font-mono text-sm uppercase tracking-widest text-accent">404</p>
      <h1 className="mt-4 font-display text-5xl leading-tight">{t.title}</h1>
      <p className="mt-4 text-muted">{t.body}</p>
      <Link href={`/${lang}/`} className="mt-8 inline-block font-mono text-sm text-accent underline underline-offset-4">
        {t.home}
      </Link>
    </PageShell>
  );
}
