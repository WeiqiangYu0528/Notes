import Link from 'next/link'
import { listEditablePosts } from '@/lib/post-editor'

function formatDate(dateStr: string): string {
  const parsed = new Date(dateStr)
  if (Number.isNaN(parsed.getTime())) {
    return 'No date'
  }
  return parsed.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
}

export default function WriteIndexPage() {
  const posts = listEditablePosts()

  return (
    <section className="space-y-6">
      <div>
        <h2 className="font-serif italic text-2xl text-fg mb-1">Posts</h2>
        <p className="font-sans text-sm text-muted">
          Drafts and published posts both live in <code className="font-mono text-xs bg-card border border-border/60 px-1.5 py-0.5 rounded">content/</code>.
        </p>
      </div>

      <div className="space-y-3">
        {posts.map((post, index) => (
          <Link
            key={post.slug}
            href={`/write/${post.slug}`}
            style={{ animationDelay: `${index * 60}ms` }}
            className="group block bg-bg border border-border/40 rounded-lg px-7 py-5 relative overflow-hidden transition-all duration-300 hover:-translate-y-px hover:border-border hover:shadow-lg hover:shadow-accent/10 animate-fade-up"
          >
            {/* Accent left border on hover */}
            <div className="absolute left-0 top-0 w-[3px] h-full bg-accent scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />

            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-1">
                <p className="font-sans text-xs italic text-terracotta">
                  {post.draft ? 'Draft · ' : 'Published · '}{formatDate(post.date)}
                </p>
                <h3 className="font-serif text-lg font-bold text-fg group-hover:text-accent group-hover:tracking-wide transition-all duration-200">
                  {post.title}
                </h3>
                <p className="font-sans text-sm text-muted">{post.summary}</p>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2 font-sans text-xs text-muted">
              <span>{post.slug}</span>
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-accent-wash text-accent px-2 py-0.5"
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
