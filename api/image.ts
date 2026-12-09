import { readJsonBody, requirePost, serverError, type ApiRequest, type ApiResponse } from '../server/types.js'
import { refundCredits, reserveCredits, upsertTelegramUser } from '../server/database.js'
import { generateImage } from '../server/openai.js'
import { storeMedia } from '../server/storage.js'
import { verifyTelegramInitData } from '../server/telegram.js'

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (!requirePost(req, res)) return
  let telegramId: number | undefined
  let reserved = false
  try {
    const body = readJsonBody(req)
    if (typeof body.initData !== 'string') return res.status(400).json({ error: 'Telegram session data is required' })
    if (typeof body.prompt !== 'string' || !body.prompt.trim() || body.prompt.length > 1500) {
      return res.status(400).json({ error: 'Image prompt must contain 1–1500 characters' })
    }
    if (process.env.NEURA_IMAGE_GENERATION_ENABLED !== 'true') return res.status(503).json({ error: 'IMAGE_GENERATION_PAUSED' })
    const size = body.size === '1024x1536' || body.size === '1536x1024' ? body.size : '1024x1024'
    const style = body.style === 'photo' || body.style === '3d' || body.style === 'anime' || body.style === 'illustration' ? body.style : 'auto'
    const styleInstructions: Record<string, string> = { photo: 'photorealistic photography, natural lighting and realistic textures', '3d': 'polished 3D render with detailed materials and cinematic lighting', anime: 'high-quality anime illustration with expressive but age-appropriate character design', illustration: 'clean editorial illustration with refined shapes and balanced composition' }
    const finalPrompt = body.prompt.trim() + (style === 'auto' ? '' : '\nVisual style: ' + styleInstructions[style] + '.')
    const token = process.env.TELEGRAM_BOT_TOKEN2 || process.env.TELEGRAM_BOT_TOKEN
    if (!token) return res.status(503).json({ error: 'Telegram authentication is not configured' })
    const user = verifyTelegramInitData(body.initData, token)
    telegramId = user.id
    await upsertTelegramUser(user)
    const credits = await reserveCredits(user.id, 5, 'image')
    reserved = true
    const image = await generateImage(finalPrompt, size)
    const url = await storeMedia(user.id, Buffer.from(image.base64, 'base64'), image.contentType, image.extension)
    return res.status(200).json({ image: url, credits })
  } catch (error) {
    if (reserved && telegramId !== undefined) {
      try { await refundCredits(telegramId, 5, 'image_failed') } catch (refundError) {
        console.error('[NEURA API] Credit refund requires attention', refundError)
      }
    }
    if (error instanceof Error && error.message === 'INSUFFICIENT_CREDITS') {
      return res.status(402).json({ error: 'Kredit yetarli emas. Rasm yaratish uchun 5 kredit kerak.' })
    }
    if (error instanceof Error && error.message.includes('CLOUDFLARE_IMAGE_NOT_CONFIGURED')) {
      return res.status(503).json({ error: 'Cloudflare Workers AI image provider is not configured yet' })
    }
    if (error instanceof Error && /exhausted balance|user is locked/i.test(error.message)) {
      return res.status(503).json({ error: 'IMAGE_PROVIDER_BALANCE_EMPTY' })
    }
    if (error instanceof Error && (error.message.includes('Telegram') || error.message.includes('Invalid'))) {
      return res.status(401).json({ error: 'Telegram session is invalid or expired. Reopen the Mini App.' })
    }
    return serverError(res, error)
  }
}
