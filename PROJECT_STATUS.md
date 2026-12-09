# NEURA AI — PROJECT STATUS

Last verified: 2026-12-09

## Branches and deployments

- Active working branch: `fix/clear-chat-history`.
- The working branch has no commits behind `feature/chat-streaming`; compare the current branch before creating a PR or merging because its ahead count changes as work is added.
- Latest application-code commit: `523adbe620af5d907278c2be75c1764b29207ab5` (Telegram group-chat handling); Russian UI translations were completed immediately before it.
- Latest Preview deployment: `https://neura-43n2mknew-neura-ai3.vercel.app` — Vercel state `READY`; TypeScript and Vite build completed successfully.
- Latest GitHub Actions quality run `48306559519` completed dependency installation, lint, and TypeScript/Vite build steps successfully.
- The build emits a non-blocking npm warning for an unsupported `cache-dir` config entry.
- Production domain `https://neura-ai-nu.vercel.app` still points to `feature/chat-streaming` commit `9390c662eeedbe128ddaa9ea3ecd27f3e2ec99bf`.
- No Production deployment, promotion, or database migration was performed during this audit.
- `restore-ui` is 65 commits behind `feature/chat-streaming`; do not merge it blindly.

## Verified application code

- Telegram initData HMAC verification, expiry checks, and user upsert are implemented server-side.
- `/api/history` supports read and clear actions. Clear verifies Telegram initData, checks project ownership when a project is selected, and deletes only the current user's messages in the selected project or general chat.
- The frontend calls the clear endpoint and empties its message state only after the API succeeds. History is reloaded from Supabase when a chat is opened.
- Chat history is not persisted in browser localStorage; localStorage is used for preferences such as language, theme, and response settings.
- Standard chat uses Groq. ElevenLabs TTS and Deepgram Nova-3 transcription code paths are present.
- Web Research (Tavily) and image generation (Cloudflare Workers AI) code paths exist but are intentionally paused and unconfigured.
- The Telegram webhook code handles `/start`, `/app`, `/help`, and `/support`; private chats receive a persistent Start keyboard and Mini App buttons. Group chats receive a private-chat instruction instead of an unsupported Web App button.

## Supabase verification

- Project status: `ACTIVE_HEALTHY`; PostgreSQL 17.
- Tables present: `telegram_users`, `ai_usage`, `chat_messages`, and `projects`.
- RLS is enabled on all four application tables.
- `chat_messages` has `project_id` and `citations`; `projects` has `is_pinned` and `is_archived`.
- Private storage bucket `neura-media` exists with a 20 MiB bucket limit. Server upload validation is stricter at 15 MiB; signed media URLs expire after 7 days.
- Credit functions are executable by `service_role`; `anon` and `authenticated` cannot execute them.
- Security checks returned no warning/critical findings. Informational checks note that exposed tables have no RLS policies (intentional server-only access) and two indexes are currently unused; do not remove them without query-usage evidence.
- The live migration ledger reports three applied migrations. The repository contains five migration SQL files with historical names that do not map one-to-one to the live ledger. Reconcile migration history before applying any SQL; do not replay files blindly.

## Preview environment

- The `fix/clear-chat-history` branch has a branch-scoped `SUPABASE_URL`.
- General Preview configuration includes the server-side Supabase service-role key, Telegram bot token, webhook secret, Groq key, ElevenLabs key/voice ID, and Deepgram key.
- `TELEGRAM_MINI_APP_URL` and `TELEGRAM_WEBHOOK_URL` are configured for Production and the old `restore-ui` Preview branch, not for `fix/clear-chat-history`. Do not point the live bot webhook at this Preview deployment.
- Tavily and Cloudflare credentials are absent by design while those integrations are paused.

## Not yet verified

- Real Telegram end-to-end authentication and chat-history deletion. No real user initData was used for testing, and the shared Supabase database was not modified with synthetic test users.
- Live Groq, ElevenLabs, and Deepgram provider calls. No paid provider requests were made.
- Current Telegram webhook status, BotFather command list, and Mini App menu button. Code exists, but live Telegram state has not been independently verified.
- Full Android device QA, responsive/accessibility audit, and exhaustive UZ/EN/RU copy review.
- PDF/DOCX parsing, video generation, Telegram Stars payments, subscriptions, and referral rewards.

## CI and release gates

- The GitHub Actions workflow includes `fix/clear-chat-history` for push and pull-request checks.
- The latest CI run passed dependency installation, lint, and the TypeScript/Vite build steps.
- No dedicated automated API integration test suite is present.
- Do not merge or promote this branch to Production until Telegram auth, history clear, credit accounting, provider paths, and mobile QA have been tested.
