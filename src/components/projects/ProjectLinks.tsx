import { buttonClass, primaryButtonClass } from "@/components/contact/button";
import { Icon } from "@/components/contact/icons";
import type { Dictionary } from "@/i18n/dictionaries";

export function ProjectLinks({ t, repo, demo }: { t: Dictionary; repo?: string; demo?: string }) {
  return (
    <>
      {demo && (
        <a className={primaryButtonClass} href={demo} target="_blank" rel="noopener noreferrer">
          <Icon name="external" />
          {t.projects.links.demo}
        </a>
      )}
      {repo && (
        <a className={buttonClass} href={repo} target="_blank" rel="noopener noreferrer">
          <Icon name="github" />
          {t.projects.links.code}
        </a>
      )}
    </>
  );
}
