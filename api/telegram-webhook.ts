import { timingSafeEqual } from 'node:crypto'
import { readJsonBody, requirePost, serverError, type ApiRequest, type ApiResponse } from '../server/types.js'

function validSecret(received: string | string[] | undefined, expected: string): boolean {
  if (typeof received !== 'string') return false
  const a = Buffer.from(received)
  const b = Buffer.from(expected)
  return a.length === b.length && timingSafeEqual(a, b)
}

async function sendTelegramMessage(chatId: number, text: string, url: string, buttonText?: string) {
  const token = process.env.TELEGRAM_BOT_TOKEN2 || process.env.TELEGRAM_BOT_TOKEN
  if (!token) throw new Error('TELEGRAM_BOT_TOKEN is not configured')

  // Keep the welcome text and Mini App launch button together in one message.
  // The persistent Telegram chat-menu button is configured separately.
  const replyMarkup = buttonText ? {
    inline_keyboard: [[{ text: buttonText, web_app: { url } }]],
  } : undefined

  const response = await fetch('https://api.telegram.org/bot' + token + '/sendMessage', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: chatId, text, ...(replyMarkup ? { reply_markup: replyMarkup } : {}) }),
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
    const message = body.message as { text?: unknown; chat?: { id?: unknown; type?: unknown }; from?: { language_code?: unknown } } | undefined
    const chatId = Number(message?.chat?.id)
    const text = typeof message?.text === 'string' ? message.text.trim() : ''
    const startButtonPressed = ['▶️ start', '▶ start', 'start', 'boshlash', 'qayta boshlash', '↻ qayta boshlash']
      .includes(text.toLocaleLowerCase())
    if (!Number.isSafeInteger(chatId) || (!text.startsWith('/') && !startButtonPressed)) {
      return res.status(200).json({ ok: true })
    }
    const appUrl = process.env.TELEGRAM_MINI_APP_URL
    if (!appUrl || !appUrl.startsWith('https://')) {
      console.error('[NEURA BOT] TELEGRAM_MINI_APP_URL must be a public HTTPS URL')
      return res.status(503).json({ error: 'Mini App URL is not configured' })
    }
    const command = startButtonPressed ? '/start' : text.split(/\s+/)[0].split('@')[0].toLowerCase()
    const languageCode = typeof message?.from?.language_code === 'string' ? message.from.language_code.toLowerCase().split('-')[0] : 'uz'
    const language = languageCode === 'en' || languageCode === 'ru' ? languageCode : 'uz'
    const messages = {
      uz: {
        open: '🚀 NEURA AI',
        start: '👋 NEURA AI’ga xush kelibsiz!\n\n🤖 Sun’iy intellekt imkoniyatlari — bitta ilovada.\n💬 AI Chat  ·  🎨 AI Image  ·  🎙️ AI Voice\n📄 AI Documents  ·  💻 AI Coding\n\n👇 Boshlash uchun tugmani bosing.',
        app: '🚀 NEURA AI\n\n💬 AI Chat — savol-javob\n🎨 AI Image — rasm yaratish\n🎙️ AI Voice — matnni ovozga aylantirish\n📄 AI Documents — matn tahlili\n💻 AI Coding — kod yozish\n\n👇 Ilovani ochish uchun tugmani bosing.',
        help: 'ℹ️ Buyruqlar:\n/start — boshlash\n/app — ilovani ochish\n/help — yordam\n/support — qo‘llab-quvvatlash',
        support: '🛟 Support xizmati tez orada ishga tushadi.',
        unknown: '❔ Buyruq topilmadi. /start, /app, /help yoki /support dan foydalaning.'
      },
      en: {
        open: '🚀 NEURA AI',
        start: '👋 Welcome to NEURA AI!\n\n🤖 Powerful AI tools in one app.\n💬 AI Chat  ·  🎨 AI Image  ·  🎙️ AI Voice\n📄 AI Documents  ·  💻 AI Coding\n\n👇 Tap the button to get started.',
        app: '🚀 NEURA AI\n\n💬 AI Chat — ask anything\n🎨 AI Image — create images\n🎙️ AI Voice — text to speech\n📄 AI Documents — analyze text\n💻 AI Coding — write code\n\n👇 Tap below to open the app.',
        help: 'ℹ️ Commands:\n/start — get started\n/app — open the app\n/help — help\n/support — support',
        support: '🛟 Support is coming soon.',
        unknown: '❔ Command not found. Try /start, /app, /help or /support.'
      },
      ru: {
        open: '🚀 NEURA AI',
        start: '👋 Добро пожаловать в NEURA AI!\n\n🤖 Мощные AI-инструменты в одном приложении.\n💬 AI Chat  ·  🎨 AI Image  ·  🎙️ AI Voice\n📄 AI Documents  ·  💻 AI Coding\n\n👇 Нажмите кнопку, чтобы начать.',
        app: '🚀 NEURA AI\n\n💬 AI Chat — вопросы и ответы\n🎨 AI Image — создание изображений\n🎙️ AI Voice — озвучка текста\n📄 AI Documents — анализ текста\n💻 AI Coding — написание кода\n\n👇 Нажмите кнопку ниже.',
        help: 'ℹ️ Команды:\n/start — начать\n/app — открыть приложение\n/help — помощь\n/support — поддержка',
        support: '🛟 Поддержка скоро появится.',
        unknown: '❔ Команда не найдена. Используйте /start, /app, /help или /support.'
      }
    }[language]
    if (command === '/start') {
      const stickerUrl = process.env.TELEGRAM_START_STICKER_URL
      if (stickerUrl && stickerUrl.startsWith('https://')) {
        try {
          const stickerResponse = await fetch('https://api.telegram.org/bot' + (process.env.TELEGRAM_BOT_TOKEN2 || process.env.TELEGRAM_BOT_TOKEN) + '/sendSticker', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ chat_id: chatId, sticker: stickerUrl }),
            signal: AbortSignal.timeout(8000),
          })
          const stickerResult = await stickerResponse.json().catch(() => ({})) as { ok?: boolean; description?: string }
          if (!stickerResponse.ok || !stickerResult.ok) {
            console.warn('[NEURA BOT] start sticker failed; continuing with welcome message:', stickerResult.description || stickerResponse.status)
          }
        } catch (stickerError) {
          console.warn('[NEURA BOT] start sticker request failed; continuing with welcome message:', stickerError)
        }
      }
      await sendTelegramMessage(chatId, messages.start, appUrl, messages.open)
    } else if (command === '/app') {
      await sendTelegramMessage(chatId, messages.app, appUrl, messages.open)
    } else if (command === '/help') {
      await sendTelegramMessage(chatId, messages.help, appUrl)
    } else if (command === '/support') {
      await sendTelegramMessage(chatId, messages.support, appUrl)
    } else {
      await sendTelegramMessage(chatId, messages.unknown, appUrl, messages.open)
    }
    return res.status(200).json({ ok: true })
  } catch (error) {
    return serverError(res, error)
  }
}
