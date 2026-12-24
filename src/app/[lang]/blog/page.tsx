import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDate } from "@/components/content/format";
import { PageHeading, PageShell } from "@/components/content/page-shell";
import { getDictionary } from "@/i18n/dictionaries";
import { isLocale } from "@/i18n/config";
import { getPostList } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/blog">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getDictionary(lang);
  return pageMetadata(lang, "/blog/", t.blog.heading, t.meta.description);
}

export default async function BlogPage({ params }: PageProps<"/[lang]/blog">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);
  const posts = await getPostList(lang);

  return (
    <PageShell>
      <PageHeading>{t.blog.heading}</PageHeading>
      {posts.length === 0 ? (
        <p className="mt-12 text-muted">{t.blog.empty}</p>
      ) : (
        <ul className="mt-8 border-t border-rule">
          {posts.map((p) => (
            <li key={p.slug} className="border-b border-rule">
              <Link href={`/${lang}/blog/${p.slug}/`} className="group block py-8">
                <p className="font-mono text-xs uppercase tracking-widest text-muted">
                  <time dateTime={p.date}>{formatDate(p.date, lang)}</time> · {p.readingMinutes} {t.blog.readingTime}
                </p>
                <h2 className="mt-3 font-display text-2xl leading-snug group-hover:text-accent sm:text-3xl">{p.title}</h2>
                <p className="mt-2 max-w-[60ch] text-muted">{p.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </PageShell>
  );
}
