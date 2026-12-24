import Image from "next/image";
import portrait from "@/assets/portrait.jpg";
import { ContactLinks } from "@/components/contact/ContactLinks";
import { site } from "@/config/site";
import { cv } from "@/content/cv";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";

export function Hero({ lang, t }: { lang: Locale; t: Dictionary }) {
  return (
    <section id="about" aria-labelledby="about-h" className="mx-auto grid max-w-6xl gap-8 px-5 py-10 sm:px-6 md:grid-cols-[1fr_17rem] md:items-start lg:grid-cols-[1fr_20rem]">
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
          {cv.title[lang]} · {site.location.split(",")[0]}
        </p>
        <h1 id="about-h" className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight text-balance sm:text-4xl lg:text-5xl">
          {t.hero.headline}
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-pretty text-muted">{t.hero.intro}</p>
        <p className="mt-4 mb-5 font-medium">{t.hero.status}</p>
        <ContactLinks t={t} />
      </div>
      <Image
        src={portrait}
        alt={t.hero.portraitAlt}
        priority
        sizes="(min-width: 1024px) 320px, (min-width: 768px) 272px, 16rem"
        className="order-first aspect-[4/5] w-full max-w-64 rounded-xl border border-rule object-cover md:order-none md:max-w-none"
      />
    </section>
  );
}
