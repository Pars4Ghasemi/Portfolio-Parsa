import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { NotFoundView } from "@/components/content/not-found-view";
import { formatDate } from "@/components/content/format";
import { JsonLd } from "@/components/content/json-ld";
import { PageHeading, PageShell } from "@/components/content/page-shell";
import { Markdown } from "@/components/markdown/markdown";
import { site } from "@/config/site";
import { getDictionary } from "@/i18n/dictionaries";
import { isLocale, locales } from "@/i18n/config";
import { getPost, getPostSlugs } from "@/lib/content";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

export const dynamicParams = false;
// `output: export` rejects an empty generateStaticParams, so with zero posts we
// emit one inert sentinel page that renders notFound() (see EMPTY_SLUG).
const EMPTY_SLUG = "_none";
export const generateStaticParams = () => {
  const slugs = getPostSlugs();
  return locales.flatMap((lang) => (slugs.length ? slugs : [EMPTY_SLUG]).map((slug) => ({ lang, slug })));
};

export async function generateMetadata({ params }: PageProps<"/[lang]/blog/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLocale(lang)) return {};
  if (slug === EMPTY_SLUG) return { robots: { index: false } };
  const post = await getPost(lang, slug);
  if (!post) return {};
  return pageMetadata(lang, `/blog/${slug}/`, post.title, post.summary, "article", post.date);
}

export default async function PostPage({ params }: PageProps<"/[lang]/blog/[slug]">) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  // Sentinel page (zero posts): render the 404 view; the real 404 is 404.html.
  if (slug === EMPTY_SLUG) return <NotFoundView lang={lang} />;
  const post = await getPost(lang, slug);
  if (!post) notFound();
  const t = getDictionary(lang);

  return (
    <PageShell>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.summary,
          datePublished: post.date,
          inLanguage: lang,
          mainEntityOfPage: absoluteUrl(`/${lang}/blog/${slug}/`),
          author: { "@type": "Person", name: site.fullName },
          ...(post.tags.length ? { keywords: post.tags.join(", ") } : {}),
        }}
      />
      <Link href={`/${lang}/blog/`} className="font-mono text-sm text-muted hover:text-accent">
        <span aria-hidden>← </span>
        {t.blog.back}
      </Link>
      <header className="mt-10 border-b border-rule pb-10">
        <p className="font-mono text-xs uppercase tracking-widest text-muted">
          <time dateTime={post.date}>{formatDate(post.date, lang)}</time> · {post.readingMinutes} {t.blog.readingTime}
        </p>
        <div className="mt-4">
          <PageHeading>{post.title}</PageHeading>
        </div>
        <p className="mt-6 max-w-[55ch] font-serif text-xl leading-relaxed text-muted">{post.summary}</p>
      </header>
      <article className="mt-4">
        <Markdown>{post.body}</Markdown>
      </article>
    </PageShell>
  );
}
