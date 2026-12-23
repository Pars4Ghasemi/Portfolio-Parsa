export function StackList({ items, label }: { items: string[]; label: string }) {
  return (
    <div>
      <p className="font-mono text-xs uppercase tracking-widest text-muted">{label}</p>
      <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1 font-mono text-sm">
        {items.map((s, i) => (
          <li key={s} className="flex gap-3">
            {s}
            {i < items.length - 1 && <span aria-hidden className="text-rule">/</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}
