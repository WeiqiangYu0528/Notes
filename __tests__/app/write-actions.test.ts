import { savePostAction } from '@/app/write/actions'

const mockRedirect = jest.fn()
const mockRevalidatePath = jest.fn()
const mockRequireWriteSession = jest.fn()
const mockParseEditablePostFormData = jest.fn()
const mockValidateEditablePostInput = jest.fn()
const mockSaveEditablePost = jest.fn()

jest.mock('next/navigation', () => ({
  redirect: (...args: unknown[]) => mockRedirect(...args),
}))

jest.mock('next/cache', () => ({
  revalidatePath: (...args: unknown[]) => mockRevalidatePath(...args),
}))

jest.mock('@/lib/write-auth', () => ({
  requireWriteSession: (...args: unknown[]) => mockRequireWriteSession(...args),
}))

jest.mock('@/lib/post-editor', () => ({
  parseEditablePostFormData: (...args: unknown[]) =>
    mockParseEditablePostFormData(...args),
  saveEditablePost: (...args: unknown[]) => mockSaveEditablePost(...args),
  validateEditablePostInput: (...args: unknown[]) =>
    mockValidateEditablePostInput(...args),
}))

describe('write actions', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('lets redirect escape after a successful save', async () => {
    const redirectError = new Error('NEXT_REDIRECT')
    const validatedInput = {
      originalSlug: null,
      slug: 'writer-ui-smoke-test',
      title: 'Writer UI Smoke Test',
      date: '2026-03-28',
      summary: 'Temporary test post',
      tags: ['test'],
      draft: true,
      body: 'Hello',
    }

    mockRedirect.mockImplementation(() => {
      throw redirectError
    })
    mockRequireWriteSession.mockResolvedValue(undefined)
    mockParseEditablePostFormData.mockReturnValue({})
    mockValidateEditablePostInput.mockReturnValue({
      data: validatedInput,
      errors: {},
    })
    mockSaveEditablePost.mockReturnValue({
      slug: 'writer-ui-smoke-test',
    })

    await expect(savePostAction({ message: null, fieldErrors: {} }, new FormData()))
      .rejects.toBe(redirectError)

    expect(mockSaveEditablePost).toHaveBeenCalledWith(validatedInput)
    expect(mockRevalidatePath).toHaveBeenCalledWith('/')
    expect(mockRevalidatePath).toHaveBeenCalledWith('/tags')
    expect(mockRevalidatePath).toHaveBeenCalledWith('/write')
    expect(mockRevalidatePath).toHaveBeenCalledWith(
      '/notes/writer-ui-smoke-test'
    )
    expect(mockRedirect).toHaveBeenCalledWith(
      '/write/writer-ui-smoke-test?saved=1'
    )
  })

  it('returns a form error when saving fails', async () => {
    const saveError = new Error('Another post already uses that slug.')
    const validatedInput = {
      originalSlug: null,
      slug: 'writer-ui-smoke-test',
      title: 'Writer UI Smoke Test',
      date: '2026-03-28',
      summary: 'Temporary test post',
      tags: ['test'],
      draft: true,
      body: 'Hello',
    }

    mockRequireWriteSession.mockResolvedValue(undefined)
    mockParseEditablePostFormData.mockReturnValue({})
    mockValidateEditablePostInput.mockReturnValue({
      data: validatedInput,
      errors: {},
    })
    mockSaveEditablePost.mockImplementation(() => {
      throw saveError
    })

    await expect(
      savePostAction({ message: null, fieldErrors: {} }, new FormData())
    ).resolves.toEqual({
      message: 'Another post already uses that slug.',
      fieldErrors: {
        form: 'Another post already uses that slug.',
      },
    })

    expect(mockRedirect).not.toHaveBeenCalled()
  })
})
