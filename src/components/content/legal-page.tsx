import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Markdown } from "@/components/markdown/markdown";
import { isLocale } from "@/i18n/config";
import { getLegalPage, type LegalPageName } from "@/lib/legal";
import { pageMetadata } from "@/lib/seo";
import { formatDate } from "./format";
import { PageHeading, PageShell } from "./page-shell";

export async function legalMetadata(
  params: Promise<{ lang: string }>,
  name: LegalPageName,
  path: string,
): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const page = getLegalPage(lang, name);
  return pageMetadata(lang, path, page.title, page.title);
}

export async function LegalPageView({ params, name }: { params: Promise<{ lang: string }>; name: LegalPageName }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const page = getLegalPage(lang, name);
  return (
    <PageShell>
      <PageHeading>{page.title}</PageHeading>
      <p className="mt-4 font-mono text-xs uppercase tracking-widest text-muted">
        <time dateTime={page.updated}>{formatDate(page.updated, lang)}</time>
      </p>
      <Markdown className="mt-12">{page.body}</Markdown>
    </PageShell>
  );
}
