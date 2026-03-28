'use client'

import { useDeferredValue, useEffect, useMemo, useState } from 'react'
import { useActionState } from 'react'
import { initialSavePostActionState } from '@/app/write/action-state'
import {
  savePostAction,
} from '@/app/write/actions'

interface PostEditorProps {
  initialPost: {
    originalSlug: string | null
    slug: string
    title: string
    date: string
    summary: string
    tagsInput: string
    draft: boolean
    body: string
  }
  saved: boolean
}

interface PreviewResponse {
  html: string
}

function slugifyTitle(title: string): string {
  return title
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
}

export function PostEditor({ initialPost, saved }: PostEditorProps) {
  const [actionState, formAction, pending] = useActionState(
    savePostAction,
    initialSavePostActionState
  )
  const [form, setForm] = useState(initialPost)
  const [slugEdited, setSlugEdited] = useState(initialPost.originalSlug !== null)
  const [previewHtml, setPreviewHtml] = useState<string>('')
  const [previewError, setPreviewError] = useState<string | null>(null)
  const [previewLoading, setPreviewLoading] = useState(true)

  const previewPayload = useMemo(
    () =>
      JSON.stringify({
        title: form.title,
        date: form.date,
        tagsInput: form.tagsInput,
        content: form.body,
      }),
    [form.body, form.date, form.tagsInput, form.title]
  )
  const deferredPreviewPayload = useDeferredValue(previewPayload)

  useEffect(() => {
    const controller = new AbortController()
    const timer = window.setTimeout(async () => {
      setPreviewLoading(true)
      setPreviewError(null)

      try {
        const response = await fetch('/write/api/preview', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: deferredPreviewPayload,
          signal: controller.signal,
        })

        if (!response.ok) {
          throw new Error('Preview is unavailable right now.')
        }

        const payload = (await response.json()) as PreviewResponse
        setPreviewHtml(payload.html)
      } catch (error) {
        if (controller.signal.aborted) return
        setPreviewError(
          error instanceof Error ? error.message : 'Preview is unavailable.'
        )
      } finally {
        if (!controller.signal.aborted) {
          setPreviewLoading(false)
        }
      }
    }, 180)

    return () => {
      controller.abort()
      window.clearTimeout(timer)
    }
  }, [deferredPreviewPayload])

  return (
    <div className="space-y-6">
      {saved && (
        <p className="rounded-lg border border-success-border bg-success-bg px-3 py-2 text-sm font-sans text-success">
          Post saved.
        </p>
      )}

      {actionState.message && (
        <p className="rounded-lg border border-border bg-card px-3 py-2 text-sm font-sans text-fg">
          {actionState.message}
        </p>
      )}

      <form action={formAction} className="space-y-6">
        <input
          type="hidden"
          name="originalSlug"
          value={form.originalSlug ?? ''}
        />

        <section className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2 md:col-span-2">
            <label htmlFor="title" className="block text-sm font-sans text-fg">
              Title
            </label>
            <input
              id="title"
              name="title"
              required
              value={form.title}
              onChange={(event) => {
                const nextTitle = event.target.value
                setForm((current) => ({
                  ...current,
                  title: nextTitle,
                  slug:
                    slugEdited || current.originalSlug
                      ? current.slug
                      : slugifyTitle(nextTitle),
                }))
              }}
              className="w-full rounded-lg border border-border bg-card px-4 py-3 font-sans text-sm text-fg outline-none transition-colors duration-150 focus:border-accent"
            />
            {actionState.fieldErrors.title && (
              <p className="text-sm font-sans text-danger">
                {actionState.fieldErrors.title}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <label htmlFor="slug" className="block text-sm font-sans text-fg">
              Slug
            </label>
            <input
              id="slug"
              name="slug"
              required
              value={form.slug}
              onChange={(event) => {
                setSlugEdited(true)
                setForm((current) => ({
                  ...current,
                  slug: event.target.value,
                }))
              }}
              className="w-full rounded-lg border border-border bg-card px-4 py-3 font-sans text-sm text-fg outline-none transition-colors duration-150 focus:border-accent"
            />
            {actionState.fieldErrors.slug && (
              <p className="text-sm font-sans text-danger">
                {actionState.fieldErrors.slug}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <label htmlFor="date" className="block text-sm font-sans text-fg">
              Date
            </label>
            <input
              id="date"
              name="date"
              type="date"
              required
              value={form.date}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  date: event.target.value,
                }))
              }
              className="w-full rounded-lg border border-border bg-card px-4 py-3 font-sans text-sm text-fg outline-none transition-colors duration-150 focus:border-accent"
            />
            {actionState.fieldErrors.date && (
              <p className="text-sm font-sans text-danger">
                {actionState.fieldErrors.date}
              </p>
            )}
          </div>

          <div className="space-y-2 md:col-span-2">
            <label htmlFor="summary" className="block text-sm font-sans text-fg">
              Summary
            </label>
            <textarea
              id="summary"
              name="summary"
              required
              rows={3}
              value={form.summary}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  summary: event.target.value,
                }))
              }
              className="w-full rounded-lg border border-border bg-card px-4 py-3 font-sans text-sm text-fg outline-none transition-colors duration-150 focus:border-accent"
            />
            {actionState.fieldErrors.summary && (
              <p className="text-sm font-sans text-danger">
                {actionState.fieldErrors.summary}
              </p>
            )}
          </div>

          <div className="space-y-2 md:col-span-2">
            <label htmlFor="tagsInput" className="block text-sm font-sans text-fg">
              Tags
            </label>
            <input
              id="tagsInput"
              name="tagsInput"
              value={form.tagsInput}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  tagsInput: event.target.value,
                }))
              }
              placeholder="react, systems, notes"
              className="w-full rounded-lg border border-border bg-card px-4 py-3 font-sans text-sm text-fg outline-none transition-colors duration-150 placeholder:text-muted focus:border-accent"
            />
          </div>
        </section>

        <section className="grid gap-6 xl:grid-cols-2">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label htmlFor="body" className="block text-sm font-sans text-fg">
                Markdown
              </label>
              <span className="text-xs font-sans uppercase tracking-[0.2em] text-muted">
                Editor
              </span>
            </div>
            <textarea
              id="body"
              name="body"
              required
              rows={22}
              value={form.body}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  body: event.target.value,
                }))
              }
              className="min-h-[26rem] w-full rounded-xl border border-border bg-card px-4 py-4 font-mono text-sm leading-7 text-fg outline-none transition-colors duration-150 focus:border-accent"
            />
            {actionState.fieldErrors.body && (
              <p className="text-sm font-sans text-danger">
                {actionState.fieldErrors.body}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="block text-sm font-sans text-fg">Preview</span>
              <span className="text-xs font-sans uppercase tracking-[0.2em] text-muted">
                {previewLoading ? 'Updating' : 'Rendered'}
              </span>
            </div>

            <div className="min-h-[26rem] rounded-xl border border-border bg-card px-5 py-5 shadow-sm">
              {previewError ? (
                <p className="text-sm font-sans text-danger">{previewError}</p>
              ) : (
                <div
                  dangerouslySetInnerHTML={{ __html: previewHtml }}
                />
              )}
            </div>
          </div>
        </section>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            name="intent"
            value="save-draft"
            disabled={pending}
            className="inline-flex cursor-pointer items-center rounded-full border border-border bg-card px-4 py-2 text-sm font-sans text-fg transition-opacity duration-150 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {pending ? 'Saving…' : 'Save Draft'}
          </button>

          <button
            type="submit"
            name="intent"
            value="publish"
            disabled={pending}
            className="inline-flex cursor-pointer items-center rounded-full bg-fg px-4 py-2 text-sm font-sans text-bg transition-opacity duration-150 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {form.originalSlug && !form.draft ? 'Update Published' : 'Publish'}
          </button>

          {!form.draft && (
            <button
              type="submit"
              name="intent"
              value="unpublish"
              disabled={pending}
              className="inline-flex cursor-pointer items-center rounded-full border border-border bg-card px-4 py-2 text-sm font-sans text-fg transition-opacity duration-150 disabled:cursor-not-allowed disabled:opacity-60"
            >
              Unpublish
            </button>
          )}
        </div>
      </form>
    </div>
  )
}
