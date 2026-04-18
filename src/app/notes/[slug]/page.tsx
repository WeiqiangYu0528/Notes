import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { MDXRemote } from 'next-mdx-remote/rsc'
import { BookOpen, CalendarDays, Clock, Tag } from 'lucide-react'
import { getNoteBySlug, extractTOC } from '@/lib/notes'
import { noteMdxOptions } from '@/lib/mdx'
import { TableOfContents } from '@/components/TableOfContents'

interface NotePageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: NotePageProps): Promise<Metadata> {
  const { slug } = await params
  const note = getNoteBySlug(slug)
  if (!note) return {}
  return {
    title: note.title,
    description: note.summary,
  }
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
}

export default async function NotePage({ params }: NotePageProps) {
  const { slug } = await params
  const note = getNoteBySlug(slug)
  if (!note) notFound()

  const toc = extractTOC(note.content)

  return (
    <div className="relative">
      {/* TOC sidebar on wide screens */}
      {toc.length > 0 && (
        <aside className="hidden xl:block absolute -right-64 top-0 w-56">
          <TableOfContents items={toc} />
        </aside>
      )}

      {/* Note header */}
      <header className="mb-8">
        <div className="ornament mb-4 animate-fade-in animate-pulse-glow">✦</div>
        <h1
          className="text-3xl font-semibold italic text-fg mb-4 leading-tight animate-fade-up"
          style={{ fontFamily: 'var(--font-serif)', animationDelay: '100ms' }}
        >
          {note.title}
        </h1>
        <div
          className="flex flex-wrap items-center gap-3 text-sm font-sans text-muted animate-fade-up"
          style={{ animationDelay: '200ms' }}
        >
          <span className="flex items-center gap-1.5 italic text-terracotta">
            <CalendarDays size={13} className="shrink-0" />
            {formatDate(note.date)}
          </span>
          <span>·</span>
          <span className="flex items-center gap-1.5">
            <Clock size={13} className="shrink-0" />
            {note.readingTime}
          </span>
          {note.tags.length > 0 && (
            <>
              <span>·</span>
              <span className="flex items-center gap-1.5">
                <Tag size={11} className="shrink-0" />
                {note.tags.map((tag) => (
                  <span key={tag} className="bg-accent-wash text-accent rounded-full px-2 py-0.5 text-xs">{tag}</span>
                ))}
              </span>
            </>
          )}
        </div>
        <div
          className="brush-divider w-24 mt-6 animate-line-grow origin-center"
          style={{ animationDelay: '300ms' }}
        />
      </header>

      {/* Mobile TOC */}
      {toc.length > 0 && (
        <details className="xl:hidden mb-8 border border-border rounded-lg p-4">
          <summary className="text-sm font-semibold text-fg cursor-pointer font-sans flex items-center gap-2">
            <BookOpen size={16} className="text-muted shrink-0" />
            Table of Contents
          </summary>
          <nav className="mt-3">
            <ul className="space-y-1">
              {toc.map((item) => (
                <li key={item.id} style={{ paddingLeft: item.level === 3 ? '1rem' : '0' }}>
                  <a
                    href={`#${item.id}`}
                    className="text-sm text-muted hover:text-accent transition-colors duration-200 font-sans"
                  >
                    {item.text}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </details>
      )}

      {/* Note content */}
      <article className="prose-note">
        {/* @ts-expect-error -- MDXRemote options type */}
        <MDXRemote source={note.content} options={noteMdxOptions} />
      </article>
    </div>
  )
}
