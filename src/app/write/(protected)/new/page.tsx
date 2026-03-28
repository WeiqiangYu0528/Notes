import { PostEditor } from '@/components/write/PostEditor'
import { createEmptyEditablePost } from '@/lib/post-editor'

interface WriteNewPostPageProps {
  searchParams: Promise<{ saved?: string }>
}

export default async function WriteNewPostPage({
  searchParams,
}: WriteNewPostPageProps) {
  const { saved } = await searchParams
  const post = createEmptyEditablePost()

  return (
    <section className="space-y-4">
      <div>
        <h2
          className="text-2xl font-semibold text-fg"
          style={{ fontFamily: 'var(--font-serif)' }}
        >
          New post
        </h2>
        <p className="mt-2 font-sans text-sm text-muted">
          Start in draft mode. Publish when it is ready.
        </p>
      </div>

      <PostEditor
        initialPost={{
          originalSlug: post.originalSlug,
          slug: post.slug,
          title: post.title,
          date: post.date,
          summary: post.summary,
          tagsInput: '',
          draft: post.draft,
          body: post.body,
        }}
        saved={saved === '1'}
      />
    </section>
  )
}
