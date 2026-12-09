import { timingSafeEqual } from 'node:crypto'
import { readJsonBody, type ApiRequest, type ApiResponse } from '../server/types.js'

const page = `<!doctype html>
<html lang="uz">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>NEURA AI — Telegram setup</title>
<style>
body{font:16px system-ui;background:#0b0b14;color:#f5f5f7;display:grid;place-items:center;min-height:100vh;margin:0}
main{max-width:440px;padding:28px;border:1px solid #303044;border-radius:18px;background:#151522}
input{box-sizing:border-box;width:100%;padding:12px;margin:8px 0 14px;border:1px solid #44445a;border-radius:9px;background:#0b0b14;color:white}
button{padding:13px 18px;border:0;border-radius:10px;background:#7c5cff;color:white;font-weight:700;font-size:16px}
p{line-height:1.5;color:#c7c7d4}#result{white-space:pre-wrap;margin-top:16px}
</style></head>
<body><main><h2>Telegram bot sozlamasi</h2>
<p>Vercel → Settings → Environment Variables → Production bo‘limidagi TELEGRAM_WEBHOOK_SECRET2 qiymatini kiriting. Qiymat faqat shu so‘rov uchun ishlatiladi, sahifada saqlanmaydi va chatga yuborilmaydi. Bu amal bot webhook’i, /start, /app, /help, /support buyruqlari va Mini App menyusini Production manziliga sozlaydi.</p>
<label for="secret">Webhook secret</label>
<input id="secret" type="password" autocomplete="off" placeholder="Vercel’dagi secret qiymati">
<button id="run">Telegram’ni sozlash</button><div id="result" role="status"></div>
<script>
document.getElementById('run').addEventListener('click',async()=>{
 const b=document.getElementById('run'),o=document.getElementById('result'),s=document.getElementById('secret');
 if(!s.value){o.textContent='Webhook secret’ni kiriting.';return;}
 b.disabled=true;o.textContent='Sozlanmoqda…';
 try{const r=await fetch('/api/telegram-setup',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({secret:s.value})});
 const j=await r.json();if(!r.ok)throw new Error(j.error||'Sozlash amalga oshmadi');
 s.value='';o.textContent='Muvaffaqiyatli: webhook, buyruqlar va Mini App menyusi sozlandi.';b.textContent='Tayyor';
 }catch(e){o.textContent='Xatolik: '+e.message;b.disabled=false;}
});
</script></main></body></html>`

function sameSecret(received: unknown, expected: string): boolean {
  if (typeof received !== 'string') return false
  const a = Buffer.from(received)
  const b = Buffer.from(expected)
  return a.length === b.length && timingSafeEqual(a, b)
}

async function telegram(token: string, method: string, payload: Record<string, unknown> = {}): Promise<unknown> {
  const response = await fetch('https://api.telegram.org/bot' + token + '/' + method, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  const result = await response.json().catch(() => ({})) as { ok?: boolean; result?: unknown; description?: string }
  if (!response.ok || !result.ok) throw new Error(method + ': ' + (result.description || response.statusText))
  return result.result
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  // Preview deployments may share the production Telegram bot token. Never let a Preview
  // setup page replace the live bot webhook or menu button with a temporary Preview URL.
  if (process.env.VERCEL_ENV !== 'production') {
    return res.status(403).json({ error: 'Telegram bot setup is disabled outside the Production deployment.' })
  }

  const appUrl = process.env.TELEGRAM_MINI_APP_URL
  if (!appUrl) return res.status(503).json({ error: 'Mini App URL is not configured' })

  let appOrigin: string
  try { appOrigin = new URL(appUrl).origin } catch { return res.status(503).json({ error: 'Mini App URL is invalid' }) }

  if (req.headers.host !== new URL(appUrl).host) return res.status(403).json({ error: 'Use the configured Mini App deployment URL' })

  res.setHeader('Cache-Control', 'no-store, max-age=0')
  if (req.method === 'GET') {
    res.setHeader('Content-Type', 'text/html; charset=utf-8')
    res.statusCode = 200
    return res.end(page)
  }
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })
  if (req.headers.origin !== appOrigin) return res.status(403).json({ error: 'Cross-origin request rejected' })

  const token = process.env.TELEGRAM_BOT_TOKEN2 || process.env.TELEGRAM_BOT_TOKEN
  const secret = process.env.TELEGRAM_WEBHOOK_SECRET2 || process.env.TELEGRAM_WEBHOOK_SECRET
  const webhookUrl = process.env.TELEGRAM_WEBHOOK_URL
  if (!token || !secret || !webhookUrl) return res.status(503).json({ error: 'Telegram environment variables are missing' })
  if (!/^[A-Za-z0-9_-]{1,256}$/.test(secret)) return res.status(503).json({ error: 'Webhook secret format is invalid' })
  if (!sameSecret(readJsonBody(req).secret, secret)) return res.status(401).json({ error: 'Webhook secret noto‘g‘ri' })

  let webhook: URL
  try { webhook = new URL(webhookUrl) } catch { return res.status(503).json({ error: 'Webhook URL is invalid' }) }
  if (webhook.protocol !== 'https:' || webhook.origin !== appOrigin || webhook.pathname !== '/api/telegram-webhook') {
    return res.status(503).json({ error: 'Webhook URL must point to the configured Mini App deployment' })
  }

  try {
    await telegram(token, 'setWebhook', {
      url: webhook.toString(),
      secret_token: secret,
      allowed_updates: ['message'],
      drop_pending_updates: false,
    })
    await telegram(token, 'setMyCommands', {
      commands: [
        { command: 'start', description: 'NEURA AI botni boshlash' },
        { command: 'app', description: 'NEURA AI Mini App’ni ochish' },
        { command: 'help', description: 'Yordam va buyruqlar' },
        { command: 'support', description: 'Support bilan bog‘lanish' },
      ],
    })
    const menuSet = await telegram(token, 'setChatMenuButton', {
      menu_button: { type: 'web_app', text: 'NEURA AI', web_app: { url: appUrl } },
    })

    const [webhookInfo, commands] = await Promise.all([
      telegram(token, 'getWebhookInfo'),
      telegram(token, 'getMyCommands'),
    ])
    const activeWebhook = webhookInfo as { url?: unknown }
    const activeCommands = Array.isArray(commands)
      ? commands.map(item => item && typeof item === 'object' && 'command' in item ? String(item.command) : '')
      : []
    const requiredCommands = ['start', 'app', 'help', 'support']
    const missingCommands = requiredCommands.filter(command => !activeCommands.includes(command))

    if (activeWebhook.url !== webhook.toString()) throw new Error('Telegram webhook read-back verification failed')
    if (missingCommands.length) throw new Error('Telegram command verification failed: ' + missingCommands.join(', '))
    if (menuSet !== true) throw new Error('Telegram did not accept the Mini App menu update')

    return res.status(200).json({
      ok: true,
      verified: { webhook: true, commands: requiredCommands, miniAppMenuSet: true },
    })
  } catch (error) {
    console.error('[NEURA TELEGRAM SETUP]', error instanceof Error ? error.message : 'Unknown error')
    return res.status(502).json({ error: 'Telegram sozlamasi bajarilmadi. Environment variables va bot holatini tekshiring.' })
  }
}
