import 'server-only'

import { toHtml } from 'hast-util-to-html'
import readingTime from 'reading-time'
import rehypePrettyCode from 'rehype-pretty-code'
import rehypeSlug from 'rehype-slug'
import remarkParse from 'remark-parse'
import remarkRehype from 'remark-rehype'
import { unified } from 'unified'
import { notePrettyCodeOptions } from './mdx'

interface NotePreviewData {
  title: string
  date: string
  tags: string[]
  content: string
}

function formatPreviewDate(dateStr: string): string {
  const parsed = new Date(dateStr)
  if (Number.isNaN(parsed.getTime())) {
    return 'Unscheduled draft'
  }

  return parsed.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

async function renderPreviewBodyHtml(content: string): Promise<string> {
  const processor = unified()
    .use(remarkParse)
    .use(remarkRehype, {
      allowDangerousHtml: true,
    })
    .use(rehypeSlug)
    .use(rehypePrettyCode, notePrettyCodeOptions)

  const source = content || '*Nothing to preview yet.*'
  const tree = processor.parse(source)
  const result = await processor.run(tree)

  return toHtml(result)
}

export async function renderNotePreviewHtml({
  title,
  date,
  tags,
  content,
}: NotePreviewData): Promise<string> {
  const bodyHtml = await renderPreviewBodyHtml(content)
  const safeTitle = escapeHtml(title.trim() || 'Untitled post')
  const safeDate = escapeHtml(formatPreviewDate(date))
  const safeReadingTime = escapeHtml(readingTime(content).text)
  const tagsHtml =
    tags.length > 0
      ? `<span>·</span>${tags
          .map(
            (tag) =>
              `<span class="text-accent">${escapeHtml(tag)}</span>`
          )
          .join('')}`
      : ''

  return `
    <div class="relative">
      <header class="mb-8">
        <h1
          class="mb-4 text-3xl font-semibold leading-tight text-fg"
          style="font-family: var(--font-serif)"
        >
          ${safeTitle}
        </h1>
        <div class="flex flex-wrap items-center gap-3 text-sm font-sans text-muted">
          <span>${safeDate}</span>
          <span>·</span>
          <span>${safeReadingTime}</span>
          ${tagsHtml}
        </div>
      </header>

      <article class="prose-note">${bodyHtml}</article>
    </div>
  `
}
