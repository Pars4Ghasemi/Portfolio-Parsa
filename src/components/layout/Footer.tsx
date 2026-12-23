import Link from "next/link";
import { site } from "@/config/site";
import type { Dictionary } from "@/i18n/dictionaries";

export function Footer({ t, lang }: { t: Dictionary; lang: string }) {
  return (
    <footer className="mt-24 border-t border-rule">
      <div className="mx-auto flex max-w-5xl flex-wrap justify-between gap-2 px-6 py-8 font-mono text-xs text-muted">
        <p>
          © {new Date().getUTCFullYear()} {site.fullName}. {t.footer.rights}
        </p>
        <nav aria-label="Legal" className="flex gap-5">
          <Link href={`/${lang}/imprint/`} className="hover:text-accent">{t.footer.imprint}</Link>
          <Link href={`/${lang}/privacy/`} className="hover:text-accent">{t.footer.privacy}</Link>
        </nav>
        <p>{site.location}</p>
      </div>
    </footer>
  );
}
