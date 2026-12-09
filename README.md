# NEURA AI

NEURA AI is a Telegram Mini App built with React, TypeScript, Vite, Tailwind CSS, Vercel Functions, and Supabase. The product direction is a fast, dependable, multilingual AI workspace that feels native inside Telegram.

## Current implementation

- Telegram Web App bootstrap and server-side HMAC verification of signed `initData`, including freshness checks.
- Supabase-backed Telegram profiles, credit ledger, chat history, and per-user project workspaces.
- AI chat with streaming responses, Stop, retry, edit/resend, message actions, and saved chronological history.
- Optional Groq chat provider; when `GROQ_API_KEY` is absent, chat falls back to OpenAI Chat Completions.
- Web Research using the OpenAI Responses API web-search tool, with source citations saved alongside chat history.
- Uzbek, English, and Russian interface localization and selected-language AI responses.
- Telegram theme adaptation, native BackButton, haptic feedback, and safe-area-aware mobile layout.
- AI image generation through fal.ai, with square/portrait/landscape presets and auto/photo/3D/anime/illustration styles.
- Text-to-speech through ElevenLabs and speech transcription through Deepgram. These features require their respective server-side keys.
- Browser-side TXT, Markdown, and CSV text analysis (up to 1 MB and 6,000 extracted characters); PDF/DOCX upload and server-side extraction are not implemented.
- Coding assistant mode through the chat API; submitted code is analyzed, not executed.
- Authenticated project workspaces with isolated chat histories, search, renaming, pinning, archiving, restoration, deletion, and plain-text chat export (up to 50 projects per account).
- Atomic credit reservation and automatic refund when provider requests fail.

## Active development branch

The current design and validation branch is `design/telegram-workspace-refresh`. Its latest recorded Preview deployment is available at:

- https://neura-ai-git-design-telegram-workspace-refresh-neura-ai3.vercel.app

The branch is not merged into Production. A READY deployment confirms the Vercel build completed; it does not replace Telegram Android end-to-end testing or provider integration checks.

## Required setup

1. Create a Supabase project and apply every SQL migration in `supabase/migrations` in chronological order. Project pinning and archiving require `20261207180000_project_management.sql`.
2. Add the variables in `.env.server.example` to Vercel Preview:
   - Required core: `TELEGRAM_BOT_TOKEN`, `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, and `OPENAI_API_KEY` (Web Research and fallback chat).
   - Optional chat provider: `GROQ_API_KEY` and optionally `GROQ_CHAT_MODEL`.
   - Image generation: `FAL_KEY`.
   - Text-to-speech: `ELEVENLABS_API_KEY` and `ELEVENLABS_VOICE_ID`.
   - Speech transcription: `DEEPGRAM_API_KEY`.
3. Redeploy Preview after changing environment variables.
4. Configure the Telegram Mini App URL to the tested Preview URL only after access protection is configured for intended testers.

## Telegram bot setup

After configuring Preview environment variables and making the Mini App URL and webhook endpoint publicly reachable over HTTPS, run `npm run telegram:setup` with the required environment variables available locally. This registers `/start`, `/app`, and `/help`, sets the webhook secret, and adds the Mini App menu button. Do not run this against the Production bot until Preview has been verified.

## Local development

Run `npm install`, `npm run dev`, `npm run lint`, and `npm run build` from the repository root. Copy the server environment template into a local, untracked environment file for API testing. Never commit real credentials.

## Security notes

- The backend verifies Telegram HMAC signatures and rejects stale `initData`.
- The Supabase service-role key is read only by server-side API functions.
- The client must send Telegram `WebApp.initData`; do not trust `initDataUnsafe` as authentication.
- Keep Row Level Security enabled. The browser must never receive the service-role key.
- Credit balances are modified through database functions to avoid race conditions.
- Media is stored in a private Supabase Storage bucket and returned through time-limited signed URLs.
- Never log provider keys, raw private prompts, or uploaded file contents.

## Not yet implemented

PDF/DOCX upload and extraction, video generation, Telegram Stars payments, referral rewards, durable scheduled task execution, and broad connected-app integrations still need separate product, security, provider, and cost decisions. The UI must not present these as active until their complete server-side flows are implemented and tested.

## Product roadmap

See [docs/NEURA_AI_PRODUCT_ROADMAP.md](docs/NEURA_AI_PRODUCT_ROADMAP.md) for prioritized engineering work, quality gates, and product direction.
