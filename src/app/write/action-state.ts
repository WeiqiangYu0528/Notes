export interface LoginActionState {
  error: string | null
}

export interface SavePostActionState {
  message: string | null
  fieldErrors: Partial<Record<'title' | 'slug' | 'date' | 'summary' | 'body' | 'form', string>>
}

export const initialLoginActionState: LoginActionState = {
  error: null,
}

export const initialSavePostActionState: SavePostActionState = {
  message: null,
  fieldErrors: {},
}
