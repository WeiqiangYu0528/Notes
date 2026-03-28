import 'server-only'

import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import GithubSlugger from 'github-slugger'
import { isValidNoteSlug } from './notes'

const DEFAULT_CONTENT_DIR = path.join(process.cwd(), 'content')
const RESERVED_WRITE_SLUGS = new Set(['login', 'new', 'api'])

export interface EditablePost {
  originalSlug: string | null
  slug: string
  title: string
  date: string
  summary: string
  tags: string[]
  draft: boolean
  body: string
}

export interface EditablePostInput {
  originalSlug: string | null
  slug: string
  title: string
  date: string
  summary: string
  tagsInput: string
  body: string
  intent: 'save-draft' | 'publish' | 'unpublish'
}

export interface EditablePostSummary {
  slug: string
  title: string
  date: string
  tags: string[]
  draft: boolean
  summary: string
}

export interface PostValidationResult {
  data?: EditablePost
  errors: Partial<Record<'title' | 'slug' | 'date' | 'summary' | 'body' | 'form', string>>
}

function contentDir(rootDir = DEFAULT_CONTENT_DIR): string {
  return rootDir
}

function postFilePath(slug: string, rootDir = DEFAULT_CONTENT_DIR): string {
  return path.join(contentDir(rootDir), `${slug}.md`)
}

function ensureSafePostPath(filePath: string, rootDir = DEFAULT_CONTENT_DIR): void {
  const resolvedRoot = path.resolve(contentDir(rootDir))
  const resolvedPath = path.resolve(filePath)

  if (!resolvedPath.startsWith(`${resolvedRoot}${path.sep}`)) {
    throw new Error('Invalid post path.')
  }
}

export function slugifyPostTitle(title: string): string {
  const slugger = new GithubSlugger()
  return slugger.slug(title.trim())
}

export function normalizeTagsInput(tagsInput: string): string[] {
  return tagsInput
    .split(',')
    .map((tag) => tag.trim())
    .filter(Boolean)
}

export function tagsToInput(tags: string[]): string {
  return tags.join(', ')
}

function isReservedWriteSlug(slug: string): boolean {
  return RESERVED_WRITE_SLUGS.has(slug)
}

function isValidDate(value: string): boolean {
  return !Number.isNaN(new Date(value).getTime())
}

export function createEmptyEditablePost(): EditablePost {
  const today = new Date().toISOString().slice(0, 10)

  return {
    originalSlug: null,
    slug: '',
    title: '',
    date: today,
    summary: '',
    tags: [],
    draft: true,
    body: '',
  }
}

export function listEditablePosts(rootDir = DEFAULT_CONTENT_DIR): EditablePostSummary[] {
  const files = fs
    .readdirSync(contentDir(rootDir))
    .filter((filename) => filename.endsWith('.md') && filename !== 'about.md')

  return files
    .map((filename) => {
      const slug = filename.replace(/\.md$/, '')
      const raw = fs.readFileSync(postFilePath(slug, rootDir), 'utf8')
      const { data, content } = matter(raw)

      return {
        slug,
        title: (data.title as string) ?? '',
        date: (data.date as string) ?? '',
        tags: (data.tags as string[]) ?? [],
        draft: Boolean(data.draft),
        summary: (data.summary as string) ?? '',
        body: content,
      }
    })
    .sort(
      (left, right) =>
        new Date(right.date).getTime() - new Date(left.date).getTime()
    )
    .map((post) => ({
      slug: post.slug,
      title: post.title,
      date: post.date,
      tags: post.tags,
      draft: post.draft,
      summary: post.summary,
    }))
}

