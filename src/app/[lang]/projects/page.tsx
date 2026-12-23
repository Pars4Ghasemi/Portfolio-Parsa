import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeading, PageShell } from "@/components/content/page-shell";
import { getDictionary } from "@/i18n/dictionaries";
import { isLocale } from "@/i18n/config";
import { getProjects } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/projects">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getDictionary(lang);
  return pageMetadata(lang, "/projects/", t.projects.heading, t.meta.description);
}

export default async function ProjectsPage({ params }: PageProps<"/[lang]/projects">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);
  const projects = await getProjects(lang);

  return (
    <PageShell>
      <PageHeading>{t.projects.heading}</PageHeading>
      {projects.length === 0 ? (
        <p className="mt-12 text-muted">{t.projects.empty}</p>
      ) : (
        <ul className="mt-14 border-t border-rule">
          {projects.map((p) => (
            <li key={p.slug} className="border-b border-rule">
              <Link href={`/${lang}/projects/${p.slug}/`} className="group block py-8">
                <h2 className="font-serif text-2xl leading-snug group-hover:text-accent sm:text-3xl">{p.title}</h2>
                <p className="mt-2 max-w-[60ch] text-muted">{p.summary}</p>
                <p className="mt-4 font-mono text-xs uppercase tracking-widest text-muted">{p.stack.join(" / ")}</p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </PageShell>
  );
}
