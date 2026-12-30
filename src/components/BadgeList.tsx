export function BadgeList({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {items.map(item => (
        <span key={item} className="rounded bg-surface px-2 py-1 text-xs font-medium text-secondary">
          {item}
        </span>
      ))}
    </div>
  );
}
