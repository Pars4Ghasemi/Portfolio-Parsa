import { notFound } from "next/navigation";
import { Contact } from "@/components/sections/Contact";
import { CvSection } from "@/components/sections/CvSection";
import { Depth } from "@/components/sections/Depth";
import { Hero } from "@/components/sections/Hero";
import { ProjectsTeaser } from "@/components/sections/ProjectsTeaser";
import { getProjects } from "@/lib/content";
import { getDictionary } from "@/i18n/dictionaries";
import { isLocale } from "@/i18n/config";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);
  const projects = getProjects(lang);
  return (
    <>
      <Hero lang={lang} t={t} />
      <Depth t={t} />
      <ProjectsTeaser lang={lang} t={t} projects={projects} />
      <CvSection lang={lang} t={t} />
      <Contact t={t} />
    </>
  );
}
