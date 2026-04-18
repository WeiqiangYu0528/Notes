'use client'

import Link from 'next/link'
import { CalendarDays, Clock } from 'lucide-react'
import type { Note } from '@/lib/notes'
import { useInView } from '@/hooks/useInView'

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
}

export function NoteCard({ note, isFirst = false, index = 0 }: { note: Note; isFirst?: boolean; index?: number }) {
  const { ref, inView } = useInView<HTMLAnchorElement>()

  return (
    <Link
      ref={ref}
      href={`/notes/${note.slug}`}
      style={{ animationDelay: `${index * 80}ms` }}
      className={`group block bg-bg border border-border/40 rounded-lg p-7 mb-3 relative overflow-hidden transition-all duration-300 hover:-translate-y-px hover:border-border hover:shadow-lg hover:shadow-accent/10 ${
        inView ? 'animate-fade-up' : 'opacity-0'
      }`}
    >
      {/* Accent left border on hover — slides in from left */}
      <div className="absolute left-0 top-0 w-[3px] h-full bg-accent scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />

      <div className="flex items-center gap-1.5 text-sm font-sans italic text-terracotta mb-2">
        <CalendarDays size={12} className="shrink-0" />
        {formatDate(note.date)}
      </div>
      <h2 className="font-serif text-xl font-bold text-fg group-hover:text-accent group-hover:tracking-wide transition-all duration-200 mb-2">
        {note.title}
      </h2>
      <p className={`text-sm font-sans text-muted mb-3 leading-relaxed ${isFirst ? '' : 'line-clamp-2'}`}>
        {note.summary}
      </p>
      <div className="flex items-center gap-3 text-xs font-sans text-muted">
        <span className="flex items-center gap-1">
          <Clock size={12} className="shrink-0" />
          {note.readingTime}
        </span>
        {note.tags.length > 0 && (
          <>
            <span>·</span>
            <div className="flex gap-1.5">
              {note.tags.map((tag) => (
                <span
                  key={tag}
                  className="bg-accent-wash text-accent rounded-full px-2 py-0.5"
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
