import type { ComponentProps } from "react";
import Link from "next/link";
import ReactMarkdown, { type Components } from "react-markdown";

/**
 * Markdown renderer with hand-written editorial styles.
 * Raw HTML is not rendered (react-markdown default; do not add rehype-raw).
 * Tables/strikethrough need remark-gfm, intentionally not installed.
 */

const isExternal = (href: string) => /^(https?:)?\/\//.test(href);

const components: Components = {
  h2: (p) => <h2 className="mt-8 mb-3 font-display font-semibold text-2xl leading-tight tracking-tight text-ink" {...strip(p)} />,
  h3: (p) => <h3 className="mt-6 mb-2 font-display font-semibold text-xl leading-snug text-ink" {...strip(p)} />,
  h4: (p) => <h4 className="mt-8 mb-2 font-mono text-sm uppercase tracking-wider text-muted" {...strip(p)} />,
  p: (p) => <p className="my-4 max-w-[65ch]" {...strip(p)} />,
  ul: (p) => <ul className="my-5 max-w-[65ch] list-disc space-y-2 pl-6 marker:text-accent" {...strip(p)} />,
  ol: (p) => <ol className="my-5 max-w-[65ch] list-decimal space-y-2 pl-6 marker:font-mono marker:text-accent" {...strip(p)} />,
  blockquote: (p) => (
    <blockquote className="my-8 max-w-[65ch] border-l-2 border-accent pl-5 font-display text-xl italic text-muted" {...strip(p)} />
  ),
  hr: () => <hr className="my-12 border-0 border-t border-rule" />,
  strong: (p) => <strong className="font-semibold text-ink" {...strip(p)} />,
  pre: (p) => (
    <pre
      className="my-6 overflow-x-auto border border-rule p-4 font-mono text-sm leading-relaxed [&>code]:bg-transparent [&>code]:p-0"
      tabIndex={0}
      {...strip(p)}
    />
  ),
  code: (p) => <code className="bg-rule/50 px-1.5 py-0.5 font-mono text-[0.9em]" {...strip(p)} />,
  img: ({ src, alt }) => (
    // eslint-disable-next-line @next/next/no-img-element -- static export, unoptimized
    <img src={typeof src === "string" ? src : undefined} alt={alt ?? ""} loading="lazy" className="my-8 h-auto max-w-full border border-rule" />
  ),
  a: ({ href = "", children }) => {
    const cls = "text-accent underline decoration-1 underline-offset-4 hover:decoration-2";
    if (isExternal(href)) {
      return (
        <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
          {children}
        </a>
      );
    }
    if (href.startsWith("/")) return <Link href={href} className={cls}>{children}</Link>;
    return <a href={href} className={cls}>{children}</a>;
  },
};

// Drop react-markdown's `node` prop so it is not spread onto DOM elements.
function strip<T extends { node?: unknown }>(props: T): Omit<T, "node"> {
  const rest = { ...props };
  delete rest.node;
  return rest;
}

export function Markdown({ children, className = "" }: { children: string } & Pick<ComponentProps<"div">, "className">) {
  return (
    <div className={`text-[1.0625rem] leading-[1.75] ${className}`}>
      <ReactMarkdown components={components}>{children}</ReactMarkdown>
    </div>
  );
}
