import Link from "next/link";
import { site } from "@/config/site";
import type { Dictionary } from "@/i18n/dictionaries";

export function Footer({ t, lang }: { t: Dictionary; lang: string }) {
  return (
    <footer className="border-t border-rule">
      <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-2 px-5 py-6 sm:px-6 font-mono text-xs text-muted">
        <p>
          © {new Date().getUTCFullYear()} {site.name}. {t.footer.rights}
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
