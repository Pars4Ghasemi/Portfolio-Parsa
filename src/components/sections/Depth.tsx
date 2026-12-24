import type { ReactNode } from "react";
import { Section } from "./Section";
import type { Dictionary } from "@/i18n/dictionaries";

/** Language-independent formulas, in the order of the math items in the dictionaries. */
const formulas: ReactNode[] = [
  "A = UΣVᵀ",
  <>
    θ̂ = argmax<sub>θ</sub> [ log p(D | θ) + log p(θ) ]
  </>,
  "f(xₖ) − f* ≤ ‖x₀ − x*‖² / (2ηk),  η ≤ 1/L",
];

export function Depth({ t }: { t: Dictionary }) {
  const { math, ml, eng } = t.depth;
  return (
    <Section id="foundations" heading={t.depth.heading}>
      <div className="space-y-8">
        {[math, ml, eng].map((group) => (
          <div key={group.title}>
            <h3 className="mb-3 font-mono text-xs uppercase tracking-wider text-accent">{group.title}</h3>
            <ul className="grid gap-4 md:grid-cols-3">
              {group.items.map((item, i) => (
                <li key={item.name} className="flex flex-col rounded-xl border border-rule bg-surface p-4">
                  <h4 className="font-display font-semibold">{item.name}</h4>
                  <p className="mt-1 text-sm text-muted">{item.text}</p>
                  {group === math && (
                    <p className="mt-auto overflow-x-auto pt-3 font-math text-[0.95rem] whitespace-nowrap">{formulas[i]}</p>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
