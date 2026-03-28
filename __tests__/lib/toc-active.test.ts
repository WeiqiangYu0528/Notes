import { normalizeTocHash, pickActiveTocId } from '@/lib/toc-active'

describe('toc active helpers', () => {
  it('normalizes location hashes into heading ids', () => {
    expect(normalizeTocHash('#data-fetching')).toBe('data-fetching')
    expect(normalizeTocHash('key-rules')).toBe('key-rules')
  })

  it('returns the visible heading closest to the top of the viewport', () => {
    const activeId = pickActiveTocId([
      {
        isIntersecting: true,
        target: { id: 'mental-model' },
        boundingClientRect: { top: 180 },
      },
      {
        isIntersecting: true,
        target: { id: 'data-fetching' },
        boundingClientRect: { top: 32 },
      },
    ])

    expect(activeId).toBe('data-fetching')
  })

  it('ignores non-intersecting headings', () => {
    const activeId = pickActiveTocId([
      {
        isIntersecting: false,
        target: { id: 'what-are-server-components' },
        boundingClientRect: { top: 12 },
      },
      {
        isIntersecting: true,
        target: { id: 'key-rules' },
        boundingClientRect: { top: 140 },
      },
    ])

    expect(activeId).toBe('key-rules')
  })

  it('returns null when no headings are visible', () => {
    const activeId = pickActiveTocId([
      {
        isIntersecting: false,
        target: { id: 'what-are-server-components' },
        boundingClientRect: { top: 24 },
      },
    ])

    expect(activeId).toBeNull()
  })
})
