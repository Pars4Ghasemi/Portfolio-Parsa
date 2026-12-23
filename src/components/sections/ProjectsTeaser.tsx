import Link from "next/link";
import { Section } from "./Section";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";
import type { ProjectSummary } from "@/lib/content";

interface Props {
  lang: Locale;
  t: Dictionary;
  projects: ProjectSummary[];
}

export function ProjectsTeaser({ lang, t, projects }: Props) {
  const latest = [...projects].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
  return (
    <Section id="projects" heading={t.projects.heading}>
      {latest.length === 0 ? (
        <p className="text-muted">{t.projects.empty}</p>
      ) : (
        <>
          <ol className="divide-y divide-rule border-y border-rule">
            {latest.map((p) => (
              <li key={p.slug} className="py-7">
                <h3 className="font-serif text-2xl font-medium tracking-tight">
                  <Link
                    href={`/${lang}/projects/${p.slug}/`}
                    className="underline decoration-transparent decoration-1 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                  >
                    {p.title}
                  </Link>
                </h3>
                <p className="mt-2 max-w-xl text-muted">{p.summary}</p>
                {p.stack.length > 0 && (
                  <p className="mt-3 font-mono text-xs text-muted">{p.stack.join(" · ")}</p>
                )}
              </li>
            ))}
          </ol>
          <p className="mt-8">
            <Link
              href={`/${lang}/projects/`}
              className="underline decoration-accent decoration-1 underline-offset-4 transition-colors hover:text-accent"
            >
              {t.projects.all} →
            </Link>
          </p>
        </>
      )}
    </Section>
  );
}
