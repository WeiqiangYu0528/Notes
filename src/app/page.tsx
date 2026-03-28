import { Suspense } from 'react'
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
      <section className="mb-10">
        <p className="text-muted leading-relaxed">{siteConfig.description}</p>
      </section>

      <Suspense>
        <TagFilter tags={allTags} activeTag={activeTag} />
      </Suspense>

      <section>
        {filteredNotes.length === 0 ? (
          <p className="text-muted text-sm">No notes found for &quot;{activeTag}&quot;.</p>
        ) : (
          filteredNotes.map((note) => <NoteCard key={note.slug} note={note} />)
        )}
      </section>
    </>
  )
}
