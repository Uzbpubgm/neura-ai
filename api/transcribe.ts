import { readJsonBody, requirePost, serverError, type ApiRequest, type ApiResponse } from '../server/types.js'
import { refundCredits, reserveCredits, upsertTelegramUser } from '../server/database.js'
import { generateTranscription } from '../server/providers.js'
import { verifyTelegramInitData } from '../server/telegram.js'

const allowedTypes = new Set(['audio/webm', 'audio/ogg', 'audio/wav', 'audio/mpeg', 'audio/mp4', 'audio/aac'])

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (!requirePost(req, res)) return
  let telegramId: number | undefined
  let reserved = false
  try {
    const body = readJsonBody(req)
    if (typeof body.initData !== 'string') return res.status(400).json({ error: 'Telegram session data is required' })
    if (typeof body.audio !== 'string' || !/^[A-Za-z0-9+/]+={0,2}$/.test(body.audio)) {
      return res.status(400).json({ error: 'A base64 audio recording is required' })
    }
    const contentType = typeof body.contentType === 'string' ? body.contentType.split(';')[0].trim().toLowerCase() : ''
    if (!allowedTypes.has(contentType)) return res.status(415).json({ error: 'Unsupported audio format' })
    const audio = Buffer.from(body.audio, 'base64')
    if (audio.length < 100 || audio.length > 3 * 1024 * 1024) return res.status(413).json({ error: 'Audio must be between 100 bytes and 3 MB' })
    const token = process.env.TELEGRAM_BOT_TOKEN2 || process.env.TELEGRAM_BOT_TOKEN
    if (!token) return res.status(503).json({ error: 'Telegram authentication is not configured' })
    const user = verifyTelegramInitData(body.initData, token)
    telegramId = user.id
    await upsertTelegramUser(user)
    const credits = await reserveCredits(user.id, 1, 'transcription')
    reserved = true
    const transcript = await generateTranscription(audio, contentType)
    reserved = false
    return res.status(200).json({ transcript, credits })
  } catch (error) {
    if (reserved && telegramId !== undefined) {
      try { await refundCredits(telegramId, 1, 'transcription_failed') } catch (refundError) {
        console.error('[NEURA API] Transcription credit refund requires attention', refundError)
      }
    }
    if (error instanceof Error && error.message === 'INSUFFICIENT_CREDITS') {
      return res.status(402).json({ error: 'Kredit yetarli emas. Transkripsiya uchun 1 kredit kerak.' })
    }
    if (error instanceof Error && error.message.includes('DEEPGRAM_NOT_CONFIGURED')) {
      return res.status(503).json({ error: 'Deepgram transcription provider is not configured yet' })
    }
    if (error instanceof Error && (error.message.includes('Telegram') || error.message.includes('Invalid'))) {
      return res.status(401).json({ error: 'Telegram session is invalid or expired. Reopen the Mini App.' })
    }
    return serverError(res, error)
  }
}
