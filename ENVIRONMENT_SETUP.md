# NEURA AI — environment setup

Configure variables in **Vercel → Project → Settings → Environment Variables**. Keep all credentials server-side. Never commit real values, paste them into chat, or use a `VITE_` prefix for secrets.

## Required server variables

| Variable | Purpose |
|---|---|
| `SUPABASE_URL` | Supabase project URL |
| `SUPABASE_SERVICE_ROLE_KEY` or `SUPABASE_SERVICE_ROLE_KEY2` | Server-only database and private storage access |
| `TELEGRAM_BOT_TOKEN` or `TELEGRAM_BOT_TOKEN2` | Telegram identity verification and Bot API |
| `TELEGRAM_WEBHOOK_SECRET` or `TELEGRAM_WEBHOOK_SECRET2` | Verify incoming Telegram webhook requests |
| `TELEGRAM_MINI_APP_URL` | Public HTTPS Mini App URL |

## Provider variables

| Variable | Purpose |
|---|---|
| `GROQ_API_KEY` | Chat, streaming, and web research |
| `GROQ_CHAT_MODEL` | Optional chat model override; default is `openai/gpt-oss-120b` |
| `GROQ_RESEARCH_MODEL` | Optional research model override; default is `openai/gpt-oss-120b` |
| `CLOUDFLARE_API_TOKEN` | Workers AI token with the required AI permissions |
| `CLOUDFLARE_ACCOUNT_ID` | Cloudflare account identifier |
| `ELEVENLABS_API_KEY` | Text-to-speech |
| `ELEVENLABS_VOICE_ID` | Selected ElevenLabs voice |
| `DEEPGRAM_API_KEY` | Speech transcription |

## Optional Telegram variables

- `TELEGRAM_WEBHOOK_URL`: explicit webhook URL; required by the production setup endpoint.
- `TELEGRAM_START_STICKER_URL`: optional HTTPS sticker URL used by `/start`.

## Environment separation

- Put secrets in Vercel encrypted environment variables only.
- Use branch-specific Preview values when a Preview branch must point to a dedicated service or bot.
- Never let a Preview deployment run the production Telegram setup flow. The setup endpoint intentionally rejects non-Production environments.
- Do not run provider smoke tests that can incur charges without the account owner's/guardian's approval.
- Production bot setup changes the live webhook and menu button. Do not run it as part of Preview testing.

## Current implementation map

- Chat and research: Groq.
- Image generation: Cloudflare Workers AI FLUX.1 [schnell].
- Text-to-speech: ElevenLabs.
- Transcription: Deepgram Nova-3.
- Data, credits, history, projects, and media: Supabase.
- Hosting and API routes: Vercel.

There is currently no video provider integration and no PDF/DOCX extraction pipeline. Document mode supports pasted text and browser-side TXT, MD, and CSV files.

## Security

- Do not expose `SUPABASE_SERVICE_ROLE_KEY`, Telegram bot tokens, webhook secrets, Groq keys, Cloudflare tokens, ElevenLabs keys, or Deepgram keys in frontend bundles.
- Never add secret values to source control, logs, screenshots, or chat.
- If a credential has previously been shared publicly or pasted into an untrusted place, rotate it at the provider.
