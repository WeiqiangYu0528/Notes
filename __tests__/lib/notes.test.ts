import {
  getAllNotes,
  getNoteBySlug,
  getAllTags,
  extractTOC,
  hasFencedCodeBlocks,
} from '@/lib/notes'

describe('getAllNotes', () => {
  it('returns published notes sorted by date descending', () => {
    const notes = getAllNotes()
    expect(notes.length).toBeGreaterThan(0)
    expect(notes[0].draft).toBe(false)
    // Verify sorted order
    for (let i = 1; i < notes.length; i++) {
      expect(new Date(notes[i - 1].date).getTime()).toBeGreaterThanOrEqual(
        new Date(notes[i].date).getTime()
      )
    }
  })

  it('excludes draft notes by default', () => {
    const notes = getAllNotes()
    expect(notes.every(n => !n.draft)).toBe(true)
  })

  it('includes draft notes when includeDrafts=true', () => {
    const notes = getAllNotes(true)
    expect(notes.some(n => n.draft)).toBe(true)
  })

  it('excludes about.md from note list', () => {
    const notes = getAllNotes(true)
    expect(notes.every(n => n.slug !== 'about')).toBe(true)
  })
})

describe('getNoteBySlug', () => {
  it('returns a note by slug', () => {
    const note = getNoteBySlug('sample-note')
    expect(note).not.toBeNull()
    expect(note!.title).toBe('Sample Note')
    expect(note!.tags).toEqual(['dev', 'test'])
    expect(note!.readingTime).toMatch(/\d+ min read/)
  })

  it('returns null for non-existent slug', () => {
    const note = getNoteBySlug('does-not-exist')
    expect(note).toBeNull()
  })
})

describe('getAllTags', () => {
  it('returns tags with counts sorted by count descending', () => {
    const tags = getAllTags()
    expect(tags.length).toBeGreaterThan(0)
    expect(tags[0]).toHaveProperty('tag')
    expect(tags[0]).toHaveProperty('count')
    for (let i = 1; i < tags.length; i++) {
      expect(tags[i - 1].count).toBeGreaterThanOrEqual(tags[i].count)
    }
  })
})

describe('extractTOC', () => {
  it('extracts h2 and h3 headings', () => {
    const content = `
## Introduction

Some text.

### Sub-section

More text.

## Conclusion
`
    const toc = extractTOC(content)
    expect(toc).toHaveLength(3)
    expect(toc[0]).toEqual({ id: 'introduction', text: 'Introduction', level: 2 })
    expect(toc[1]).toEqual({ id: 'sub-section', text: 'Sub-section', level: 3 })
    expect(toc[2]).toEqual({ id: 'conclusion', text: 'Conclusion', level: 2 })
  })

  it('returns empty array for content with no headings', () => {
    expect(extractTOC('Just a paragraph.')).toEqual([])
  })
})

describe('hasFencedCodeBlocks', () => {
  it('returns true when content contains fenced code blocks', () => {
    const content = `
Intro text.

\`\`\`tsx
export function Example() {
  return <div />
}
\`\`\`
`

    expect(hasFencedCodeBlocks(content)).toBe(true)
  })

  it('returns false when content has no fenced code blocks', () => {
    expect(hasFencedCodeBlocks('Just a paragraph.\n\n`inline code` only.')).toBe(false)
  })
})
