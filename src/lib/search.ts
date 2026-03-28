import { getAllNotes } from './notes'

export interface SearchItem {
  slug: string
  title: string
  summary: string
  tags: string[]
  content: string
}

export function buildSearchIndex(): SearchItem[] {
  return getAllNotes().map((note) => ({
    slug: note.slug,
    title: note.title,
    summary: note.summary,
    tags: note.tags,
    content: note.content.slice(0, 2000),
  }))
}
