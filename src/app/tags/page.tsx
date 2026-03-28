import Link from 'next/link'
import type { Metadata } from 'next'
import { getAllTags } from '@/lib/notes'

export const metadata: Metadata = { title: 'Tags' }

export default function TagsPage() {
  const tags = getAllTags()

  return (
    <>
      <h1 className="text-2xl font-semibold text-fg mb-8">Tags</h1>
      <ul className="space-y-3">
        {tags.map(({ tag, count }) => (
          <li key={tag}>
            <Link
              href={`/?tag=${tag}`}
              className="flex items-center justify-between py-3 border-b border-border hover:opacity-80 transition-opacity duration-200 group"
            >
              <span className="text-fg group-hover:text-accent transition-colors duration-200">
                {tag}
              </span>
              <span className="text-sm text-muted">
                {count} {count === 1 ? 'note' : 'notes'}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  )
}
