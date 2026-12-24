import type { Metadata } from "next";
import { site } from "@/config/site";
import { getDictionary } from "@/i18n/dictionaries";
import { locales } from "@/i18n/config";
import "./globals.css";

// Becomes out/404.html on GitHub Pages. The language is unknown here, so both
// languages are shown. Raw <a> + manual basePath because there is no router context.
export const metadata: Metadata = { title: "404 — Parsa Ghasemi" };

export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body>
        <main className="mx-auto flex min-h-screen max-w-xl flex-col justify-center px-6 py-16">
          <p className="font-mono text-sm uppercase tracking-widest text-accent">404</p>
          {locales.map((lang) => {
            const t = getDictionary(lang).notFound;
            return (
              <section key={lang} lang={lang} className="mt-8 border-t border-rule pt-6">
                <h1 className="font-display text-3xl leading-tight">{t.title}</h1>
                <p className="mt-2 text-muted">{t.body}</p>
                <a href={`${site.basePath}/${lang}/`} className="mt-4 inline-block font-mono text-sm text-accent underline underline-offset-4">
                  {t.home}
                </a>
              </section>
            );
          })}
        </main>
      </body>
    </html>
  );
}
