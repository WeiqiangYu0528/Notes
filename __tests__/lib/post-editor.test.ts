import fs from 'fs'
import os from 'os'
import path from 'path'
import matter from 'gray-matter'
import {
  getEditablePostBySlug,
  normalizeTagsInput,
  saveEditablePost,
  serializeEditablePost,
  validateEditablePostInput,
} from '@/lib/post-editor'

function createTempContentDir(): string {
  const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'notes-writer-'))
  const contentDir = path.join(tempRoot, 'content')
  fs.mkdirSync(contentDir)

  return contentDir
}

describe('post editor helpers', () => {
  let contentDir: string

  beforeEach(() => {
    contentDir = createTempContentDir()
  })

  afterEach(() => {
    fs.rmSync(path.dirname(contentDir), { recursive: true, force: true })
  })

  it('normalizes tag input', () => {
    expect(normalizeTagsInput('react,  systems, , notes')).toEqual([
      'react',
      'systems',
      'notes',
    ])
  })

  it('validates required post fields', () => {
    const result = validateEditablePostInput({
      originalSlug: null,
      slug: '',
      title: '',
      date: '',
      summary: '',
      tagsInput: '',
      body: '',
      intent: 'save-draft',
    })

    expect(result.data).toBeUndefined()
    expect(result.errors.title).toBeDefined()
    expect(result.errors.slug).toBeDefined()
    expect(result.errors.date).toBeDefined()
    expect(result.errors.summary).toBeDefined()
    expect(result.errors.body).toBeDefined()
  })

  it('serializes and saves a new markdown post', () => {
    const post = {
      originalSlug: null,
      slug: 'new-post',
      title: 'New Post',
      date: '2026-03-28',
      summary: 'A freshly written post.',
      tags: ['react', 'notes'],
      draft: true,
      body: 'Hello **world**.',
    }

    const markdown = serializeEditablePost(post)
    const parsed = matter(markdown)
    expect(parsed.data.title).toBe('New Post')
    expect(parsed.data.tags).toEqual(['react', 'notes'])
    expect(parsed.content.trim()).toBe('Hello **world**.')

    saveEditablePost(post, contentDir)

    const saved = getEditablePostBySlug('new-post', contentDir)
    expect(saved).not.toBeNull()
    expect(saved?.summary).toBe('A freshly written post.')
    expect(saved?.draft).toBe(true)
  })

  it('renames a post without overwriting an existing slug', () => {
    fs.writeFileSync(
      path.join(contentDir, 'existing.md'),
      matter.stringify('Existing body', {
        title: 'Existing',
        date: '2026-03-28',
        tags: ['notes'],
        summary: 'Existing summary',
        draft: false,
      })
    )
    fs.writeFileSync(
      path.join(contentDir, 'target.md'),
      matter.stringify('Target body', {
        title: 'Target',
        date: '2026-03-29',
        tags: ['notes'],
        summary: 'Target summary',
        draft: true,
      })
    )

    expect(() =>
      saveEditablePost(
        {
          originalSlug: 'existing',
          slug: 'target',
          title: 'Existing',
          date: '2026-03-28',
          summary: 'Existing summary',
          tags: ['notes'],
          draft: true,
          body: 'Updated',
        },
        contentDir
      )
    ).toThrow('Another post already uses that slug.')
  })
})
