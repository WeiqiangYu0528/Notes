import { notFound } from 'next/navigation'
import { PostEditor } from '@/components/write/PostEditor'
import { getEditablePostBySlug, tagsToInput } from '@/lib/post-editor'

interface WriteEditPostPageProps {
  params: Promise<{ slug: string }>
  searchParams: Promise<{ saved?: string }>
}

export default async function WriteEditPostPage({
  params,
  searchParams,
}: WriteEditPostPageProps) {
  const { slug } = await params
  const { saved } = await searchParams
  const post = getEditablePostBySlug(slug)

  if (!post) {
    notFound()
  }

  return (
    <section className="space-y-4">
      <div>
        <h2
          className="text-2xl font-semibold text-fg"
          style={{ fontFamily: 'var(--font-serif)' }}
        >
          Edit post
        </h2>
        <p className="mt-2 font-sans text-sm text-muted">
          Changes save directly back into the markdown file for this post.
        </p>
      </div>

      <PostEditor
        initialPost={{
          originalSlug: post.originalSlug,
          slug: post.slug,
          title: post.title,
          date: post.date,
          summary: post.summary,
          tagsInput: tagsToInput(post.tags),
          draft: post.draft,
          body: post.body,
        }}
        saved={saved === '1'}
      />
    </section>
  )
}
