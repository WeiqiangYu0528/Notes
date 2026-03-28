import Link from 'next/link'
import { redirect } from 'next/navigation'
import { WriteLoginForm } from '@/components/write/WriteLoginForm'
import {
  isWriteAuthenticated,
  isWritePasswordConfigured,
} from '@/lib/write-auth'

interface WriteLoginPageProps {
  searchParams: Promise<{ next?: string }>
}

export default async function WriteLoginPage({
  searchParams,
}: WriteLoginPageProps) {
  if (await isWriteAuthenticated()) {
    redirect('/write')
  }

  const { next } = await searchParams

  return (
    <section className="mx-auto max-w-xl space-y-6">
      <div className="space-y-3">
        <p className="text-xs font-sans uppercase tracking-[0.24em] text-muted">
          Private writing
        </p>
        <h1
          className="text-3xl font-semibold text-fg"
          style={{ fontFamily: 'var(--font-serif)' }}
        >
          Unlock the writer
        </h1>
        <p className="font-sans text-sm leading-7 text-muted">
          This area is private and writes directly to the markdown files in{' '}
          <code className="rounded bg-card px-1.5 py-0.5">content/</code>.
        </p>
      </div>

      {isWritePasswordConfigured() ? (
        <WriteLoginForm next={next ?? '/write'} />
      ) : (
        <div className="rounded-xl border border-border bg-card px-5 py-4">
          <p className="font-sans text-sm leading-7 text-fg">
            The writing interface is disabled because{' '}
            <code className="rounded bg-card px-1.5 py-0.5">
              WRITE_PASSWORD
            </code>{' '}
            is not configured.
          </p>
        </div>
      )}

      <Link
        href="/"
        className="inline-flex text-sm font-sans text-muted transition-colors duration-150 hover:text-fg"
      >
        Back to notes
      </Link>
    </section>
  )
}
