import type { IncomingMessage, ServerResponse } from 'node:http'

export type ApiRequest = IncomingMessage & { body?: unknown; method?: string }
export type ApiResponse = ServerResponse & {
  status: (code: number) => ApiResponse
  json: (body: unknown) => void
}

export function readJsonBody(req: ApiRequest): Record<string, unknown> {
  if (req.body && typeof req.body === 'object' && !Array.isArray(req.body)) return req.body as Record<string, unknown>
  if (typeof req.body === 'string') {
    try {
      const parsed: unknown = JSON.parse(req.body)
      return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed as Record<string, unknown> : {}
    } catch { return {} }
  }
  return {}
}

export function requirePost(req: ApiRequest, res: ApiResponse): boolean {
  if (req.method === 'POST') return true
  res.status(405).json({ error: 'Method not allowed' })
  return false
}

export function serverError(res: ApiResponse, error: unknown): void {
  const message = error instanceof Error ? error.message : 'Unexpected server error'
  console.error('[NEURA API]', message)
  res.status(500).json({ error: 'Server error. Please try again later.' })
}
