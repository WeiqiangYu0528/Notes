interface TocIntersectionLike {
  isIntersecting: boolean
  target: {
    id: string
  }
  boundingClientRect: {
    top: number
  }
}

export function normalizeTocHash(hash: string): string {
  return hash.startsWith('#') ? hash.slice(1) : hash
}

export function pickActiveTocId(
  entries: readonly TocIntersectionLike[]
): string | null {
  const visibleEntries = entries
    .filter((entry) => entry.isIntersecting && entry.target.id)
    .sort(
      (left, right) =>
        Math.abs(left.boundingClientRect.top) - Math.abs(right.boundingClientRect.top)
    )

  return visibleEntries[0]?.target.id ?? null
}
