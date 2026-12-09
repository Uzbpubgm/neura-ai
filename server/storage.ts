import { database } from './database.js'

const BUCKET = 'neura-media'

export async function storeMedia(
  telegramId: number,
  bytes: Buffer,
  contentType: 'image/png' | 'image/jpeg' | 'audio/mpeg',
  extension: 'png' | 'jpg' | 'mp3',
): Promise<string> {
  if (!Number.isSafeInteger(telegramId) || bytes.length === 0 || bytes.length > 15 * 1024 * 1024) {
    throw new Error('Media file is invalid or too large')
  }
  const db = database()
  const path = telegramId + '/' + crypto.randomUUID() + '.' + extension
  const { error: uploadError } = await db.storage.from(BUCKET).upload(path, bytes, {
    contentType,
    cacheControl: '3600',
    upsert: false,
  })
  if (uploadError) throw new Error('Media storage failed: ' + uploadError.message)
  const { data, error } = await db.storage.from(BUCKET).createSignedUrl(path, 60 * 60 * 24 * 7)
  if (error || !data?.signedUrl) throw new Error('Could not create a secure media link')
  return data.signedUrl
}
