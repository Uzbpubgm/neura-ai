import { readJsonBody, requirePost, serverError, type ApiRequest, type ApiResponse } from '../server/types.js'
import { database, upsertTelegramUser } from '../server/database.js'
import { verifyTelegramInitData } from '../server/telegram.js'

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (!requirePost(req, res)) return
  try {
    const { initData } = readJsonBody(req)
    if (typeof initData !== 'string') return res.status(400).json({ error: 'Telegram session data is required' })
    const token = process.env.TELEGRAM_BOT_TOKEN2 || process.env.TELEGRAM_BOT_TOKEN
    if (!token) return res.status(503).json({ error: 'Telegram authentication is not configured' })
    const user = verifyTelegramInitData(initData, token)
    await upsertTelegramUser(user)
    const { data, error } = await database()
      .from('chat_messages')
      .select('role, content, created_at')
      .eq('telegram_id', user.id)
      .order('created_at', { ascending: false })
      .order('id', { ascending: false })
      .limit(100)
    if (error) throw new Error('Chat history unavailable: ' + error.message)
    return res.status(200).json({ messages: (data ?? []).reverse() })
  } catch (error) {
    if (error instanceof Error && (error.message.includes('Telegram') || error.message.includes('Invalid'))) {
      return res.status(401).json({ error: 'Telegram session is invalid or expired. Reopen the Mini App.' })
    }
    return serverError(res, error)
  }
}
