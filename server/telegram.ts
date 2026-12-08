import { createHmac, timingSafeEqual } from 'node:crypto'

export type TelegramUser = {
  id: number
  first_name: string
  last_name?: string
  username?: string
  language_code?: string
}

export function verifyTelegramInitData(initData: string, botToken: string): TelegramUser {
  if (!initData || initData.length > 12000) throw new Error('Invalid Telegram initData')
  const params = new URLSearchParams(initData)
  const receivedHash = params.get('hash')
  const authDate = Number(params.get('auth_date'))
  if (!receivedHash || !/^[a-f0-9]{64}$/i.test(receivedHash)) throw new Error('Invalid Telegram signature')
  if (!Number.isFinite(authDate)) throw new Error('Missing Telegram auth date')

  const now = Math.floor(Date.now() / 1000)
  if (authDate > now + 60 || now - authDate > 86400) throw new Error('Telegram session expired')

  params.delete('hash')
  params.delete('signature')
  const dataCheckString = [...params.entries()]
    .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
    .map(([key, value]) => key + '=' + value)
    .join('\n')

  const secretKey = createHmac('sha256', 'WebAppData').update(botToken).digest()
  const expectedHash = createHmac('sha256', secretKey).update(dataCheckString).digest()
  const actualHash = Buffer.from(receivedHash, 'hex')
  if (actualHash.length !== expectedHash.length || !timingSafeEqual(actualHash, expectedHash)) {
    throw new Error('Telegram signature verification failed')
  }

  const rawUser = params.get('user')
  if (!rawUser) throw new Error('Telegram user data missing')
  let user: unknown
  try { user = JSON.parse(rawUser) } catch { throw new Error('Invalid Telegram user data') }
  if (!user || typeof user !== 'object' || !('id' in user) || !Number.isSafeInteger(Number(user.id))) {
    throw new Error('Invalid Telegram user')
  }
  const candidate = user as Record<string, unknown>
  return {
    id: Number(candidate.id),
    first_name: typeof candidate.first_name === 'string' ? candidate.first_name.slice(0, 80) : 'Telegram user',
    ...(typeof candidate.last_name === 'string' ? { last_name: candidate.last_name.slice(0, 80) } : {}),
    ...(typeof candidate.username === 'string' ? { username: candidate.username.slice(0, 64) } : {}),
    ...(typeof candidate.language_code === 'string' ? { language_code: candidate.language_code.slice(0, 16) } : {}),
  }
}
