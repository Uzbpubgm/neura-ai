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
      uz: {
        open: 'NEURA AI ilovasini ochish',
        start: 'Assalomu alaykum! NEURA AI botiga xush kelibsiz.\\n\\nNEURA AI — sun’iy intellekt vositalari bir joyda. Ilovani ochish uchun /app buyrug‘ini yuboring yoki pastdagi tugmani bosing.\\n\\nYordam: /help',
        app: 'NEURA AI — AI vositalari bir joyda. Siz quyidagilardan foydalanishingiz mumkin:\\n\\n• AI Chat — savollar, matn yozish va tarjima\\n• AI Image — matn tavsifidan rasm yaratish\\n• AI Voice — matnni ovozga aylantirish\\n• AI Documents — joylangan matnni tahlil qilish\\n• AI Coding — kod yozish va xatolarni tushuntirish\\n\\nQulayliklar: EN / RU / UZ interfeys, kredit balansi va Telegram ichida tezkor foydalanish. Ayrim vositalar yoki imkoniyatlar hali ishlab chiqilmoqda.\\n\\nIlovani ochish uchun pastdagi tugmani bosing.',
        help: 'NEURA AI — buyruqlar va yordam\\n\\n/start — botni boshlash\\n/app — ilova imkoniyatlari va ilovani ochish\\n/help — buyruqlar va ma’lumotlar\\n/support — qo‘llab-quvvatlash (tez orada)\\n\\nTil: bot Telegram tilini avtomatik aniqlaydi (UZ / EN / RU). Ilova ichida tilni profil bo‘limidan almashtirish mumkin.\\n\\nAI vositalari va kreditlar haqida ma’lumot ilova ichida ko‘rsatiladi.',
        support: 'NEURA AI Support bo‘limi hozircha tayyorlanmoqda. Murojaat yuborish imkoniyati keyingi bosqichda qo‘shiladi.',
        unknown: 'Buyruq topilmadi. Mavjud buyruqlar: /start, /app, /help, /support.'
      },
      en: {
        open: 'Open NEURA AI',
        start: 'Welcome to NEURA AI!\\n\\nNEURA AI brings AI tools together in one place. Send /app or tap the button below to open the Mini App.\\n\\nHelp: /help',
        app: 'NEURA AI — AI tools in one place. Available features include:\\n\\n• AI Chat — questions, writing and translation\\n• AI Image — generate images from text prompts\\n• AI Voice — convert text to speech\\n• AI Documents — analyze pasted text\\n• AI Coding — write code and explain errors\\n\\nConveniences: EN / RU / UZ interface, credit balance and quick access inside Telegram. Some tools or capabilities are still in development.\\n\\nTap the button below to open the app.',
        help: 'NEURA AI — commands and help\\n\\n/start — start the bot\\n/app — app features and launch button\\n/help — commands and information\\n/support — customer support (coming soon)\\n\\nLanguage: the bot detects your Telegram language (UZ / EN / RU). Change the app language in your profile.',
        support: 'NEURA AI Support is being prepared. The ability to send a support request will be added later.',
        unknown: 'Command not found. Available commands: /start, /app, /help, /support.'
      },
      ru: {
        open: 'Открыть NEURA AI',
        start: 'Добро пожаловать в NEURA AI!\\n\\nNEURA AI объединяет AI-инструменты в одном месте. Отправьте /app или нажмите кнопку ниже, чтобы открыть Mini App.\\n\\nПомощь: /help',
        app: 'NEURA AI — AI-инструменты в одном месте. Доступные возможности:\\n\\n• AI Chat — вопросы, тексты и перевод\\n• AI Image — создание изображений по текстовому описанию\\n• AI Voice — преобразование текста в речь\\n• AI Documents — анализ вставленного текста\\n• AI Coding — написание кода и объяснение ошибок\\n\\nУдобства: интерфейс EN / RU / UZ, баланс кредитов и быстрый доступ в Telegram. Некоторые инструменты или функции ещё разрабатываются.\\n\\nНажмите кнопку ниже, чтобы открыть приложение.',
        help: 'NEURA AI — команды и помощь\\n\\n/start — начать работу с ботом\\n/app — возможности приложения и кнопка запуска\\n/help — команды и информация\\n/support — поддержка (скоро)\\n\\nЯзык: бот автоматически определяет язык Telegram (UZ / EN / RU). Язык приложения можно изменить в профиле.',
        support: 'Раздел поддержки NEURA AI пока готовится. Возможность отправить обращение будет добавлена позже.',
        unknown: 'Команда не найдена. Доступные команды: /start, /app, /help, /support.'
      }
    }[language]
    if (command === '/start') {
      await sendTelegramMessage(chatId, messages.start, appUrl, messages.open)
    } else if (command === '/app') {
      await sendTelegramMessage(chatId, messages.app, appUrl, messages.open)
    } else if (command === '/help') {
      await sendTelegramMessage(chatId, messages.help, appUrl, messages.open)
    } else if (command === '/support') {
      await sendTelegramMessage(chatId, messages.support, appUrl, messages.open)
    } else {
      await sendTelegramMessage(chatId, messages.unknown, appUrl, messages.open)
    }
    return res.status(200).json({ ok: true })
  } catch (error) {
    return serverError(res, error)
  }
}
