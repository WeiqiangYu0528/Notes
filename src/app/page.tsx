import { Suspense } from 'react'
import { BookOpen } from 'lucide-react'
import { getAllNotes, getAllTags } from '@/lib/notes'
import { NoteCard } from '@/components/NoteCard'
import { TagFilter } from '@/components/TagFilter'
import { siteConfig } from '../../site.config'

interface HomeProps {
  searchParams: Promise<{ tag?: string }>
}

export default async function Home({ searchParams }: HomeProps) {
  const { tag } = await searchParams
  const activeTag = tag ?? 'all'

  const allNotes = getAllNotes()
  const allTags = getAllTags().map((t) => t.tag)

  const filteredNotes =
    activeTag === 'all'
      ? allNotes
      : allNotes.filter((n) => n.tags.includes(activeTag))

  return (
    <>
      {/* Hero */}
      <section className="text-center mb-12">
        <div className="ornament mb-4 animate-pulse-glow">✦</div>
        <p className="font-sans text-xs tracking-[0.25em] uppercase text-muted mb-3 animate-fade-up" style={{ animationDelay: '100ms' }}>
          A notebook by
        </p>
        <h1
          className="font-serif italic text-4xl sm:text-5xl font-normal text-fg mb-4 animate-fade-up"
          style={{ animationDelay: '200ms' }}
        >
          {siteConfig.name}
        </h1>
        <p
          className="font-sans text-sm text-muted leading-relaxed max-w-md mx-auto animate-fade-up"
          style={{ animationDelay: '300ms' }}
        >
          {siteConfig.description}
        </p>
        <div
          className="brush-divider w-32 mx-auto mt-6 animate-line-grow origin-center"
          style={{ animationDelay: '400ms' }}
        />
      </section>

      {/* Divider */}
      <div className="ink-divider mb-6 animate-fade-in" style={{ animationDelay: '500ms' }}>
        <span className="flex items-center gap-1.5">
          <BookOpen size={12} />
          Recent entries
        </span>
      </div>

      <div className="animate-fade-in" style={{ animationDelay: '500ms' }}>
        <Suspense>
          <TagFilter tags={allTags} activeTag={activeTag} />
        </Suspense>
      </div>

      <section>
        {filteredNotes.length === 0 ? (
          <p className="text-muted text-sm font-sans">No notes found for &quot;{activeTag}&quot;.</p>
        ) : (
          filteredNotes.map((note, index) => (
            <NoteCard key={note.slug} note={note} isFirst={index === 0} index={index} />
          ))
        )}
      </section>
    </>
  )
}
