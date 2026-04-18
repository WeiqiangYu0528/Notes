import Link from 'next/link'
import type { Metadata } from 'next'
import { Tag } from 'lucide-react'
import { getAllTags } from '@/lib/notes'

export const metadata: Metadata = { title: 'Tags' }

export default function TagsPage() {
  const tags = getAllTags()

  return (
    <>
      <div className="text-center mb-8">
        <div className="ornament mb-4 animate-fade-in animate-pulse-glow">✦</div>
        <h1 className="font-serif italic text-3xl text-fg mb-4 flex items-center justify-center gap-3 animate-fade-up" style={{ animationDelay: '100ms' }}>
          <Tag size={20} className="text-accent shrink-0" />
          Tags
        </h1>
        <div className="brush-divider w-24 mx-auto animate-line-grow origin-center" style={{ animationDelay: '200ms' }} />
      </div>
      <ul className="space-y-2">
        {tags.map(({ tag, count }, index) => (
          <li
            key={tag}
            className="animate-fade-up"
            style={{ animationDelay: `${300 + index * 60}ms` }}
          >
            <Link
              href={`/?tag=${tag}`}
              className="flex items-center justify-between py-3 px-4 rounded-lg border border-border/50 bg-card hover:bg-card/80 transition-all duration-200 group"
            >
              <span className="font-serif text-fg group-hover:text-accent transition-colors duration-200">
                {tag}
              </span>
              <span className="text-sm font-sans text-muted">
                {count} {count === 1 ? 'note' : 'notes'}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  )
}
