import { readJsonBody, requirePost, serverError, type ApiRequest, type ApiResponse } from '../server/types.js'
import { refundCredits, reserveCredits, upsertTelegramUser } from '../server/database.js'
import { generateSpeech } from '../server/providers.js'
import { storeMedia } from '../server/storage.js'
import { verifyTelegramInitData } from '../server/telegram.js'

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (!requirePost(req, res)) return
  let telegramId: number | undefined
  let reserved = false
  try {
    const body = readJsonBody(req)
    if (typeof body.initData !== 'string') return res.status(400).json({ error: 'Telegram session data is required' })
    if (typeof body.text !== 'string' || !body.text.trim() || body.text.length > 3000) {
      return res.status(400).json({ error: 'Text must contain 1–3000 characters' })
    }
    const token = process.env.TELEGRAM_BOT_TOKEN2 || process.env.TELEGRAM_BOT_TOKEN
    if (!token) return res.status(503).json({ error: 'Telegram authentication is not configured' })
    const user = verifyTelegramInitData(body.initData, token)
    telegramId = user.id
    await upsertTelegramUser(user)
    const credits = await reserveCredits(user.id, 2, 'voice')
    reserved = true
    const audio = await generateSpeech(body.text.trim())
    const url = await storeMedia(user.id, Buffer.from(audio, 'base64'), 'audio/mpeg', 'mp3')
    return res.status(200).json({ audio: url, credits })
  } catch (error) {
    if (reserved && telegramId !== undefined) {
      try { await refundCredits(telegramId, 2, 'voice_failed') } catch (refundError) {
        console.error('[NEURA API] Credit refund requires attention', refundError)
      }
    }
    if (error instanceof Error && error.message === 'INSUFFICIENT_CREDITS') {
      return res.status(402).json({ error: 'Kredit yetarli emas. Ovoz yaratish uchun 2 kredit kerak.' })
    }
    if (error instanceof Error && error.message === 'ELEVENLABS_NOT_CONFIGURED') {
      return res.status(503).json({ error: 'ElevenLabs API key is not configured yet' })
    }
    if (error instanceof Error && error.message === 'ELEVENLABS_VOICE_ID_NOT_CONFIGURED') {
      return res.status(503).json({ error: 'Selected voice is not configured yet. Set ELEVENLABS_VOICE_ID in Vercel.' })
    }
    if (error instanceof Error && (error.message.includes('Telegram') || error.message.includes('Invalid'))) {
      return res.status(401).json({ error: 'Telegram session is invalid or expired. Reopen the Mini App.' })
    }
    return serverError(res, error)
  }
}
