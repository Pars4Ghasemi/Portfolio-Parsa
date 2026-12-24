import type { ReactNode } from "react";

interface Props {
  id: string;
  heading: string;
  children: ReactNode;
}

export function Section({ id, heading, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="border-t border-rule">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-6">
        <h2 id={`${id}-h`} className="mb-6 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
          {heading}
        </h2>
        {children}
      </div>
    </section>
  );
}
