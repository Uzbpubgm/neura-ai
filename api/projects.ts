import { readJsonBody, requirePost, serverError, type ApiRequest, type ApiResponse } from '../server/types.js'
import { database, upsertTelegramUser } from '../server/database.js'
import { verifyTelegramInitData } from '../server/telegram.js'

const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
const basicFields = 'id, name, created_at, updated_at'
const managedFields = basicFields + ', is_pinned, is_archived'

function isMissingManagementColumns(error: { code?: string; message?: string } | null) {
  if (!error) return false
  return error.code === '42703' || error.code === 'PGRST204' ||
    /is_pinned|is_archived|schema cache/i.test(error.message ?? '')
}

function migrationRequired(res: ApiResponse) {
  return res.status(409).json({ error: 'Project management migration is required before pinning or archiving projects.' })
}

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
      const result = await db.from('projects').select(managedFields)
        .eq('telegram_id', user.id).order('is_pinned', { ascending: false })
        .order('updated_at', { ascending: false }).limit(50)
      if (isMissingManagementColumns(result.error)) {
        const fallback = await db.from('projects').select(basicFields)
          .eq('telegram_id', user.id).order('updated_at', { ascending: false }).limit(50)
        if (fallback.error) throw new Error('Projects unavailable: ' + fallback.error.message)
        return res.status(200).json({ projects: (fallback.data ?? []).map(project => ({ ...project, is_pinned: false, is_archived: false })) })
      }
      if (result.error) throw new Error('Projects unavailable: ' + result.error.message)
      return res.status(200).json({ projects: result.data ?? [] })
    }

    if (action === 'create') {
      const name = typeof body.name === 'string' ? body.name.trim() : ''
      if (!name || name.length > 60) return res.status(400).json({ error: 'Project name must contain 1–60 characters' })
      const { count, error: countError } = await db.from('projects')
        .select('id', { count: 'exact', head: true }).eq('telegram_id', user.id)
      if (countError) throw new Error('Project limit check failed: ' + countError.message)
      if ((count ?? 0) >= 50) return res.status(409).json({ error: 'A maximum of 50 projects is allowed' })
      const { data, error } = await db.from('projects')
        .insert({ telegram_id: user.id, name })
        .select(basicFields).single()
      if (error) throw new Error('Project could not be created: ' + error.message)
      return res.status(201).json({ project: { ...data, is_pinned: false, is_archived: false } })
    }

    if (action === 'rename' || action === 'delete' || action === 'pin' || action === 'archive') {
      if (typeof body.projectId !== 'string' || !uuidPattern.test(body.projectId)) {
        return res.status(400).json({ error: 'A valid project ID is required' })
      }
      if (action === 'rename') {
        const name = typeof body.name === 'string' ? body.name.trim() : ''
        if (!name || name.length > 60) return res.status(400).json({ error: 'Project name must contain 1–60 characters' })
        const { data, error } = await db.from('projects')
          .update({ name, updated_at: new Date().toISOString() })
          .eq('id', body.projectId).eq('telegram_id', user.id)
          .select(basicFields).maybeSingle()
        if (error) throw new Error('Project could not be renamed: ' + error.message)
        if (!data) return res.status(404).json({ error: 'Project not found' })
        return res.status(200).json({ project: data })
      }
      if (action === 'pin' || action === 'archive') {
        if (typeof body.enabled !== 'boolean') return res.status(400).json({ error: 'A boolean enabled value is required' })
        const patch = action === 'pin'
          ? { is_pinned: body.enabled, updated_at: new Date().toISOString() }
          : { is_archived: body.enabled, updated_at: new Date().toISOString() }
        const { data, error } = await db.from('projects').update(patch)
          .eq('id', body.projectId).eq('telegram_id', user.id)
          .select(managedFields).maybeSingle()
        if (isMissingManagementColumns(error)) return migrationRequired(res)
        if (error) throw new Error('Project status could not be updated: ' + error.message)
        if (!data) return res.status(404).json({ error: 'Project not found' })
        return res.status(200).json({ project: data })
      }
      const { data, error } = await db.from('projects').delete()
        .eq('id', body.projectId).eq('telegram_id', user.id)
        .select('id').maybeSingle()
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
