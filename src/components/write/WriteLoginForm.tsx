'use client'

import { useActionState } from 'react'
import { initialLoginActionState } from '@/app/write/action-state'
import {
  loginAction,
} from '@/app/write/actions'

export function WriteLoginForm({ next }: { next: string }) {
  const [state, formAction, pending] = useActionState(
    loginAction,
    initialLoginActionState
  )

  return (
    <form action={formAction} className="space-y-4">
      <input type="hidden" name="next" value={next} />

      <div className="space-y-2">
        <label htmlFor="password" className="block text-sm font-sans text-fg">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          className="w-full rounded-lg border border-border bg-card px-4 py-3 font-sans text-sm text-fg outline-none transition-colors duration-150 placeholder:text-muted focus:border-accent"
        />
      </div>

      {state.error && (
        <p className="rounded-lg border border-danger-border bg-danger-bg px-3 py-2 text-sm font-sans text-danger">
          {state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="inline-flex cursor-pointer items-center rounded-full bg-fg px-4 py-2 text-sm font-sans text-bg transition-opacity duration-150 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {pending ? 'Unlocking…' : 'Unlock writer'}
      </button>
    </form>
  )
}