export function getEditablePostBySlug(
  slug: string,
  rootDir = DEFAULT_CONTENT_DIR
): EditablePost | null {
  if (!isValidNoteSlug(slug)) return null

  const filePath = postFilePath(slug, rootDir)
  ensureSafePostPath(filePath, rootDir)

  if (!fs.existsSync(filePath)) return null

  const raw = fs.readFileSync(filePath, 'utf8')
  const { data, content } = matter(raw)

  return {
    originalSlug: slug,
    slug,
    title: (data.title as string) ?? '',
    date: (data.date as string) ?? '',
    summary: (data.summary as string) ?? '',
    tags: (data.tags as string[]) ?? [],
    draft: Boolean(data.draft),
    body: content,
  }
}

export function serializeEditablePost(post: EditablePost): string {
  return matter.stringify(post.body, {
    title: post.title,
    date: post.date,
    tags: post.tags,
    summary: post.summary,
    draft: post.draft,
  })
}

export function validateEditablePostInput(
  input: EditablePostInput
): PostValidationResult {
  const slug = input.slug.trim()
  const title = input.title.trim()
  const date = input.date.trim()
  const summary = input.summary.trim()
  const body = input.body.trim()
  const tags = normalizeTagsInput(input.tagsInput)
  const errors: PostValidationResult['errors'] = {}

  if (!title) errors.title = 'Title is required.'
  if (!slug) {
    errors.slug = 'Slug is required.'
  } else if (!isValidNoteSlug(slug)) {
    errors.slug = 'Slug can only contain letters, numbers, hyphens, and underscores.'
  } else if (isReservedWriteSlug(slug)) {
    errors.slug = 'Slug is reserved by the writing interface.'
  }

  if (!date) {
    errors.date = 'Date is required.'
  } else if (!isValidDate(date)) {
    errors.date = 'Date must be a valid date.'
  }

  if (!summary) errors.summary = 'Summary is required.'
  if (!body) errors.body = 'Body is required.'

  if (Object.keys(errors).length > 0) {
    return { errors }
  }

  return {
    errors,
    data: {
      originalSlug: input.originalSlug,
      slug,
      title,
      date,
      summary,
      tags,
      draft: input.intent !== 'publish',
      body: input.body,
    },
  }
}

export function parseEditablePostFormData(formData: FormData): EditablePostInput {
  const originalSlug = formData.get('originalSlug')
  const intent = formData.get('intent')

  return {
    originalSlug:
      typeof originalSlug === 'string' && originalSlug.length > 0
        ? originalSlug
        : null,
    slug: String(formData.get('slug') ?? ''),
    title: String(formData.get('title') ?? ''),
    date: String(formData.get('date') ?? ''),
    summary: String(formData.get('summary') ?? ''),
    tagsInput: String(formData.get('tagsInput') ?? ''),
    body: String(formData.get('body') ?? ''),
    intent:
      intent === 'publish' || intent === 'unpublish' || intent === 'save-draft'
        ? intent
        : 'save-draft',
  }
}

export function saveEditablePost(
  post: EditablePost,
  rootDir = DEFAULT_CONTENT_DIR
): { slug: string } {
  const targetFilePath = postFilePath(post.slug, rootDir)
  ensureSafePostPath(targetFilePath, rootDir)

  const originalSlug = post.originalSlug
  const originalFilePath =
    originalSlug === null ? null : postFilePath(originalSlug, rootDir)

  if (originalFilePath) {
    ensureSafePostPath(originalFilePath, rootDir)
  }

  if (originalSlug && !fs.existsSync(originalFilePath!)) {
    throw new Error('The original post could not be found.')
  }

  if (originalSlug !== post.slug && fs.existsSync(targetFilePath)) {
    throw new Error('Another post already uses that slug.')
  }

  if (originalSlug === null && fs.existsSync(targetFilePath)) {
    throw new Error('Another post already uses that slug.')
  }

  const serialized = serializeEditablePost(post)
  fs.writeFileSync(targetFilePath, serialized, 'utf8')

  if (originalSlug && originalSlug !== post.slug) {
    fs.unlinkSync(originalFilePath!)
  }

  return { slug: post.slug }
}
