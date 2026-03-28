import type { TOCItem } from '@/lib/notes'

export function TableOfContents({ items }: { items: TOCItem[] }) {
  return (
    <nav className="sticky top-8">
      <p className="text-xs uppercase tracking-widest text-muted mb-3 font-semibold">
        On this page
      </p>
      <ul className="space-y-1.5">
        {items.map((item) => (
          <li
            key={item.id}
            style={{ paddingLeft: item.level === 3 ? '0.75rem' : '0' }}
          >
            <a
              href={`#${item.id}`}
              className="text-sm text-muted hover:text-accent transition-colors duration-200 block"
            >
              {item.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
