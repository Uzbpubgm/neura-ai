import { timingSafeEqual } from 'node:crypto'
import { readJsonBody, requirePost, serverError, type ApiRequest, type ApiResponse } from '../server/types.js'

function validSecret(received: string | string[] | undefined, expected: string): boolean {
  if (typeof received !== 'string') return false
  const a = Buffer.from(received)
  const b = Buffer.from(expected)
  return a.length === b.length && timingSafeEqual(a, b)
}

async function sendTelegramMessage(chatId: number, text: string, url: string, buttonText = 'NEURA AI’ni ochish') {
  const token = process.env.TELEGRAM_BOT_TOKEN2 || process.env.TELEGRAM_BOT_TOKEN
  if (!token) throw new Error('TELEGRAM_BOT_TOKEN is not configured')
  const response = await fetch('https://api.telegram.org/bot' + token + '/sendMessage', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      text,
      reply_markup: {
        inline_keyboard: [[{ text: buttonText, web_app: { url } }]],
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
    const message = body.message as { text?: unknown; chat?: { id?: unknown }; from?: { language_code?: unknown } } | undefined
    const chatId = Number(message?.chat?.id)
    const text = typeof message?.text === 'string' ? message.text.trim() : ''
    if (!Number.isSafeInteger(chatId) || !text.startsWith('/')) return res.status(200).json({ ok: true })
    const appUrl = process.env.TELEGRAM_MINI_APP_URL
    if (!appUrl || !appUrl.startsWith('https://')) {
      console.error('[NEURA BOT] TELEGRAM_MINI_APP_URL must be a public HTTPS URL')
      return res.status(503).json({ error: 'Mini App URL is not configured' })
    }
    const command = text.split(/\s+/)[0].split('@')[0].toLowerCase()
    const languageCode = typeof message?.from?.language_code === 'string' ? message.from.language_code.toLowerCase().split('-')[0] : 'uz'
    const language = languageCode === 'en' || languageCode === 'ru' ? languageCode : 'uz'
    const messages = {
      uz: { open: 'NEURA AI’ni ochish', start: 'NEURA AI — barcha AI vositalari bitta joyda. Mini App’ni ochish uchun quyidagi tugmani bosing.', help: 'NEURA AI buyruqlari:\n/start — botni boshlash\n/app — Mini App’ni ochish\n/help — yordam', unknown: 'Buyruq topilmadi. /help orqali mavjud buyruqlarni ko‘ring.' },
      en: { open: 'Open NEURA AI', start: 'NEURA AI brings AI tools together in one place. Press the button below to open the Mini App.', help: 'NEURA AI commands:\n/start — start the bot\n/app — open the Mini App\n/help — help', unknown: 'Command not found. Use /help to see available commands.' },
      ru: { open: 'Открыть NEURA AI', start: 'NEURA AI объединяет AI-инструменты в одном месте. Нажмите кнопку ниже, чтобы открыть Mini App.', help: 'Команды NEURA AI:\n/start — начать\n/app — открыть Mini App\n/help — помощь', unknown: 'Команда не найдена. Используйте /help для списка команд.' },
    }[language]
    if (command === '/start' || command === '/app') {
      await sendTelegramMessage(chatId, messages.start, appUrl, messages.open)
    } else if (command === '/help') {
      await sendTelegramMessage(chatId, messages.help, appUrl, messages.open)
    } else {
      await sendTelegramMessage(chatId, messages.unknown, appUrl, messages.open)
    }
    return res.status(200).json({ ok: true })
  } catch (error) {
    return serverError(res, error)
  }
}
