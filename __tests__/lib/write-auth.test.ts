import {
  createWriteSessionToken,
  isWritePasswordConfigured,
  verifyWritePassword,
  verifyWriteSessionToken,
} from '@/lib/write-auth'

describe('write auth helpers', () => {
  const originalPassword = process.env.WRITE_PASSWORD

  afterEach(() => {
    process.env.WRITE_PASSWORD = originalPassword
  })

  it('detects whether the writer is configured', () => {
    delete process.env.WRITE_PASSWORD
    expect(isWritePasswordConfigured()).toBe(false)

    process.env.WRITE_PASSWORD = 'secret'
    expect(isWritePasswordConfigured()).toBe(true)
  })

  it('verifies the configured password', () => {
    process.env.WRITE_PASSWORD = 'secret'

    expect(verifyWritePassword('secret')).toBe(true)
    expect(verifyWritePassword('not-secret')).toBe(false)
  })

  it('accepts valid signed session tokens and rejects expired ones', () => {
    const secret = 'session-secret'
    const now = Date.UTC(2026, 2, 28)
    const token = createWriteSessionToken(secret, now)

    expect(verifyWriteSessionToken(token, secret, now)).toEqual({
      scope: 'writer',
      exp: now + 7 * 24 * 60 * 60 * 1000,
    })
    expect(
      verifyWriteSessionToken(token, secret, now + 8 * 24 * 60 * 60 * 1000)
    ).toBeNull()
  })

  it('rejects tampered session tokens', () => {
    const secret = 'session-secret'
    const token = createWriteSessionToken(secret, Date.UTC(2026, 2, 28))
    const [payload, signature] = token.split('.')
    const tampered = `${payload}.tampered${signature}`

    expect(verifyWriteSessionToken(tampered, secret)).toBeNull()
  })
})
