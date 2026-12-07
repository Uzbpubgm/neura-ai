import { readJsonBody, requirePost, serverError, type ApiRequest, type ApiResponse } from '../server/types.js'
import { database, refundCredits, reserveCredits, upsertTelegramUser } from '../server/database.js'
import { generateChatReply } from '../server/openai.js'
import { verifyTelegramInitData } from '../server/telegram.js'

type HistoryItem = { role: 'user' | 'assistant'; content: string }
const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (!requirePost(req, res)) return
  let telegramId: number | undefined
  let reserved = false
  try {
    const body = readJsonBody(req)
    if (typeof body.initData !== 'string') return res.status(400).json({ error: 'Telegram session data is required' })
    if (typeof body.prompt !== 'string' || !body.prompt.trim() || body.prompt.length > 6000) {
      return res.status(400).json({ error: 'Message must contain 1–6000 characters' })
    }
    const projectId = body.projectId ?? null
    if (projectId !== null && (typeof projectId !== 'string' || !uuidPattern.test(projectId))) {
      return res.status(400).json({ error: 'A valid project ID is required' })
    }
    const token = process.env.TELEGRAM_BOT_TOKEN2 || process.env.TELEGRAM_BOT_TOKEN
    if (!token) return res.status(503).json({ error: 'Telegram authentication is not configured' })
    const user = verifyTelegramInitData(body.initData, token)
    telegramId = user.id
    await upsertTelegramUser(user)
    const db = database()
    if (projectId) {
      const { data: project, error: projectError } = await db.from('projects')
        .select('id').eq('id', projectId).eq('telegram_id', user.id).maybeSingle()
      if (projectError) throw new Error('Project access check failed: ' + projectError.message)
      if (!project) return res.status(404).json({ error: 'Project not found' })
    }
    const mode = body.mode === 'coding' || body.mode === 'documents' ? body.mode : 'chat'
    const history = Array.isArray(body.history)
      ? body.history.filter((item): item is HistoryItem =>
          !!item && typeof item === 'object' &&
          ((item as HistoryItem).role === 'user' || (item as HistoryItem).role === 'assistant') &&
          typeof (item as HistoryItem).content === 'string' &&
          (item as HistoryItem).content.length <= 6000).slice(-12)
      : []
    const credits = await reserveCredits(user.id, 1, 'chat')
    reserved = true
    const reply = await generateChatReply(body.prompt.trim(), history, mode)
    const { error: historyError } = await db.from('chat_messages').insert([
      { telegram_id: user.id, project_id: projectId, role: 'user', content: body.prompt.trim() },
      { telegram_id: user.id, project_id: projectId, role: 'assistant', content: reply },
    ])
    if (historyError) console.error('[NEURA API] Chat history save failed', historyError.message)
    if (projectId) {
      const { error: updateError } = await db.from('projects')
        .update({ updated_at: new Date().toISOString() }).eq('id', projectId).eq('telegram_id', user.id)
      if (updateError) console.error('[NEURA API] Project timestamp update failed', updateError.message)
    }
    return res.status(200).json({ reply, credits })
  } catch (error) {
    if (reserved && telegramId !== undefined) {
      try { await refundCredits(telegramId, 1, 'chat_failed') } catch (refundError) {
        console.error('[NEURA API] Credit refund requires attention', refundError)
      }
    }
    if (error instanceof Error && error.message === 'INSUFFICIENT_CREDITS') {
      return res.status(402).json({ error: 'Kredit yetarli emas. Tarifni yangilang yoki kredit oling.' })
    }
    if (error instanceof Error && error.message.includes('OPENAI_NOT_CONFIGURED')) {
      return res.status(503).json({ error: 'AI provider is not configured yet' })
    }
    if (error instanceof Error && (error.message.includes('Telegram') || error.message.includes('Invalid'))) {
      return res.status(401).json({ error: 'Telegram session is invalid or expired. Reopen the Mini App.' })
    }
    return serverError(res, error)
  }
}
