import { buildSearchIndex, type SearchItem } from '@/lib/search'

describe('buildSearchIndex', () => {
  it('returns an array of search items', () => {
    const index = buildSearchIndex()
    expect(Array.isArray(index)).toBe(true)
    expect(index.length).toBeGreaterThan(0)
  })

  it('each item has required fields', () => {
    const index = buildSearchIndex()
    const item = index[0]
    expect(item).toHaveProperty('slug')
    expect(item).toHaveProperty('title')
    expect(item).toHaveProperty('summary')
    expect(item).toHaveProperty('tags')
    expect(item).toHaveProperty('content')
  })

  it('excludes drafts', () => {
    const index = buildSearchIndex()
    // draft-note.md exists but should not appear
    expect(index.every((item) => item.slug !== 'draft-note')).toBe(true)
  })

  it('truncates content to 2000 characters', () => {
    const index = buildSearchIndex()
    for (const item of index) {
      expect(item.content.length).toBeLessThanOrEqual(2000)
    }
  })
})
