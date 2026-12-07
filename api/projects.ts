import { readJsonBody, requirePost, serverError, type ApiRequest, type ApiResponse } from '../server/types.js'
import { database, upsertTelegramUser } from '../server/database.js'
import { verifyTelegramInitData } from '../server/telegram.js'

const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (!requirePost(req, res)) return
  try {
    const body = readJsonBody(req)
    if (typeof body.initData !== 'string') return res.status(400).json({ error: 'Telegram session data is required' })
    const token = process.env.TELEGRAM_BOT_TOKEN2 || process.env.TELEGRAM_BOT_TOKEN
    if (!token) return res.status(503).json({ error: 'Telegram authentication is not configured' })
    const user = verifyTelegramInitData(body.initData, token)
    await upsertTelegramUser(user)
    const db = database()
    const action = body.action

    if (action === 'list') {
      const { data, error } = await db.from('projects')
        .select('id, name, created_at, updated_at')
        .eq('telegram_id', user.id)
        .order('updated_at', { ascending: false })
        .limit(50)
      if (error) throw new Error('Projects unavailable: ' + error.message)
      return res.status(200).json({ projects: data ?? [] })
    }

    if (action === 'create') {
      const name = typeof body.name === 'string' ? body.name.trim() : ''
      if (!name || name.length > 60) return res.status(400).json({ error: 'Project name must contain 1–60 characters' })
      const { count, error: countError } = await db.from('projects')
        .select('id', { count: 'exact', head: true })
        .eq('telegram_id', user.id)
      if (countError) throw new Error('Project limit check failed: ' + countError.message)
      if ((count ?? 0) >= 50) return res.status(409).json({ error: 'A maximum of 50 projects is allowed' })
      const { data, error } = await db.from('projects')
        .insert({ telegram_id: user.id, name })
        .select('id, name, created_at, updated_at')
        .single()
      if (error) throw new Error('Project could not be created: ' + error.message)
      return res.status(201).json({ project: data })
    }

    if (action === 'rename' || action === 'delete') {
      if (typeof body.projectId !== 'string' || !uuidPattern.test(body.projectId)) {
        return res.status(400).json({ error: 'A valid project ID is required' })
      }
      if (action === 'rename') {
        const name = typeof body.name === 'string' ? body.name.trim() : ''
        if (!name || name.length > 60) return res.status(400).json({ error: 'Project name must contain 1–60 characters' })
        const { data, error } = await db.from('projects')
          .update({ name, updated_at: new Date().toISOString() })
          .eq('id', body.projectId)
          .eq('telegram_id', user.id)
          .select('id, name, created_at, updated_at')
          .maybeSingle()
        if (error) throw new Error('Project could not be renamed: ' + error.message)
        if (!data) return res.status(404).json({ error: 'Project not found' })
        return res.status(200).json({ project: data })
      }
      const { data, error } = await db.from('projects')
        .delete()
        .eq('id', body.projectId)
        .eq('telegram_id', user.id)
        .select('id')
        .maybeSingle()
      if (error) throw new Error('Project could not be deleted: ' + error.message)
      if (!data) return res.status(404).json({ error: 'Project not found' })
      return res.status(200).json({ deleted: true })
    }

    return res.status(400).json({ error: 'Unknown project action' })
  } catch (error) {
    if (error instanceof Error && (error.message.includes('Telegram') || error.message.includes('Invalid'))) {
      return res.status(401).json({ error: 'Telegram session is invalid or expired. Reopen the Mini App.' })
    }
    return serverError(res, error)
  }
}
