import { readJsonBody, requirePost, serverError, type ApiRequest, type ApiResponse } from '../server/types.js'
import { database, upsertTelegramUser } from '../server/database.js'
import { verifyTelegramInitData } from '../server/telegram.js'

const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (!requirePost(req, res)) return
  try {
    const { initData, projectId = null, action = 'read' } = readJsonBody(req)
    if (typeof initData !== 'string') return res.status(400).json({ error: 'Telegram session data is required' })
    if (projectId !== null && (typeof projectId !== 'string' || !uuidPattern.test(projectId))) {
      return res.status(400).json({ error: 'A valid project ID is required' })
    }
    const token = process.env.TELEGRAM_BOT_TOKEN2 || process.env.TELEGRAM_BOT_TOKEN
    if (!token) return res.status(503).json({ error: 'Telegram authentication is not configured' })
    const user = verifyTelegramInitData(initData, token)
    await upsertTelegramUser(user)
    const db = database()
    if (projectId) {
      const { data: project, error: projectError } = await db.from('projects')
        .select('id').eq('id', projectId).eq('telegram_id', user.id).maybeSingle()
      if (projectError) throw new Error('Project access check failed: ' + projectError.message)
      if (!project) return res.status(404).json({ error: 'Project not found' })
    }
    if (action === 'clear') {
      let deleteQuery = db.from('chat_messages').delete().eq('telegram_id', user.id)
      deleteQuery = projectId ? deleteQuery.eq('project_id', projectId) : deleteQuery.is('project_id', null)
      const { data: deletedRows, error: deleteError } = await deleteQuery.select('id')
      if (deleteError) throw new Error('Chat history could not be cleared: ' + deleteError.message)
      return res.status(200).json({ deleted: deletedRows?.length ?? 0 })
    }
    if (action !== 'read') return res.status(400).json({ error: 'Invalid history action' })
    let query = db.from('chat_messages')
      .select('id, role, content, citations, created_at')
      .eq('telegram_id', user.id)
    query = projectId ? query.eq('project_id', projectId) : query.is('project_id', null)
    const { data, error } = await query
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
