import Link from 'next/link'
import { listEditablePosts } from '@/lib/post-editor'

function formatDate(dateStr: string): string {
  const parsed = new Date(dateStr)
  if (Number.isNaN(parsed.getTime())) {
    return 'No date'
  }

  return parsed.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export default function WriteIndexPage() {
  const posts = listEditablePosts()

  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2
            className="text-2xl font-semibold text-fg"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            Posts
          </h2>
          <p className="mt-2 font-sans text-sm text-muted">
            Drafts and published posts both live in <code>content/</code>.
          </p>
        </div>
      </div>

      <div className="space-y-3">
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/write/${post.slug}`}
            className="block rounded-xl border border-writer-card-border bg-writer-card px-5 py-4 shadow-[0_10px_26px_rgba(0,0,0,0.10)] transition-colors duration-150 hover:border-accent/40 hover:bg-writer-card-hover"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-1">
                <h3
                  className="text-lg font-semibold text-fg"
                  style={{ fontFamily: 'var(--font-serif)' }}
                >
                  {post.title}
                </h3>
                <p className="font-sans text-sm text-muted">{post.summary}</p>
              </div>

              <div className="text-right">
                <p className="font-sans text-xs uppercase tracking-[0.2em] text-muted">
                  {post.draft ? 'Draft' : 'Published'}
                </p>
                <p className="mt-1 font-sans text-sm text-fg">
                  {formatDate(post.date)}
                </p>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2 font-sans text-xs text-muted">
              <span>{post.slug}</span>
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-writer-chip px-2 py-1 text-accent"
                >
                  {tag}
                </span>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
