# NEURA AI

NEURA AI is a Telegram Mini App built with React, TypeScript, Vite, Vercel Functions, and Supabase.

## Current implementation

- Telegram Web App SDK bootstrap and server-side Telegram initData HMAC verification with expiry checks.
- Supabase-backed Telegram profiles, credit ledger, durable chat history, isolated project workspaces, and private media storage.
- AI chat through the Groq Chat Completions API. The default model is `openai/gpt-oss-120b`, hosted through Groq; this does not use an OpenAI API key.
- Streaming chat, Stop, retry, translate, summarize, message editing, code-block copy, and chronological history loading.
- Authenticated project workspaces with isolated histories, search, rename, pin, archive, restore, delete, and plain-text export.
- Atomic credit reservation and server-side refunds when provider requests fail.
- Uzbek, English, and Russian interface localization, Telegram theme adaptation, native BackButton, haptic feedback, and mobile safe-area handling.
- ElevenLabs text-to-speech and Deepgram Nova-3 speech transcription code paths.
- Text document analysis and browser-side TXT, Markdown, and CSV upload (up to 1 MB and 6,000 characters). PDF/DOCX upload and extraction are not implemented.
- Authenticated chat-history deletion through `POST /api/history` with `action: "clear"`; the API scopes deletion to the signed-in Telegram user and selected project.

## Paused provider integrations

- Web Research is implemented with Tavily search and Groq synthesis, but is paused until Tavily is explicitly resumed and configured.
- Image generation is implemented with Cloudflare Workers AI, but is paused until Cloudflare is explicitly resumed and configured.

Do not run paid provider tests or configure paused providers without a separate decision. Both API routes are disabled by default and return a 503 response before reserving credits. They proceed only when `NEURA_WEB_RESEARCH_ENABLED=true` or `NEURA_IMAGE_GENERATION_ENABLED=true` is explicitly configured server-side. The Mini App marks both features as temporarily paused.

## Branch and deployment status

- Working branch: `fix/clear-chat-history`.
- Latest verified Preview build: commit `675a0b4`, Vercel state `READY`; GitHub Actions lint and TypeScript/Vite build passed.
- Production still points to `feature/chat-streaming` commit `9390c66`; no Production deployment or promotion has been performed for this branch.
- `restore-ui` is substantially behind `feature/chat-streaming`; do not merge it without a deliberate reconciliation.
- Telegram `/start`, `/app`, `/help`, and `/support` handlers and app-opening buttons exist in code. Web App buttons are only sent in private chats, consistent with Telegram's Bot API. Live webhook, BotFather command/menu state, and end-to-end Mini App authentication still require verification.

## Supabase and migrations

The connected Supabase project is healthy. The four application tables are present with RLS enabled; project pin/archive fields and chat-message project/citation fields are present. The private `neura-media` bucket is configured with a 20 MiB bucket limit; server-side upload validation currently limits individual files to 15 MiB.

The database migration ledger reports three applied migrations. The repository contains multiple historical migration files whose names do not map one-to-one to that ledger. Inspect the live schema and migration history before applying any SQL; do not blindly replay every file in `supabase/migrations`.

RLS is intentionally enabled without public `anon` or `authenticated` policies because database access is performed by authenticated server routes using the service-role key. Credit functions are executable by `service_role`, not by public client roles.

## Environment setup

See [ENVIRONMENT_SETUP.md](ENVIRONMENT_SETUP.md) and [.env.server.example](.env.server.example). Never put the Supabase service-role key, Telegram bot token, webhook secret, or provider keys in browser-visible variables.

Legacy OpenAI and fal.ai environment entries may remain in Vercel for the older Production deployment. The current working branch does not use them; do not remove Production values until the Production deployment has been migrated and verified.

## Not implemented or not yet verified

- End-to-end history deletion and chat tests using a real Telegram Mini App session.
- Live ElevenLabs and Deepgram provider tests.
- PDF/DOCX upload, parsing, and grounded file Q&A.
- Video generation, Telegram Stars payments, subscription enforcement, and referral rewards.
- Full Android Telegram device QA, accessibility audit, and complete localization review.
- Live Telegram webhook and BotFather configuration verification.

## Local development

Run `npm install` and `npm run dev` from the repository root. Use an untracked local environment file for server variables. Available scripts include `npm run build`, `npm run lint`, and `npm run telegram:setup`.

Production remains unchanged unless the project owner explicitly approves a Production deployment.
