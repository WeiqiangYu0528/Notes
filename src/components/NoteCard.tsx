import Link from 'next/link'
import type { Note } from '@/lib/notes'

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export function NoteCard({ note }: { note: Note }) {
  return (
    <Link
      href={`/notes/${note.slug}`}
      className="group block py-5 border-b border-border hover:opacity-80 transition-all duration-200 hover:-translate-y-px"
    >
      <h2 className="text-base font-semibold text-fg group-hover:text-accent transition-colors duration-200 mb-1">
        {note.title}
      </h2>
      <p className="text-sm font-sans text-muted mb-2 line-clamp-2">{note.summary}</p>
      <div className="flex items-center gap-3 text-xs font-sans text-muted">
        <span>{formatDate(note.date)}</span>
        <span>·</span>
        <span>{note.readingTime}</span>
        {note.tags.length > 0 && (
          <>
            <span>·</span>
            <div className="flex gap-1.5">
              {note.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-accent"
                >
                  {tag}
                </span>
              ))}
            </div>
          </>
        )}
      </div>
    </Link>
  )
}
