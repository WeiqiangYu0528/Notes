'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import type {
  LoginActionState,
  SavePostActionState,
} from '@/app/write/action-state'
import {
  createWriteSession,
  deleteWriteSession,
  isWritePasswordConfigured,
  requireWriteSession,
  verifyWritePassword,
} from '@/lib/write-auth'
import {
  parseEditablePostFormData,
  saveEditablePost,
  validateEditablePostInput,
} from '@/lib/post-editor'

function normalizeWriteRedirectPath(value: string): string {
  if (!value.startsWith('/write')) return '/write'
  return value
}

export async function loginAction(
  _previousState: LoginActionState,
  formData: FormData
): Promise<LoginActionState> {
  if (!isWritePasswordConfigured()) {
    return {
      error: 'Set WRITE_PASSWORD before using the writing interface.',
    }
  }

  const password = String(formData.get('password') ?? '')
  const next = normalizeWriteRedirectPath(String(formData.get('next') ?? '/write'))

  if (!verifyWritePassword(password)) {
    return {
      error: 'Incorrect password.',
    }
  }

  await createWriteSession()
  redirect(next)
}

export async function logoutAction(): Promise<void> {
  await deleteWriteSession()
  redirect('/write/login')
}

export async function savePostAction(
  _previousState: SavePostActionState,
  formData: FormData
): Promise<SavePostActionState> {
  await requireWriteSession()

  const rawInput = parseEditablePostFormData(formData)
  const validation = validateEditablePostInput(rawInput)

  if (!validation.data) {
    return {
      message: 'Please fix the highlighted fields.',
      fieldErrors: validation.errors,
    }
  }

  let result: ReturnType<typeof saveEditablePost>

  try {
    result = saveEditablePost(validation.data)
  } catch (error) {
    return {
      message:
        error instanceof Error ? error.message : 'Unable to save the post.',
      fieldErrors: {
        form:
          error instanceof Error ? error.message : 'Unable to save the post.',
      },
    }
  }

  revalidatePath('/')
  revalidatePath('/tags')
  revalidatePath('/write')
  revalidatePath(`/notes/${result.slug}`)

  if (
    validation.data.originalSlug &&
    validation.data.originalSlug !== validation.data.slug
  ) {
    revalidatePath(`/notes/${validation.data.originalSlug}`)
  }

  redirect(`/write/${result.slug}?saved=1`)
}
