import { defaultLocale, locales } from "@/i18n/config";
import { LocaleRedirect } from "./locale-redirect";

// `/` is a static page: GitHub Pages can't negotiate Accept-Language, so a tiny
// client script picks the browser language. <noscript> links keep it usable.
export default function Root() {
  return (
    <main className="p-8">
      <LocaleRedirect locales={[...locales]} fallback={defaultLocale} />
      <noscript>
        <ul>
          {locales.map((l) => (
            <li key={l}><a href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/${l}/`}>{l.toUpperCase()}</a></li>
          ))}
        </ul>
      </noscript>
    </main>
  );
}
