'use client'

import { useEffect, useState } from 'react'
import type { TOCItem } from '@/lib/notes'
import { normalizeTocHash, pickActiveTocId } from '@/lib/toc-active'

export function TableOfContents({ items }: { items: TOCItem[] }) {
  const [activeId, setActiveId] = useState<string>('')

  useEffect(() => {
    if (items.length === 0) return

    const syncActiveIdFromHash = () => {
      const nextActiveId = normalizeTocHash(window.location.hash)
      if (nextActiveId) {
        setActiveId(nextActiveId)
      }
    }

    syncActiveIdFromHash()

    const observer = new IntersectionObserver(
      (entries) => {
        const nextActiveId = pickActiveTocId(entries)
        if (nextActiveId) {
          setActiveId(nextActiveId)
        }
      },
      {
        rootMargin: '-10% 0px -65% 0px',
        threshold: [0, 0.25, 1],
      }
    )

    for (const item of items) {
      const el = document.getElementById(item.id)
      if (el) observer.observe(el)
    }

    window.addEventListener('hashchange', syncActiveIdFromHash)

    return () => {
      observer.disconnect()
      window.removeEventListener('hashchange', syncActiveIdFromHash)
    }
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
              onClick={() => setActiveId(item.id)}
              aria-current={activeId === item.id ? 'location' : undefined}
              className={`text-sm font-sans transition-all duration-200 block ${
                activeId === item.id
                  ? 'text-accent translate-x-1'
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
