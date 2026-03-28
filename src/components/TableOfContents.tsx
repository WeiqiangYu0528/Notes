'use client'

import { useEffect, useState } from 'react'
import type { TOCItem } from '@/lib/notes'

export function TableOfContents({ items }: { items: TOCItem[] }) {
  const [activeId, setActiveId] = useState<string>('')

  useEffect(() => {
    if (items.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        }
      },
      { rootMargin: '0px 0px -70% 0px', threshold: 1.0 }
    )

    for (const item of items) {
      const el = document.getElementById(item.id)
      if (el) observer.observe(el)
    }

    return () => observer.disconnect()
  }, [items])

  return (
    <nav className="sticky top-8">
      <p className="text-xs font-sans uppercase tracking-widest text-muted mb-3 font-semibold">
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
              className={`text-sm font-sans transition-colors duration-200 block ${
                activeId === item.id
                  ? 'text-accent'
                  : 'text-muted hover:text-fg'
              }`}
            >
              {item.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
