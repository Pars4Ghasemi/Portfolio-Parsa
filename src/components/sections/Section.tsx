import type { ReactNode } from "react";

interface Props {
  id: string;
  heading: string;
  children: ReactNode;
}

/** Hairline-ruled section with the heading set as a margin label on wide screens. */
export function Section({ id, heading, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="border-t border-rule">
      <div className="mx-auto grid max-w-5xl gap-8 px-6 py-14 md:grid-cols-[11rem_1fr] md:gap-12 md:py-20">
        <h2 id={`${id}-h`} className="font-mono text-xs uppercase tracking-[0.14em] text-muted md:pt-2">
          {heading}
        </h2>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
