'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import Fuse from 'fuse.js'
import type { SearchItem } from '@/lib/search'

interface SearchDialogProps {
  index: SearchItem[]
}

export function SearchDialog({ index }: SearchDialogProps) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const router = useRouter()

  const fuse = useMemo(
    () => new Fuse(index, {
      keys: ['title', 'summary', 'tags', 'content'],
      threshold: 0.35,
      minMatchCharLength: 2,
    }),
    [index]
  )

  const results = query.length >= 2 ? fuse.search(query).slice(0, 8) : []

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setOpen((current) => {
          const next = !current
          if (next) {
            setQuery('')
          }
          return next
        })
      }
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [])

  useEffect(() => {
    if (open) {
      requestAnimationFrame(() => inputRef.current?.focus())
    }
  }, [open])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4"
      onClick={(e) => { if (e.target === e.currentTarget) setOpen(false) }}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-fg/20 backdrop-blur-sm" />

      {/* Dialog */}
      <div className="relative w-full max-w-lg bg-bg border border-border rounded-xl shadow-2xl overflow-hidden">
        <div className="flex items-center gap-3 px-4 py-3 border-b border-border">
          <svg className="text-muted shrink-0" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input
            ref={inputRef}
            type="text"
            placeholder="Search notes..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 bg-transparent text-fg placeholder:text-muted outline-none text-sm font-sans"
          />
          <kbd className="text-xs text-muted border border-border rounded px-1.5 py-0.5">esc</kbd>
        </div>

        {results.length > 0 && (
          <ul className="max-h-80 overflow-y-auto py-2">
            {results.map(({ item }) => (
              <li key={item.slug}>
                <button
                  onClick={() => { router.push(`/notes/${item.slug}`); setOpen(false) }}
                  className="w-full text-left px-4 py-3 hover:bg-card transition-colors duration-150"
                >
                  <div className="text-sm font-semibold font-sans text-fg">{item.title}</div>
                  <div className="text-xs font-sans text-muted mt-0.5 line-clamp-1">{item.summary}</div>
                </button>
              </li>
            ))}
          </ul>
        )}

        {query.length >= 2 && results.length === 0 && (
          <div className="px-4 py-6 text-center text-sm text-muted">
            No results for &quot;{query}&quot;
          </div>
        )}
      </div>
    </div>
  )
}
