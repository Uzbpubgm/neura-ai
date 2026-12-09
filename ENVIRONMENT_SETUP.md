# Environment setup

All API credentials below are server-side variables configured in Vercel Project Settings → Environment Variables. Do not add secrets to frontend variables, use a `VITE_` prefix, paste credentials into chat, or commit real values.

## Required for the current chat backend

- `GROQ_API_KEY` — server-side Groq key for standard chat and response synthesis.
- `SUPABASE_URL` — Supabase project URL.
- `SUPABASE_SERVICE_ROLE_KEY2` — server-only Supabase service-role key.
- `TELEGRAM_BOT_TOKEN2` — Telegram bot token used to verify Mini App initData.

The code retains compatibility fallbacks for the older names `SUPABASE_SERVICE_ROLE_KEY` and `TELEGRAM_BOT_TOKEN`.

## Voice features

- `ELEVENLABS_API_KEY` and `ELEVENLABS_VOICE_ID` — text-to-speech.
- `DEEPGRAM_API_KEY` — speech transcription (Nova-3).

These providers are integrated in the current branch, but live API calls have not been run as part of the no-cost verification.

## Telegram webhook and Mini App

- `TELEGRAM_WEBHOOK_SECRET2` — webhook request verification.
- `TELEGRAM_MINI_APP_URL` — public HTTPS Mini App URL.
- `TELEGRAM_WEBHOOK_URL` — public HTTPS URL ending in `/api/telegram-webhook`.

Keep the live bot's Mini App and webhook URLs in the Production environment. Do not point the production bot at a Preview deployment. Use a separate test bot if an isolated Preview webhook is ever required.

## Paused providers

The Web Research and image-generation code paths are present but intentionally paused:

Both API routes are disabled by default and return a 503 response before reserving credits. They only proceed if their server-side feature flag is explicitly set to the exact string `true`:

- `NEURA_WEB_RESEARCH_ENABLED=true` — only after Tavily is resumed and configured.
- `NEURA_IMAGE_GENERATION_ENABLED=true` — only after Cloudflare is resumed and configured.

Keep both flags unset while these integrations are paused. The Mini App also marks both features unavailable.

- Tavily: `TAVILY_API_KEY`
- Cloudflare Workers AI: `CLOUDFLARE_ACCOUNT_ID`, `CLOUDFLARE_API_TOKEN`

Do not configure these variables or run provider tests until the integrations are explicitly resumed.

## Legacy provider variables

The current working branch does not call the OpenAI API or fal.ai. Legacy `OPENAI_API_KEY2` and `FAL_KEY` entries may still exist in Vercel for compatibility with the older Production deployment. Do not delete Production variables until Production has been migrated and its replacement paths have been verified.

## Preview versus Production

The working branch uses Preview-scoped variables. Branch-specific Preview variables override general Preview variables. The current `fix/clear-chat-history` branch has a branch-scoped `SUPABASE_URL`; its other required server variables are inherited from the project's general Preview configuration.

Environment-variable changes apply to new deployments, not deployments that already exist. Redeploy the Preview branch after changing its environment configuration. Never promote a Preview deployment to Production without a separate review and explicit approval.
