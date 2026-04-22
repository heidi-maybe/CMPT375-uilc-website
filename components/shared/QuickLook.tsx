type QuickLookItem = {
  id: string;
  title: string;
};

interface QuickLookProps {
  heading?: string;
  items: QuickLookItem[];
  className?: string;
}

export default function QuickLook({
  heading = "Quick Look",
  items,
  className = "",
}: QuickLookProps) {
  return (
    <aside className={className}>
      <h2 className="font-bold mb-4">{heading}</h2>
      <ul className="space-y-2 text-sm">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className="text-[var(--color-primary)] hover:underline"
            >
              {item.title}
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}
