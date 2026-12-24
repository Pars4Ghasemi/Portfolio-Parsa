import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeading, PageShell } from "@/components/content/page-shell";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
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
  const projects = getProjects(lang);

  return (
    <PageShell>
      <PageHeading>{t.projects.heading}</PageHeading>
      <div className="mt-8">
        <ProjectGrid lang={lang} t={t} projects={projects} as="h2" />
      </div>
    </PageShell>
  );
}
