const token = process.env.TELEGRAM_BOT_TOKEN2 || process.env.TELEGRAM_BOT_TOKEN
const secret = process.env.TELEGRAM_WEBHOOK_SECRET2 || process.env.TELEGRAM_WEBHOOK_SECRET
const appUrl = process.env.TELEGRAM_MINI_APP_URL
const deploymentUrl = process.env.VERCEL_URL ? 'https://' + process.env.VERCEL_URL : ''

if (!token || !secret || !appUrl) {
  throw new Error('Set TELEGRAM_BOT_TOKEN2, TELEGRAM_WEBHOOK_SECRET2, and TELEGRAM_MINI_APP_URL before setup.')
}
if (!/^https:\/\//.test(appUrl)) throw new Error('TELEGRAM_MINI_APP_URL must use HTTPS.')
if (!/^[A-Za-z0-9_-]{1,256}$/.test(secret)) throw new Error('TELEGRAM_WEBHOOK_SECRET2 must use 1–256 letters, numbers, underscores, or hyphens.')

const webhookUrl = (process.env.TELEGRAM_WEBHOOK_URL || (deploymentUrl && deploymentUrl + '/api/telegram-webhook'))
if (!webhookUrl || !/^https:\/\//.test(webhookUrl)) {
  throw new Error('Set TELEGRAM_WEBHOOK_URL to the public HTTPS webhook endpoint.')
}

async function telegram(method, payload) {
  const response = await fetch('https://api.telegram.org/bot' + token + '/' + method, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  const result = await response.json()
  if (!response.ok || !result.ok) throw new Error(method + ': ' + (result.description || response.statusText))
  return result.result
}

await telegram('setWebhook', {
  url: webhookUrl,
  secret_token: secret,
  allowed_updates: ['message'],
  drop_pending_updates: false,
})
await telegram('setMyCommands', {
  commands: [
    { command: 'start', description: 'NEURA AI botni boshlash' },
    { command: 'app', description: 'NEURA AI Mini App’ni ochish' },
    { command: 'help', description: 'Yordam va buyruqlar' },
  ],
})
await telegram('setChatMenuButton', {
  menu_button: {
    type: 'web_app',
    text: 'NEURA AI',
    web_app: { url: appUrl },
  },
})
process.stdout.write('Telegram webhook, bot commands, and menu button configured.\\n')
