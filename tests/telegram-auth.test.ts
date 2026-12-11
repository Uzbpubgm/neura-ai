import { createHmac } from 'node:crypto'
import test from 'node:test'
import assert from 'node:assert/strict'
import { verifyTelegramInitData } from '../server/telegram.ts'

const token = 'unit-test-token-never-used-for-a-real-bot'

function signedInitData(user: unknown, authDate = Math.floor(Date.now() / 1000)) {
  const params = new URLSearchParams({
    auth_date: String(authDate),
    query_id: 'AAE-test-query',
    user: JSON.stringify(user),
  })
  const dataCheckString = [...params.entries()]
    .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
    .map(([key, value]) => key + '=' + value)
    .join('\n')
  const secretKey = createHmac('sha256', 'WebAppData').update(token).digest()
  const hash = createHmac('sha256', secretKey).update(dataCheckString).digest('hex')
  params.set('hash', hash)
  return params.toString()
}

test('accepts valid signed Telegram initData and normalizes the user', () => {
  const initData = signedInitData({
    id: 123456789,
    first_name: 'Test User',
    username: 'test_user',
    language_code: 'uz',
  })

  assert.deepEqual(verifyTelegramInitData(initData, token), {
    id: 123456789,
    first_name: 'Test User',
    username: 'test_user',
    language_code: 'uz',
  })
})

test('rejects modified initData', () => {
  const initData = signedInitData({ id: 123456789, first_name: 'Test' })
    .replace('AAE-test-query', 'AAE-modified-query')

  assert.throws(() => verifyTelegramInitData(initData, token), /signature verification failed/)
})

test('rejects expired Telegram sessions', () => {
  const expired = signedInitData({ id: 123456789 }, Math.floor(Date.now() / 1000) - 86401)
  assert.throws(() => verifyTelegramInitData(expired, token), /session expired/)
})

test('rejects timestamps too far in the future', () => {
  const future = signedInitData({ id: 123456789 }, Math.floor(Date.now() / 1000) + 61)
  assert.throws(() => verifyTelegramInitData(future, token), /session expired/)
})

test('rejects missing or malformed signatures', () => {
  assert.throws(() => verifyTelegramInitData('auth_date=123', token), /Invalid Telegram signature/)
  assert.throws(() => verifyTelegramInitData('hash=not-a-hash&auth_date=123', token), /Invalid Telegram signature/)
})

test('rejects invalid user JSON even when the payload is correctly signed', () => {
  const params = new URLSearchParams({
    auth_date: String(Math.floor(Date.now() / 1000)),
    user: '{invalid-json',
  })
  const dataCheckString = [...params.entries()]
    .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
    .map(([key, value]) => key + '=' + value)
    .join('\n')
  const secretKey = createHmac('sha256', 'WebAppData').update(token).digest()
  params.set('hash', createHmac('sha256', secretKey).update(dataCheckString).digest('hex'))

  assert.throws(() => verifyTelegramInitData(params.toString(), token), /Invalid Telegram user data/)
})
