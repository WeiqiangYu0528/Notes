import 'server-only'

import crypto from 'crypto'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

const WRITE_SESSION_COOKIE = 'write_session'
const WRITE_SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000

interface WriteSessionPayload {
  scope: 'writer'
  exp: number
}

function getWritePassword(): string {
  return process.env.WRITE_PASSWORD ?? ''
}

function getWriteSessionSecret(): string {
  return process.env.WRITE_SESSION_SECRET ?? getWritePassword()
}

function safeCompare(left: string, right: string): boolean {
  const leftBuffer = Buffer.from(left)
  const rightBuffer = Buffer.from(right)

  if (leftBuffer.length !== rightBuffer.length) {
    return false
  }

  return crypto.timingSafeEqual(leftBuffer, rightBuffer)
}

function signValue(value: string, secret: string): string {
  return crypto.createHmac('sha256', secret).update(value).digest('base64url')
}

export function createWriteSessionToken(
  secret: string,
  now = Date.now()
): string {
  const payload: WriteSessionPayload = {
    scope: 'writer',
    exp: now + WRITE_SESSION_TTL_MS,
  }
  const encodedPayload = Buffer.from(JSON.stringify(payload)).toString('base64url')
  const signature = signValue(encodedPayload, secret)

  return `${encodedPayload}.${signature}`
}

export function verifyWriteSessionToken(
  token: string | undefined,
  secret: string,
  now = Date.now()
): WriteSessionPayload | null {
  if (!token) return null

  const [encodedPayload, signature] = token.split('.')
  if (!encodedPayload || !signature) return null

  const expectedSignature = signValue(encodedPayload, secret)
  if (!safeCompare(signature, expectedSignature)) return null

  try {
    const payload = JSON.parse(
      Buffer.from(encodedPayload, 'base64url').toString('utf8')
    ) as WriteSessionPayload

    if (payload.scope !== 'writer') return null
    if (payload.exp <= now) return null

    return payload
  } catch {
    return null
  }
}

export function verifyWritePassword(password: string): boolean {
  const configuredPassword = getWritePassword()
  if (!configuredPassword) return false

  return safeCompare(password, configuredPassword)
}

export function isWritePasswordConfigured(): boolean {
  return getWritePassword().length > 0
}

export async function createWriteSession(): Promise<void> {
  const secret = getWriteSessionSecret()
  const token = createWriteSessionToken(secret)
  const cookieStore = await cookies()

  cookieStore.set(WRITE_SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: Math.floor(WRITE_SESSION_TTL_MS / 1000),
  })
}

export async function deleteWriteSession(): Promise<void> {
  const cookieStore = await cookies()
  cookieStore.delete(WRITE_SESSION_COOKIE)
}

export async function getWriteSession(): Promise<WriteSessionPayload | null> {
  const secret = getWriteSessionSecret()
  if (!secret) return null

  const cookieStore = await cookies()
  const token = cookieStore.get(WRITE_SESSION_COOKIE)?.value

  return verifyWriteSessionToken(token, secret)
}

export async function isWriteAuthenticated(): Promise<boolean> {
  return (await getWriteSession()) !== null
}

export async function requireWriteSession(): Promise<void> {
  if (!(await isWriteAuthenticated())) {
    redirect('/write/login')
  }
}
