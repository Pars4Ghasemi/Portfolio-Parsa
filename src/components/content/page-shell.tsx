import type { ReactNode } from "react";

/** Common frame for list/detail pages: editorial column, generous whitespace. */
export function PageShell({ children }: { children: ReactNode }) {
  return <main id="content" className="mx-auto w-full max-w-3xl px-5 py-16 sm:px-8 sm:py-24">{children}</main>;
}

export function PageHeading({ children }: { children: ReactNode }) {
  return <h1 className="font-serif text-5xl leading-[1.05] tracking-tight sm:text-6xl">{children}</h1>;
}
