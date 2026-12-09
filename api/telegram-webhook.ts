import { timingSafeEqual } from 'node:crypto'
import { readJsonBody, requirePost, serverError, type ApiRequest, type ApiResponse } from '../server/types.js'

function validSecret(received: string | string[] | undefined, expected: string): boolean {
  if (typeof received !== 'string') return false
  const a = Buffer.from(received)
  const b = Buffer.from(expected)
  return a.length === b.length && timingSafeEqual(a, b)
}

async function sendTelegramMessage(chatId: number, text: string, url: string, buttonText = '🚀 NEURA AI', isPrivateChat = true, showInlineAppButton = false) {
  const token = process.env.TELEGRAM_BOT_TOKEN2 || process.env.TELEGRAM_BOT_TOKEN
  if (!token) throw new Error('TELEGRAM_BOT_TOKEN is not configured')

  // Telegram allows one reply-markup type per message. Private chats get a persistent
  // Start action and a direct Mini App button in the bottom keyboard.
  // Telegram Web App buttons are only supported in private chats.
  const replyMarkup = isPrivateChat
    ? {
        keyboard: [[
          { text: '▶️ Start' },
          { text: buttonText, web_app: { url } },
        ]],
        is_persistent: true,
        resize_keyboard: true,
        one_time_keyboard: false,
        input_field_placeholder: 'Xabar yozing yoki Start’ni bosing…',
      }
    : undefined

  const response = await fetch('https://api.telegram.org/bot' + token + '/sendMessage', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: chatId, text, ...(replyMarkup ? { reply_markup: replyMarkup } : {}) }),
  })
  const result = await response.json().catch(() => ({})) as { ok?: boolean; description?: string }
  if (!response.ok || !result.ok) throw new Error(result.description || 'Telegram sendMessage failed')

  // Make the app-opening action explicit in the message itself for /start and /app.
  // Keep the persistent bottom keyboard as a separate, always-available shortcut.
  if (showInlineAppButton && isPrivateChat) {
    const appButtonResponse = await fetch('https://api.telegram.org/bot' + token + '/sendMessage', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: '👇 NEURA AI ilovasini ochish:',
        reply_markup: { inline_keyboard: [[{ text: buttonText, web_app: { url } }]] },
      }),
    })
    const appButtonResult = await appButtonResponse.json().catch(() => ({})) as { ok?: boolean; description?: string }
    if (!appButtonResponse.ok || !appButtonResult.ok) throw new Error(appButtonResult.description || 'Telegram Mini App button send failed')
  }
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
    const isPrivateChat = message?.chat?.type === 'private'
    const languageCode = typeof message?.from?.language_code === 'string' ? message.from.language_code.toLowerCase().split('-')[0] : 'uz'
    const language = languageCode === 'en' || languageCode === 'ru' ? languageCode : 'uz'
    const messages = {
      uz: {
        open: '🚀 NEURA AI',
        start: '👋 Salom! NEURA AI’ga xush kelibsiz.\n🤖 AI vositalari — bir joyda.\n🚀 /app — ilovani ochish\nℹ️ /help — yordam',
        app: '🚀 NEURA AI\n💬 AI Chat — savol-javob\n🎨 AI Image — vaqtincha to‘xtatilgan\n🎙️ AI Voice — matnni ovozga aylantirish\n📄 AI Documents — matn tahlili\n💻 AI Coding — kod yozish\n👇 Ilovani ochish uchun tugmani bosing.',
        help: 'ℹ️ Buyruqlar:\n/start — boshlash\n/app — ilovani ochish\n/help — yordam\n/support — qo‘llab-quvvatlash',
        support: '🛟 Support xizmati tez orada ishga tushadi.',
        unknown: '❔ Buyruq topilmadi. /start, /app, /help yoki /support dan foydalaning.'
      },
      en: {
        open: '🚀 NEURA AI',
        start: '👋 Welcome to NEURA AI!\n🤖 AI tools in one place.\n🚀 /app — open the app\nℹ️ /help — help',
        app: '🚀 NEURA AI\n💬 AI Chat — ask anything\n🎨 AI Image — temporarily paused\n🎙️ AI Voice — text to speech\n📄 AI Documents — analyze text\n💻 AI Coding — write code\n👇 Tap below to open the app.',
        help: 'ℹ️ Commands:\n/start — get started\n/app — open the app\n/help — help\n/support — support',
        support: '🛟 Support is coming soon.',
        unknown: '❔ Command not found. Try /start, /app, /help or /support.'
      },
      ru: {
        open: '🚀 NEURA AI',
        start: '👋 Добро пожаловать в NEURA AI!\n🤖 AI-инструменты в одном месте.\n🚀 /app — открыть приложение\nℹ️ /help — помощь',
        app: '🚀 NEURA AI\n💬 AI Chat — вопросы и ответы\n🎨 AI Image — временно приостановлено\n🎙️ AI Voice — озвучка текста\n📄 AI Documents — анализ текста\n💻 AI Coding — написание кода\n👇 Нажмите кнопку ниже.',
        help: 'ℹ️ Команды:\n/start — начать\n/app — открыть приложение\n/help — помощь\n/support — поддержка',
        support: '🛟 Поддержка скоро появится.',
        unknown: '❔ Команда не найдена. Используйте /start, /app, /help или /support.'
      }
    }[language]
    if (!isPrivateChat) {
      const groupMessage = {
        uz: 'NEURA AI ilovasi bot bilan shaxsiy chatda ishlaydi. Botga shaxsiy xabar yuboring va /app buyrug‘ini bosing.',
        en: 'NEURA AI opens in a private chat with the bot. Open the bot directly and send /app.',
        ru: 'NEURA AI открывается в личном чате с ботом. Откройте личный чат и отправьте /app.',
      }[language]
      await sendTelegramMessage(chatId, groupMessage, appUrl, messages.open, false)
      return res.status(200).json({ ok: true })
    }
    if (command === '/start') {
      await sendTelegramMessage(chatId, messages.start, appUrl, messages.open, isPrivateChat, true)
    } else if (command === '/app') {
      await sendTelegramMessage(chatId, messages.app, appUrl, messages.open, isPrivateChat, true)
    } else if (command === '/help') {
      await sendTelegramMessage(chatId, messages.help, appUrl, messages.open, isPrivateChat)
    } else if (command === '/support') {
      await sendTelegramMessage(chatId, messages.support, appUrl, messages.open, isPrivateChat)
    } else {
      await sendTelegramMessage(chatId, messages.unknown, appUrl, messages.open, isPrivateChat)
    }
    return res.status(200).json({ ok: true })
  } catch (error) {
    return serverError(res, error)
  }
}
