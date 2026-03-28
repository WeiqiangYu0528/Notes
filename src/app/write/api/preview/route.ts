import { normalizeTagsInput } from '@/lib/post-editor'
import { isWriteAuthenticated } from '@/lib/write-auth'
import { renderNotePreviewHtml } from '@/lib/write-preview'

interface PreviewRequestBody {
  title?: string
  date?: string
  tagsInput?: string
  content?: string
}

export async function POST(request: Request): Promise<Response> {
  if (!(await isWriteAuthenticated())) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const body = (await request.json()) as PreviewRequestBody
    const html = await renderNotePreviewHtml({
      title: body.title ?? '',
      date: body.date ?? '',
      tags: normalizeTagsInput(body.tagsInput ?? ''),
      content: body.content ?? '',
    })

    return Response.json({ html })
  } catch {
    return Response.json(
      { error: 'Unable to render preview.' },
      { status: 400 }
    )
  }
}
