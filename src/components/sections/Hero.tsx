import Image from "next/image";
import portrait from "@/assets/portrait.jpg";
import { site } from "@/config/site";
import { cv } from "@/content/cv";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";

const ext =
  "underline decoration-rule decoration-1 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent";

export function Hero({ lang, t }: { lang: Locale; t: Dictionary }) {
  return (
    <section id="about" aria-labelledby="about-h" className="mx-auto grid max-w-5xl gap-12 px-6 pb-16 pt-14 md:grid-cols-[1fr_17rem] md:items-start md:gap-14 md:pb-24 md:pt-24">
      <div>
      <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
        {cv.title[lang]} · {site.location.split(",")[0]}
      </p>
      <h1
        id="about-h"
        className="mt-6 max-w-3xl font-serif text-4xl font-medium leading-[1.1] tracking-tight text-balance sm:text-5xl md:text-6xl"
      >
        {t.hero.headline}
      </h1>
      <p className="mt-8 max-w-xl text-lg text-pretty text-muted">{t.hero.intro}</p>
      <ul aria-label={t.links.heading} className="mt-10 flex flex-wrap gap-x-8 gap-y-2 text-base">
        <li>
          <a className={ext} href={site.links.github} rel="me noopener">
            {t.links.github}
          </a>
        </li>
        <li>
          <a className={ext} href={site.links.linkedin} rel="me noopener">
            {t.links.linkedin}
          </a>
        </li>
        <li>
          <a className={ext} href={`mailto:${site.email}`}>
            {t.links.email}
          </a>
        </li>
      </ul>
      </div>
      <Image
        src={portrait}
        alt={t.hero.portraitAlt}
        priority
        sizes="(min-width: 768px) 272px, 70vw"
        className="order-first aspect-[4/5] w-56 object-cover md:order-none md:mt-2 md:w-full"
      />
    </section>
  );
}
