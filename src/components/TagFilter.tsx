'use client'

import { useRouter, useSearchParams } from 'next/navigation'

interface TagFilterProps {
  tags: string[]
  activeTag: string
}

export function TagFilter({ tags, activeTag }: TagFilterProps) {
  const router = useRouter()
  const searchParams = useSearchParams()

  function handleTag(tag: string) {
    const params = new URLSearchParams(searchParams.toString())
    if (tag === 'all') {
      params.delete('tag')
    } else {
      params.set('tag', tag)
    }
    router.push(`/?${params.toString()}`)
  }

  const allTags = ['all', ...tags]

  return (
    <div className="flex flex-wrap gap-2 mb-8">
      {allTags.map((tag) => {
        const isActive = tag === activeTag || (tag === 'all' && activeTag === 'all')
        return (
          <button
            key={tag}
            onClick={() => handleTag(tag)}
            className={`px-3 py-1 rounded-full text-sm font-sans transition-all duration-200 cursor-pointer border ${
              isActive
                ? 'bg-accent text-white border-accent scale-105'
                : 'bg-transparent text-muted border-border hover:text-fg hover:border-fg/30 hover:scale-[1.03]'
            }`}
          >
            {tag}
          </button>
        )
      })}
    </div>
  )
}
