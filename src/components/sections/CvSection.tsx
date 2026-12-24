import { cv } from "@/content/cv";
import { Section } from "./Section";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";

function fmt(lang: Locale, ym: string): string {
  const [y, m] = ym.split("-").map(Number);
  return new Intl.DateTimeFormat(lang, { month: "short", year: "numeric", timeZone: "UTC" }).format(
    new Date(Date.UTC(y, m - 1, 1)),
  );
}

interface EntryProps {
  title: string;
  org: string;
  place: string;
  start: string;
  end: string;
  startIso: string;
  endIso?: string;
  bullets: readonly string[];
}

function Entry({ title, org, place, start, end, startIso, endIso, bullets }: EntryProps) {
  return (
    <li className="grid gap-x-6 gap-y-1 py-3 sm:grid-cols-[9.5rem_1fr]">
      <p className="font-mono text-xs leading-6 text-muted">
        <time dateTime={startIso}>{start}</time> – {endIso ? <time dateTime={endIso}>{end}</time> : end}
      </p>
      <div>
        <h4 className="font-display text-lg font-semibold leading-snug tracking-tight">{title}</h4>
        <p className="mt-1 text-sm text-muted">
          {org} · {place}
        </p>
        <ul className="mt-2 list-outside list-disc space-y-1 pl-5 marker:text-rule">
          {bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      </div>
    </li>
  );
}

function SubHeading({ children }: { children: string }) {
  return <h3 className="font-display text-xl font-semibold tracking-tight">{children}</h3>;
}

export function CvSection({ lang, t }: { lang: Locale; t: Dictionary }) {
  return (
    <Section id="cv" heading={t.cv.heading}>
      <div className="space-y-8">
        <div>
          <SubHeading>{t.cv.experience}</SubHeading>
          <ol className="mt-2 divide-y divide-rule border-y border-rule">
            {cv.experience.map((e) => (
              <Entry
                key={e.id}
                title={e.role[lang]}
                org={e.org}
                place={e.place[lang]}
                start={fmt(lang, e.start)}
                startIso={e.start}
                end={e.end ? fmt(lang, e.end) : t.cv.present}
                endIso={e.end ?? undefined}
                bullets={e.bullets[lang]}
              />
            ))}
          </ol>
        </div>

        <div>
          <SubHeading>{t.cv.education}</SubHeading>
          <ol className="mt-2 divide-y divide-rule border-y border-rule">
            {cv.education.map((e) => (
              <Entry
                key={e.id}
                title={e.degree[lang]}
                org={e.org}
                place={e.place}
                start={fmt(lang, e.start)}
                startIso={e.start}
                end={`${fmt(lang, e.end)}${"expected" in e && e.expected ? ` (${t.cv.expected})` : ""}`}
                endIso={e.end}
                bullets={e.bullets[lang]}
              />
            ))}
          </ol>
        </div>

        <div>
          <SubHeading>{t.cv.skills}</SubHeading>
          <dl className="mt-2 divide-y divide-rule border-y border-rule">
            {cv.skills.map((g) => (
              <div key={g.id} className="grid gap-x-8 gap-y-1 py-3 sm:grid-cols-[9.5rem_1fr]">
                <dt className="font-mono text-xs leading-6 text-muted">{g.label[lang]}</dt>
                <dd className="flex flex-wrap gap-1.5 text-sm">
                  {g.items.map((item) => (
                    <span key={item} className="rounded-md border border-rule bg-surface px-2 py-0.5">{item}</span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <SubHeading>{t.cv.languages}</SubHeading>
          <dl className="mt-2 divide-y divide-rule border-y border-rule">
            {cv.languages.map((l) => (
              <div key={l.id} className="grid gap-x-8 gap-y-1 py-4 sm:grid-cols-[9.5rem_1fr]">
                <dt className="font-mono text-xs leading-6 text-muted">{l.name[lang]}</dt>
                <dd>{l.level[lang]}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}
