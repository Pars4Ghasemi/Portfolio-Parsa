import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/content/json-ld";
import { PageHeading, PageShell } from "@/components/content/page-shell";
import { StackList } from "@/components/content/stack-list";
import { projectImages } from "@/components/projects/images";
import { ProjectLinks } from "@/components/projects/ProjectLinks";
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
  const image = projectImages[slug];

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
          author: { "@type": "Person", name: site.name },
          keywords: project.stack.join(", "),
          ...(project.repo ? { codeRepository: project.repo } : {}),
        }}
      />
      <Link href={`/${lang}/projects/`} className="font-mono text-sm text-muted hover:text-accent">
        <span aria-hidden>← </span>
        {t.projects.back}
      </Link>
      <header className="mt-6 border-b border-rule pb-6">
        <PageHeading>{project.title}</PageHeading>
        <p className="mt-3 text-lg text-muted">{project.summary}</p>
        <div className="mt-5 flex flex-wrap gap-2.5">
          <ProjectLinks t={t} repo={project.repo} demo={project.demo} />
        </div>
        <div className="mt-5">
          <StackList items={project.stack} label={t.projects.stack} />
        </div>
      </header>
      {image && (
        <Image
          src={image}
          alt={`${t.projects.screenshot} ${project.title}`}
          sizes="(min-width: 896px) 848px, 100vw"
          className="mt-6 h-auto w-full rounded-xl border border-rule"
        />
      )}
      <article className="mt-4">
        <Markdown>{project.body}</Markdown>
      </article>
    </PageShell>
  );
}
