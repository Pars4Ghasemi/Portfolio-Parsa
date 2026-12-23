import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/content/json-ld";
import { PageHeading, PageShell } from "@/components/content/page-shell";
import { StackList } from "@/components/content/stack-list";
import { Markdown } from "@/components/markdown/markdown";
import { site } from "@/config/site";
import { getDictionary } from "@/i18n/dictionaries";
import { isLocale, locales } from "@/i18n/config";
import { getProject, getProjectSlugs } from "@/lib/content";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () =>
  locales.flatMap((lang) => getProjectSlugs().map((slug) => ({ lang, slug })));

export async function generateMetadata({ params }: PageProps<"/[lang]/projects/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLocale(lang)) return {};
  const project = await getProject(lang, slug);
  if (!project) return {};
  return pageMetadata(lang, `/projects/${slug}/`, project.title, project.summary);
}

export default async function ProjectPage({ params }: PageProps<"/[lang]/projects/[slug]">) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const project = await getProject(lang, slug);
  if (!project) notFound();
  const t = getDictionary(lang);

  return (
    <PageShell>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: project.title,
          description: project.summary,
          inLanguage: lang,
          url: absoluteUrl(`/${lang}/projects/${slug}/`),
          author: { "@type": "Person", name: site.fullName },
          keywords: project.stack.join(", "),
          ...(project.repo ? { codeRepository: project.repo } : {}),
        }}
      />
      <Link href={`/${lang}/projects/`} className="font-mono text-sm text-muted hover:text-accent">
        <span aria-hidden>← </span>
        {t.projects.back}
      </Link>
      <header className="mt-10 border-b border-rule pb-10">
        <PageHeading>{project.title}</PageHeading>
        <p className="mt-6 max-w-[55ch] font-serif text-xl leading-relaxed text-muted">{project.summary}</p>
        <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
          <StackList items={project.stack} label={t.projects.stack} />
          {(project.repo || project.demo) && (
            <ul className="flex gap-6 font-mono text-sm">
              {project.repo && (
                <li>
                  <a href={project.repo} target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-4">
                    {t.projects.links.code}
                  </a>
                </li>
              )}
              {project.demo && (
                <li>
                  <a href={project.demo} target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-4">
                    {t.projects.links.demo}
                  </a>
                </li>
              )}
            </ul>
          )}
        </div>
      </header>
      <article className="mt-4">
        <Markdown>{project.body}</Markdown>
      </article>
    </PageShell>
  );
}
