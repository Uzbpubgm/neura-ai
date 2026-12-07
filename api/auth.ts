import { readJsonBody, requirePost, serverError, type ApiRequest, type ApiResponse } from '../server/types.js'
import { upsertTelegramUser } from '../server/database.js'
import { verifyTelegramInitData } from '../server/telegram.js'

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (!requirePost(req, res)) return
  try {
    const { initData } = readJsonBody(req)
    if (typeof initData !== 'string') return res.status(400).json({ error: 'Telegram session data is required' })
    const token = process.env.TELEGRAM_BOT_TOKEN2 || process.env.TELEGRAM_BOT_TOKEN
    if (!token) return res.status(503).json({ error: 'Telegram authentication is not configured' })
    const user = verifyTelegramInitData(initData, token)
    const profile = await upsertTelegramUser(user)
    return res.status(200).json({ user: profile })
  } catch (error) {
    if (error instanceof Error && (error.message.includes('Telegram') || error.message.includes('Invalid'))) {
      return res.status(401).json({ error: 'Telegram session is invalid or expired. Reopen the Mini App.' })
    }
    return serverError(res, error)
  }
}
