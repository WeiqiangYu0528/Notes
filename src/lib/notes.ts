import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import readingTime from 'reading-time'
import GithubSlugger from 'github-slugger'

const CONTENT_DIR = path.join(process.cwd(), 'content')
const SAFE_NOTE_SLUG_REGEX = /^[a-zA-Z0-9_-]+$/

export interface Note {
  slug: string
  title: string
  date: string
  tags: string[]
  summary: string
  draft: boolean
  readingTime: string
  content: string
}

export interface TOCItem {
  id: string
  text: string
  level: number
}

export function isValidNoteSlug(slug: string): boolean {
  return SAFE_NOTE_SLUG_REGEX.test(slug)
}

export function getAllNotes(includeDrafts = false): Note[] {
  const files = fs
    .readdirSync(CONTENT_DIR)
    .filter((f) => f.endsWith('.md') && f !== 'about.md')

  const notes = files.map((filename) => {
    const slug = filename.replace(/\.md$/, '')
    const raw = fs.readFileSync(path.join(CONTENT_DIR, filename), 'utf-8')
    const { data, content } = matter(raw)
    return {
      slug,
      title: data.title as string,
      date: data.date as string,
      tags: (data.tags as string[]) ?? [],
      summary: data.summary as string,
      draft: (data.draft as boolean) ?? false,
      readingTime: readingTime(content).text,
      content,
    }
  })

  return notes
    .filter((n) => includeDrafts || !n.draft)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export function getNoteBySlug(slug: string): Note | null {
  // Validate slug contains only safe characters
  if (!isValidNoteSlug(slug)) return null

  const filePath = path.join(CONTENT_DIR, `${slug}.md`)
  // Ensure the resolved path is within CONTENT_DIR
  const resolved = path.resolve(filePath)
  if (!resolved.startsWith(path.resolve(CONTENT_DIR) + path.sep)) return null

  if (!fs.existsSync(filePath)) return null

  const raw = fs.readFileSync(filePath, 'utf-8')
  const { data, content } = matter(raw)
  return {
    slug,
    title: data.title as string,
    date: data.date as string,
    tags: (data.tags as string[]) ?? [],
    summary: data.summary as string,
    draft: (data.draft as boolean) ?? false,
    readingTime: readingTime(content).text,
    content,
  }
}

export function getAllTags(): { tag: string; count: number }[] {
  const tagMap = new Map<string, number>()
  for (const note of getAllNotes()) {
    for (const tag of note.tags) {
      tagMap.set(tag, (tagMap.get(tag) ?? 0) + 1)
    }
  }
  return Array.from(tagMap.entries())
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count)
}

export function extractTOC(content: string): TOCItem[] {
  const headingRegex = /^(#{2,3})\s+(.+)$/gm
  const toc: TOCItem[] = []
  const slugger = new GithubSlugger()
  let match: RegExpExecArray | null

  while ((match = headingRegex.exec(content)) !== null) {
    const level = match[1].length
    const text = match[2].trim()
    const id = slugger.slug(text)
    toc.push({ id, text, level })
  }

  return toc
}

export function hasFencedCodeBlocks(content: string): boolean {
  return /^[\t ]*```/m.test(content)
}
