import assert from 'node:assert/strict'
import test from 'node:test'
import imageHandler from '../api/image.ts'

test('image generation stays paused and never starts a provider request', async () => {
  const response = {
    statusCode: 0,
    payload: undefined as Record<string, unknown> | undefined,
    status(code: number) {
      this.statusCode = code
      return this
    },
    json(body: Record<string, unknown>) {
      this.payload = body
      return this
    },
  }

  await imageHandler({ method: 'POST' } as never, response as never)

  assert.equal(response.statusCode, 503)
  assert.equal(response.payload?.error, 'IMAGE_FEATURE_PAUSED')
})
