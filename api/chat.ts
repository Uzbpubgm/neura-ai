import { readJsonBody, requirePost, serverError, type ApiRequest, type ApiResponse } from '../server/types.js'
import { database, refundCredits, reserveCredits, upsertTelegramUser } from '../server/database.js'
import { generateChatReply, generateWebResearch, streamChatReply } from '../server/openai.js'
import { verifyTelegramInitData } from '../server/telegram.js'

type HistoryItem = { role: 'user' | 'assistant'; content: string }
const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i

function sendEvent(res: ApiResponse, event: Record<string, unknown>) {
  res.write('data: ' + JSON.stringify(event) + '\n\n')
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (!requirePost(req, res)) return
  let telegramId: number | undefined
  let reservedCredits = 0
  let streamController: AbortController | undefined
  let streamReply = ''
  let streamPrompt = ''
  let streamProjectId: string | null = null
  let streamStarted = false
  let truncateFromId: number | null = null
  try {
    const body = readJsonBody(req)
    if (typeof body.initData !== 'string') return res.status(400).json({ error: 'Telegram session data is required' })
    if (typeof body.prompt !== 'string' || !body.prompt.trim() || body.prompt.length > 6000) {
      return res.status(400).json({ error: 'Message must contain 1–6000 characters' })
    }
    const rawTruncateId = body.truncateFromMessageId ?? null
    const truncateFromMessageId = rawTruncateId === null ? null :
      typeof rawTruncateId === 'number' && Number.isSafeInteger(rawTruncateId) && rawTruncateId > 0 ? rawTruncateId :
      typeof rawTruncateId === 'string' && /^[1-9][0-9]*$/.test(rawTruncateId) && Number.isSafeInteger(Number(rawTruncateId)) ? Number(rawTruncateId) : null
    if (rawTruncateId !== null && truncateFromMessageId === null) {
      return res.status(400).json({ error: 'A valid message ID is required' })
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
    if (truncateFromMessageId) {
      let targetQuery = db.from('chat_messages').select('id, created_at')
        .eq('id', truncateFromMessageId).eq('telegram_id', user.id)
      targetQuery = projectId ? targetQuery.eq('project_id', projectId) : targetQuery.is('project_id', null)
      const { data: targetMessage, error: targetError } = await targetQuery.maybeSingle()
      if (targetError) throw new Error('Message edit check failed: ' + targetError.message)
      if (!targetMessage) return res.status(404).json({ error: 'Message not found' })
      truncateFromId = Number(targetMessage.id)
    }
    const truncateHistory = async (firstNewMessageId: number) => {
      if (!truncateFromId) return
      let deleteQuery = db.from('chat_messages').delete()
        .eq('telegram_id', user.id).gte('id', truncateFromId).lt('id', firstNewMessageId)
      deleteQuery = projectId ? deleteQuery.eq('project_id', projectId) : deleteQuery.is('project_id', null)
      const { error: deleteError } = await deleteQuery
      if (deleteError) throw new Error('Could not update chat history: ' + deleteError.message)
      truncateFromId = null
    }
    if (projectId) {
      const { data: project, error: projectError } = await db.from('projects')
        .select('id').eq('id', projectId).eq('telegram_id', user.id).maybeSingle()
      if (projectError) throw new Error('Project access check failed: ' + projectError.message)
      if (!project) return res.status(404).json({ error: 'Project not found' })
    }
    const isResearch = body.mode === 'research'
    const mode = body.mode === 'coding' || body.mode === 'documents' ? body.mode : 'chat'
    if (isResearch && process.env.NEURA_WEB_RESEARCH_ENABLED !== 'true') return res.status(503).json({ error: 'WEB_RESEARCH_PAUSED' })
    const language = body.language === 'en' || body.language === 'ru' ? body.language : 'uz'
    const customInstructions = typeof body.customInstructions === 'string' ? body.customInstructions.trim().slice(0, 1000) : ''
    // Rebuild provider history from an allowlist. UI-only fields such as citations must never reach OpenAI-compatible APIs.
    const history: HistoryItem[] = Array.isArray(body.history)
      ? body.history.filter((item): item is HistoryItem =>
          !!item && typeof item === 'object' &&
          ((item as HistoryItem).role === 'user' || (item as HistoryItem).role === 'assistant') &&
          typeof (item as HistoryItem).content === 'string' &&
          (item as HistoryItem).content.length <= 6000)
        .slice(-12)
        .map(item => ({ role: item.role, content: item.content }))
      : []
    const creditCost = isResearch ? 2 : 1
    const credits = await reserveCredits(user.id, creditCost, isResearch ? 'research' : 'chat')
    reservedCredits = creditCost

    if (!isResearch && body.stream === true) {
      streamStarted = true
      streamPrompt = body.prompt.trim()
      streamProjectId = projectId
      streamController = new AbortController()
      res.status(200)
      res.setHeader('Content-Type', 'text/event-stream; charset=utf-8')
      res.setHeader('Cache-Control', 'no-cache, no-transform')
      res.setHeader('Connection', 'keep-alive')
      res.setHeader('X-Accel-Buffering', 'no')
      res.on('close', () => { if (!res.writableEnded) streamController?.abort() })
      await streamChatReply(streamPrompt, history, mode, language, streamController.signal, token => {
        streamReply += token
        if (!res.destroyed) sendEvent(res, { type: 'delta', text: token })
      }, customInstructions)
      const { data: savedMessages, error: historyError } = await db.from('chat_messages').insert([
        { telegram_id: user.id, project_id: projectId, role: 'user', content: streamPrompt, citations: [] },
        { telegram_id: user.id, project_id: projectId, role: 'assistant', content: streamReply, citations: [] },
      ]).select('id')
      if (historyError) throw new Error('Chat history save failed: ' + historyError.message)
      if (savedMessages?.length && truncateFromId) await truncateHistory(Number(savedMessages[0].id))
      if (projectId) {
        const { error: updateError } = await db.from('projects').update({ updated_at: new Date().toISOString() })
          .eq('id', projectId).eq('telegram_id', user.id)
        if (updateError) console.error('[NEURA API] Project timestamp update failed', updateError.message)
      }
      reservedCredits = 0
      sendEvent(res, { type: 'done', credits })
      res.end()
      return
    }

    const research = isResearch ? await generateWebResearch(body.prompt.trim(), history, language) : null
    const reply = research?.reply ?? await generateChatReply(body.prompt.trim(), history, mode, language, customInstructions)
    const citations = research?.citations ?? []
    const { data: savedMessages, error: historyError } = await db.from('chat_messages').insert([
      { telegram_id: user.id, project_id: projectId, role: 'user', content: body.prompt.trim(), citations: [] },
      { telegram_id: user.id, project_id: projectId, role: 'assistant', content: reply, citations },
    ]).select('id')
    if (historyError) throw new Error('Chat history save failed: ' + historyError.message)
    if (savedMessages?.length && truncateFromId) await truncateHistory(Number(savedMessages[0].id))
    if (projectId) {
      const { error: updateError } = await db.from('projects').update({ updated_at: new Date().toISOString() })
        .eq('id', projectId).eq('telegram_id', user.id)
      if (updateError) console.error('[NEURA API] Project timestamp update failed', updateError.message)
    }
    reservedCredits = 0
    return res.status(200).json({ reply, credits, citations })
  } catch (error) {
    if (streamStarted && streamController?.signal.aborted && streamReply.trim() && telegramId !== undefined) {
      try {
        const db = database()
        const { data: savedMessages, error: historyError } = await db.from('chat_messages').insert([
          { telegram_id: telegramId, project_id: streamProjectId, role: 'user', content: streamPrompt, citations: [] },
          { telegram_id: telegramId, project_id: streamProjectId, role: 'assistant', content: streamReply, citations: [] },
        ]).select('id')
        if (historyError) throw new Error('Could not save stopped response: ' + historyError.message)
        if (savedMessages?.length && truncateFromId) {
          let deleteQuery = db.from('chat_messages').delete().eq('telegram_id', telegramId)
            .gte('id', truncateFromId).lt('id', Number(savedMessages[0].id))
          deleteQuery = streamProjectId ? deleteQuery.eq('project_id', streamProjectId) : deleteQuery.is('project_id', null)
          const { error: deleteError } = await deleteQuery
          if (deleteError) throw new Error('Could not update stopped chat history: ' + deleteError.message)
          truncateFromId = null
        }
        if (streamProjectId) await db.from('projects').update({ updated_at: new Date().toISOString() })
          .eq('id', streamProjectId).eq('telegram_id', telegramId)
        reservedCredits = 0
      } catch (saveError) { console.error('[NEURA API] Stopped response history save failed', saveError) }
    }
    if (reservedCredits > 0 && telegramId !== undefined) {
      try { await refundCredits(telegramId, reservedCredits, 'ai_request_failed') }
      catch (refundError) { console.error('[NEURA API] Credit refund requires attention', refundError) }
    }
    if (res.headersSent) {
      if (!res.destroyed) {
        sendEvent(res, { type: 'error', error: 'Javobni yaratishda xatolik yuz berdi.' })
        res.end()
      }
      return
    }
    if (error instanceof Error && error.message === 'INSUFFICIENT_CREDITS') return res.status(402).json({ error: 'Kredit yetarli emas. Tarifni yangilang yoki kredit oling.' })
    if (error instanceof Error && error.message.includes('GROQ_NOT_CONFIGURED')) return res.status(503).json({ error: 'Groq AI provider is not configured yet' })
    if (error instanceof Error && error.message.includes('TAVILY_NOT_CONFIGURED')) return res.status(503).json({ error: 'Tavily search provider is not configured yet' })
    if (error instanceof Error && (error.message.includes('Telegram') || error.message.includes('Invalid'))) {
      return res.status(401).json({ error: 'Telegram session is invalid or expired. Reopen the Mini App.' })
    }
    return serverError(res, error)
  }
}
