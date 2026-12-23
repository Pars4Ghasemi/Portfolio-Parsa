/**
 * Single source of truth for personal info. Localised copy lives in
 * src/i18n/dictionaries; CV entries in src/content/cv.ts.
 * Phone number is deliberately NOT published on the site.
 */
export const site = {
  name: "Parsa Ghasemi Dogaheh",
  fullName: "Parsa Ghasemi Dogaheh",
  /** Production URL for canonical links, sitemap, Open Graph. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://pars4ghasemi.github.io",
  /** GitHub Pages project sites live under /<repo>; empty locally/custom domain. */
  basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? "",
  email: "parsaghasemy222@gmail.com",
  location: "Berlin, Germany",
  links: {
    github: "https://github.com/Pars4Ghasemi",
    linkedin: "https://www.linkedin.com/in/parsa-ghasemi-5b80b7273",
  },
} as const;
