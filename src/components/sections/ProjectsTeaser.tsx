import { ProjectGrid } from "@/components/projects/ProjectGrid";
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
  return (
    <Section id="projects" heading={t.projects.heading}>
      <ProjectGrid lang={lang} t={t} projects={projects} />
    </Section>
  );
}
