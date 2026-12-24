import Image from "next/image";
import Link from "next/link";
import { buttonClass } from "@/components/contact/button";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";
import type { ProjectSummary } from "@/lib/content";
import { projectImages } from "./images";
import { ProjectLinks } from "./ProjectLinks";

interface Props {
  lang: Locale;
  t: Dictionary;
  projects: ProjectSummary[];
  /** Heading level of the card titles, to keep the page outline correct. */
  as?: "h2" | "h3";
}

export function ProjectGrid({ lang, t, projects, as: Title = "h3" }: Props) {
  if (projects.length === 0) return <p className="text-muted">{t.projects.empty}</p>;
  return (
    <ul className="grid gap-5 md:grid-cols-2">
      {projects.map((p) => {
        const href = `/${lang}/projects/${p.slug}/`;
        const image = projectImages[p.slug];
        const facts = [
          [t.projects.problem, p.problem],
          [t.projects.method, p.method],
          [t.projects.result, p.result],
        ].filter((f): f is [string, string] => Boolean(f[1]));
        return (
          <li key={p.slug} className="flex flex-col overflow-hidden rounded-xl border border-rule bg-surface transition hover:border-accent hover:shadow-lg motion-reduce:transition-none">
            <Link href={href} tabIndex={-1} aria-hidden className="block aspect-[16/10] border-b border-rule">
              {image ? (
                <Image src={image} alt="" sizes="(min-width: 768px) 560px, 100vw" className="h-full w-full object-cover object-top" />
              ) : (
                <span className="grid h-full place-items-center bg-paper font-mono text-sm text-muted">{t.projects.noImage}</span>
              )}
            </Link>
            <div className="flex flex-1 flex-col gap-4 p-5">
              <div>
                <Title className="font-display text-xl font-semibold tracking-tight">
                  <Link href={href} className="hover:text-accent">
                    {p.title}
                  </Link>
                </Title>
                <p className="mt-1.5 text-muted">{p.summary}</p>
              </div>
              <dl className="space-y-2 text-sm">
                {facts.map(([label, text]) => (
                  <div key={label}>
                    <dt className="font-mono text-xs uppercase tracking-wider text-accent">{label}</dt>
                    <dd>{text}</dd>
                  </div>
                ))}
              </dl>
              <ul className="mt-auto flex flex-wrap gap-1.5 font-mono text-xs text-muted">
                {p.stack.map((s) => (
                  <li key={s} className="rounded-md border border-rule px-2 py-0.5">{s}</li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2.5">
                <ProjectLinks t={t} repo={p.repo} demo={p.demo} />
                <Link href={href} className={buttonClass}>
                  {t.projects.details} →<span className="sr-only">: {p.title}</span>
                </Link>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
