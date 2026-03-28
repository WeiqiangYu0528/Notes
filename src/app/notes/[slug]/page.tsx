import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { MDXRemote } from 'next-mdx-remote/rsc'
import rehypePrettyCode from 'rehype-pretty-code'
import rehypeSlug from 'rehype-slug'
import { getAllNotes, getNoteBySlug, extractTOC } from '@/lib/notes'
import { TableOfContents } from '@/components/TableOfContents'
import { siteConfig } from '../../../../site.config'

export const dynamicParams = false

interface NotePageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return getAllNotes().map((note) => ({ slug: note.slug }))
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

const mdxOptions = {
  mdxOptions: {
    rehypePlugins: [
      rehypeSlug,
      [
        rehypePrettyCode,
        {
          theme: {
            dark: 'github-dark-dimmed',
            light: 'github-light',
          },
        },
      ],
    ],
  },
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
        <h1 className="text-3xl font-semibold text-fg mb-4 leading-tight" style={{ fontFamily: 'var(--font-serif)' }}>
          {note.title}
        </h1>
        <div className="flex flex-wrap items-center gap-3 text-sm text-muted">
          <span>{formatDate(note.date)}</span>
          <span>·</span>
          <span>{note.readingTime}</span>
          {note.tags.length > 0 && (
            <>
              <span>·</span>
              {note.tags.map((tag) => (
                <span key={tag} className="text-accent">{tag}</span>
              ))}
            </>
          )}
        </div>
      </header>

      {/* Mobile TOC */}
      {toc.length > 0 && (
        <details className="xl:hidden mb-8 border border-border rounded-lg p-4">
          <summary className="text-sm font-semibold text-fg cursor-pointer">Table of Contents</summary>
          <nav className="mt-3">
            <ul className="space-y-1">
              {toc.map((item) => (
                <li key={item.id} style={{ paddingLeft: item.level === 3 ? '1rem' : '0' }}>
                  <a
                    href={`#${item.id}`}
                    className="text-sm text-muted hover:text-accent transition-colors duration-200"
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
        <MDXRemote source={note.content} options={mdxOptions} />
      </article>
    </div>
  )
}
