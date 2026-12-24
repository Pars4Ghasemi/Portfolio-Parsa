import { site } from "@/config/site";
import type { Dictionary } from "@/i18n/dictionaries";
import { buttonClass, primaryButtonClass } from "./button";
import { CopyEmail } from "./CopyEmail";
import { Icon } from "./icons";

export function ContactLinks({ t }: { t: Dictionary }) {
  return (
    <ul aria-label={t.links.heading} className="flex flex-wrap gap-2.5">
      <li>
        <a className={primaryButtonClass} href={`mailto:${site.email}`}>
          <Icon name="email" />
          {t.links.email}
        </a>
      </li>
      <li>
        <CopyEmail email={site.email} labels={t.links} />
      </li>
      <li>
        <a className={buttonClass} href={site.links.github} target="_blank" rel="me noopener noreferrer">
          <Icon name="github" />
          {t.links.github}
        </a>
      </li>
      <li>
        <a className={buttonClass} href={site.links.linkedin} target="_blank" rel="me noopener noreferrer">
          <Icon name="linkedin" />
          {t.links.linkedin}
        </a>
      </li>
    </ul>
  );
}
