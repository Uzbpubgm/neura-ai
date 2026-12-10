# NEURA AI — verified project status

Last checked: 2026-12-10  
Working branch: `fix/history-clear-preview`  
Production: unchanged; no production deployment or merge was performed.

## Implemented in the current code

- Telegram Mini App bootstrap, signed `initData` verification, and profile upsert.
- Telegram webhook handlers for `/start`, `/app`, `/help`, and `/support`; setup endpoint registers the webhook, commands, and persistent Mini App menu button.
- Groq chat and streaming, plus Groq built-in browser-search research.
- Cloudflare Workers AI FLUX.1 [schnell] image generation.
- ElevenLabs text-to-speech and Deepgram Nova-3 transcription.
- Supabase-backed user profiles, credit reservation/refund, chat history, projects, pin/archive, and private media storage.
- Owner-scoped history clear action with confirmation in the UI.
- Uzbek, English, and Russian UI/AI response language handling.
- Browser-side TXT/MD/CSV text import with size and character limits.

## Verified checks

- Vercel Preview deployment for commit `82f4867d4ec0398d5cdf0ae040fbebd065097d56` is READY:
  https://neura-3sohgayyx-neura-ai3.vercel.app
- GitHub Actions run #101 completed successfully: lint and TypeScript/Vite build.
- Supabase public tables `telegram_users`, `ai_usage`, `chat_messages`, and `projects` exist; RLS is enabled on all four.
- No public/authenticated RLS policies are present, so direct Data API access is default-deny. Credit RPC execution is restricted to `service_role` and `postgres`.
- `neura-media` storage bucket is private with a 20 MiB bucket limit; server upload code enforces a 15 MiB limit.
- Supabase security, performance, and health checks returned no findings at the time checked.

## Not verified end-to-end

- Telegram Android Mini App login, bot commands, persistent menu button, and session re-entry.
- Real provider requests and quota/model access. Vercel secret values were not exposed; presence of an environment-variable record alone does not prove a usable key.
- Chat, research, image, voice, transcription, credits/refunds, and clear-history behavior in a live Telegram client.
- Mobile visual QA across Uzbek/English/Russian, light/dark themes, and narrow screens.
- Runtime behavior: the preview was not exercised through a real Telegram session.

## Known gaps

- No video-generation API route/provider is present.
- PDF/DOCX extraction is not implemented; document mode currently works with pasted text and supported browser-side text files.
- No Telegram Stars/subscription billing, referral rewards, or user-facing support workflow.
- Provider fallback behavior is not implemented as a multi-provider failover; chat and research currently use Groq.
- Runtime logs and real provider smoke tests still need verification.

## Database migration note — do not blindly reapply

The connected Supabase project reports migration history versions:
- `20261207103037 initial_neura_ai_schema`
- `20261207175242 project_management_flags`
- `20261208130326 create_private_neura_media_bucket`

The repository currently contains differently named migration files. The live schema contains the expected core tables, project flags, citations, and private bucket, but the migration histories do not map one-to-one. Reconcile migration history with the repository before running `db push`, reapplying migrations, or changing production schema.

## Next safe steps

1. Reconcile Supabase migration history with the checked-in SQL files.
2. Confirm required Preview environment variables are populated in Vercel without copying secrets into chat.
3. Run end-to-end tests using an approved Telegram test setup and configured provider accounts.
4. Add automated API tests for Telegram auth, owner isolation, credit accounting, streaming cancellation, and history deletion.
5. Implement PDF/DOCX extraction and evaluate a video provider only after cost, safety, and account requirements are reviewed.
6. Review a pull request before any production merge or deployment.
