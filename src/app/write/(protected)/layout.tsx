import Link from 'next/link'
import { logoutAction } from '@/app/write/actions'
import { requireWriteSession } from '@/lib/write-auth'

export default async function WriteProtectedLayout({
  children,
}: {
  children: React.ReactNode
}) {
  await requireWriteSession()

  return (
    <div className="space-y-8">
      <header className="space-y-4 border-b border-border pb-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2">
            <p className="text-xs font-sans uppercase tracking-[0.24em] text-muted">
              Private writing
            </p>
            <h1
              className="text-3xl font-semibold text-fg"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              Write posts in the browser
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/write"
              className="inline-flex rounded-full border border-border px-4 py-2 text-sm font-sans text-fg transition-colors duration-150 hover:bg-card"
            >
              All posts
            </Link>
            <Link
              href="/write/new"
              className="inline-flex rounded-full bg-fg px-4 py-2 text-sm font-sans text-bg transition-opacity duration-150 hover:opacity-85"
            >
              New post
            </Link>
            <form action={logoutAction}>
              <button
                type="submit"
                className="inline-flex cursor-pointer rounded-full border border-border px-4 py-2 text-sm font-sans text-muted transition-colors duration-150 hover:text-fg"
              >
                Log out
              </button>
            </form>
          </div>
        </div>
      </header>

      {children}
    </div>
  )
}
