import { timingSafeEqual } from 'node:crypto'
import { readJsonBody, requirePost, serverError, type ApiRequest, type ApiResponse } from '../server/types.js'

function validSecret(received: string | string[] | undefined, expected: string): boolean {
  if (typeof received !== 'string') return false
  const a = Buffer.from(received)
  const b = Buffer.from(expected)
  return a.length === b.length && timingSafeEqual(a, b)
}

async function sendTelegramMessage(chatId: number, text: string, url: string) {
  const token = process.env.TELEGRAM_BOT_TOKEN2 || process.env.TELEGRAM_BOT_TOKEN
  if (!token) throw new Error('TELEGRAM_BOT_TOKEN is not configured')
  const response = await fetch('https://api.telegram.org/bot' + token + '/sendMessage', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      text,
      reply_markup: {
        inline_keyboard: [[{ text: 'NEURA AI’ni ochish', web_app: { url } }]],
      },
    }),
  })
  const result = await response.json().catch(() => ({})) as { ok?: boolean; description?: string }
  if (!response.ok || !result.ok) throw new Error(result.description || 'Telegram sendMessage failed')
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (!requirePost(req, res)) return
  const secret = process.env.TELEGRAM_WEBHOOK_SECRET2 || process.env.TELEGRAM_WEBHOOK_SECRET
  if (!secret || !validSecret(req.headers['x-telegram-bot-api-secret-token'], secret)) {
    return res.status(401).json({ error: 'Unauthorized webhook request' })
  }
  try {
    const body = readJsonBody(req)
    const message = body.message as { text?: unknown; chat?: { id?: unknown } } | undefined
    const chatId = Number(message?.chat?.id)
    const text = typeof message?.text === 'string' ? message.text.trim() : ''
    if (!Number.isSafeInteger(chatId) || !text.startsWith('/')) return res.status(200).json({ ok: true })
    const appUrl = process.env.TELEGRAM_MINI_APP_URL
    if (!appUrl || !appUrl.startsWith('https://')) {
      console.error('[NEURA BOT] TELEGRAM_MINI_APP_URL must be a public HTTPS URL')
      return res.status(503).json({ error: 'Mini App URL is not configured' })
    }
    const command = text.split(/\s+/)[0].split('@')[0].toLowerCase()
    if (command === '/start' || command === '/app') {
      await sendTelegramMessage(chatId, 'NEURA AI — barcha AI vositalari bitta joyda. Mini App’ni ochish uchun quyidagi tugmani bosing.', appUrl)
    } else if (command === '/help') {
      await sendTelegramMessage(chatId, 'NEURA AI buyruqlari:\n/start — botni boshlash\n/app — Mini App’ni ochish\n/help — yordam', appUrl)
    } else {
      await sendTelegramMessage(chatId, 'Buyruq topilmadi. /help orqali mavjud buyruqlarni ko‘ring.', appUrl)
    }
    return res.status(200).json({ ok: true })
  } catch (error) {
    return serverError(res, error)
  }
}
