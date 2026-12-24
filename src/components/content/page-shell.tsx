import type { ReactNode } from "react";

/** Common frame for list/detail pages. The root layout already provides <main>. */
export function PageShell({ children }: { children: ReactNode }) {
  return <div className="mx-auto w-full max-w-4xl px-5 py-10 sm:px-6">{children}</div>;
}

export function PageHeading({ children }: { children: ReactNode }) {
  return <h1 className="font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">{children}</h1>;
}
