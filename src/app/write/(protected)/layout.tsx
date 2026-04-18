import Link from 'next/link'
import { Feather } from 'lucide-react'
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
      <header className="border-b border-border/50 pb-6">
        <div className="text-center mb-5">
          <div className="ornament mb-3 animate-pulse-glow">✦</div>
          <p className="font-sans text-xs tracking-[0.25em] uppercase text-muted mb-2 animate-fade-up" style={{ animationDelay: '100ms' }}>
            Private writing
          </p>
          <h1 className="font-serif italic text-3xl text-fg animate-fade-up flex items-center justify-center gap-2" style={{ animationDelay: '200ms' }}>
            <Feather size={18} className="text-accent shrink-0" />
            The Writer&apos;s Desk
          </h1>
          <div className="brush-divider w-24 mx-auto mt-4 animate-line-grow origin-center" style={{ animationDelay: '300ms' }} />
        </div>

        <div className="flex justify-center gap-3 animate-fade-in" style={{ animationDelay: '400ms' }}>
          <Link
            href="/write"
            className="inline-flex rounded-full border border-border px-4 py-1.5 text-sm font-sans text-muted transition-all duration-200 hover:text-fg hover:border-fg/30"
          >
            All posts
          </Link>
          <Link
            href="/write/new"
            className="inline-flex rounded-full bg-accent px-4 py-1.5 text-sm font-sans text-white transition-opacity duration-150 hover:opacity-85"
          >
            New post
          </Link>
          <form action={logoutAction}>
            <button
              type="submit"
              className="inline-flex cursor-pointer rounded-full border border-border px-4 py-1.5 text-sm font-sans text-muted transition-all duration-200 hover:text-fg hover:border-fg/30"
            >
              Log out
            </button>
          </form>
        </div>
      </header>

      {children}
    </div>
  )
}
