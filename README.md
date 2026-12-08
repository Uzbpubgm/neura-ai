# NEURA AI

NEURA AI is a Telegram Mini App built with React, TypeScript, Vite, Tailwind CSS, Vercel Functions, and Supabase.

## Current implementation

- Telegram Web App bootstrap and signed initData verification on the server.
- Supabase-backed Telegram profile and credit ledger.
- AI chat endpoint using OpenAI Chat Completions.
- Web Research mode using the OpenAI Responses API web_search tool, with clickable source citations saved in chat history.
- Uzbek, English and Russian interface localization, including selected-language AI responses.
- Telegram theme adaptation, native BackButton, haptic feedback, and safe-area-aware mobile layout.
- AI Image aspect-ratio and style presets (square/portrait/landscape; auto/photo/3D/anime/illustration).
- AI image generation endpoint using OpenAI Images API.
- Text-to-speech endpoint using OpenAI audio generation.
- Document analysis with browser-side TXT, Markdown, and CSV upload (up to 1 MB and 6,000 characters), plus coding assistant mode through the chat API.
- Durable chat message history stored in Supabase and loaded in chronological order, with streaming replies, Stop, retry, translate, summarize, message editing, and code-block copy controls.
- Authenticated project workspaces with isolated chat histories, search, renaming, pinning, archiving, restoration, deletion, and plain-text chat export (up to 50 projects per account).
- Atomic credit reservation and automatic refund when a provider request fails.
- `feature/chat-streaming` is the current feature Preview branch. It is not merged into `restore-ui` or Production; verify its deployment is READY before sharing it.

## Required setup

1. Create a Supabase project. Apply every SQL file in `supabase/migrations` in chronological order. The project-management feature specifically requires `20261207180000_project_management.sql` for the `is_pinned` and `is_archived` columns.
2. In Vercel Project Settings -> Environment Variables, add the values listed in .env.server.example for the Preview environment first:
   - TELEGRAM_BOT_TOKEN: token from BotFather.
   - SUPABASE_URL: project URL.
   - SUPABASE_SERVICE_ROLE_KEY: server-only service role key. Never put this in frontend variables.
   - OPENAI_API_KEY: server-side OpenAI API key.
3. Complete OpenAI API Organization Verification to use GPT Image models.
4. Redeploy the Preview deployment after setting the variables.
5. Configure the Telegram bot Mini App URL to the tested Preview URL only after access protection is configured for intended testers.

## Telegram bot setup

After configuring the Preview environment variables and making both the Mini App URL and webhook endpoint publicly reachable over HTTPS, run `npm run telegram:setup` with the required environment variables available locally. This registers `/start`, `/app`, and `/help`, sets the webhook secret, and adds the Mini App menu button. Do not run this against the production bot until the Preview bot and URL have been verified.

## Local development

Run npm install and npm run dev from the repository root. Copy the server environment template into a local, untracked environment file for API testing. Do not commit real credentials.

## Security notes

- The backend verifies Telegram HMAC signatures and rejects stale initData.
- The Supabase service-role key is only read by server-side API functions.
- The client must send Telegram WebApp.initData; do not trust initDataUnsafe as authentication.
- Keep RLS enabled. The browser must never receive the service-role key.
- Credit balances are modified through database functions to avoid race conditions.

## Provider lifecycle notes

- GPT Image 2 is the default image model. OpenAI may require API Organization Verification before image generation is enabled.
- The current voice endpoint uses `gpt-4o-mini-tts`, which OpenAI has deprecated and scheduled to shut down on 2027-01-06. Migrate voice generation to the Realtime API before that date; changing only the model name is not sufficient.

## Not yet implemented

Video generation, speech transcription, document upload and extraction, payment processing (including Telegram Stars), and referral rewards still require separate provider integrations and product decisions. The UI must not represent these as active until their server-side flows are implemented and tested.

## Product roadmap

See [docs/NEURA_AI_PRODUCT_ROADMAP.md](docs/NEURA_AI_PRODUCT_ROADMAP.md) for the research-backed product direction, prioritized implementation phases, Telegram-native opportunities, design principles, and release quality gates.
