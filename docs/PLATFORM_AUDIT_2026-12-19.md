# NEURA AI — live platform audit (2026-12-19)

This is a read-only audit checkpoint. No Production deployment, database DDL, webhook mutation, provider API call, or secret value retrieval was performed.

## Verified platform state

- GitHub repository: `Uzbpubgm/neura-ai`.
- Branch heads:
  - `main`: `205d566a5583614afbcdf75e7c0cc10def5960a7`
  - `restore-ui`: `05e6661702ba00f6d60b5f31c5a34e3dfd7c74af`
  - `feature/chat-streaming`: `9390c662eeedbe128ddaa9ea3ecd27f3e2ec99bf`
  - `fix/history-clear-preview`: `9e52a06260b39a0f70e1155c71137f3c9ecef9bf`
- Compare results: feature/chat-streaming is 65 commits ahead of restore-ui and 0 behind; fix/history-clear-preview is 125 commits ahead of feature/chat-streaming and 0 behind. Do not re-merge either ancestor branch.
- All listed Git branches currently report unprotected.
- Latest observed GitHub Actions run is #191 for `9e52a06`, completed successfully (CI workflow). No newer workflow run appeared in the fetched recent-run list.
- Vercel project `neura-ai` uses Vite. SSO protection is enabled for deployments except custom domains.
- Preview deployment `dpl_9KvpCsaUuyi6L1sc2MLU3YWTsyJo` is READY at `https://neura-ld2psdsp4-neura-ai3.vercel.app`, source branch `fix/history-clear-preview`, commit `9e52a06`.
- Production deployment `dpl_5vihFMgEBp1R9jTVG15Fr9oGb6uU` is READY at `https://neura-ai-nu.vercel.app`, source branch `design/telegram-workspace-refresh`, commit `5118bfd`. Production remains behind the integration branch.
- Vercel runtime logs queried for the latest 50 minutes at 2026-12-19 14:42 Asia/Tashkent; no error/fatal entries were returned for Preview or Production. This does not prove absence of errors outside that window.
- Supabase project `azwijxdnquxepfycgzgb` is ACTIVE_HEALTHY, PostgreSQL 17.12.

## Environment variable metadata (values intentionally excluded)

Vercel returned 69 variable records. Names and targets were extracted without decrypting values.

- Shared target records exist for `GROQ_API_KEY`, `ELEVENLABS_API_KEY`, `DEEPGRAM_API_KEY`, `TELEGRAM_BOT_TOKEN2`, `TELEGRAM_WEBHOOK_SECRET2`, `OPENAI_API_KEY2`, and `SUPABASE_SERVICE_ROLE_KEY2` across Production/Preview/Development.
- The current `fix/history-clear-preview` branch has Preview-scoped records for `SUPABASE_URL` and `TELEGRAM_MINI_APP_URL`.
- `CLOUDFLARE_ACCOUNT_ID` appears only on the `design/telegram-workspace-refresh` Preview branch record. No `CLOUDFLARE_API_TOKEN` record was found.
- No `TAVILY_API_KEY` record was found.
- Legacy `FAL_KEY` records remain in Production, Preview and Development, plus older branch-specific Preview records.
- Presence of an environment variable record is not proof that its secret value is valid or populated. No values were displayed or tested.

## Code findings on fix/history-clear-preview

- Ordinary chat and streaming use Groq. Missing `GROQ_API_KEY` causes a configuration error; no alternate provider fallback is implemented.
- No `OPENAI_API_KEY` reference exists in `server/providers.ts`. Do not remove old environment entries until a repository-wide and deployed-version reference scan is complete.
- Web Research uses Groq's `browser_search` tool. No Tavily integration or `TAVILY_API_KEY` reference was found.
- Cloudflare Workers AI image helper exists in `server/providers.ts`, using `@cf/black-forest-labs/flux-1-schnell`, but `api/image.ts` deliberately returns 503 `IMAGE_FEATURE_PAUSED`. The helper is not proof that image generation is enabled end-to-end.
- ElevenLabs TTS uses `eleven_v4` through the HTTP text-to-speech endpoint. Deepgram transcription uses `nova-3` with `language=multi`. Neither provider was live-tested in this audit.
- `api/history.ts` supports authenticated, user/project-scoped clear. UI verification and Telegram WebView E2E are still required.
- `api/telegram-setup.ts` explicitly rejects non-Production deployments, so it must not be used against Preview to test a bot that shares the Production token.
- `api/telegram-webhook.ts` checks the Telegram webhook secret with timing-safe comparison and supports /start, /app, /help, /support. No live Telegram API read-back was performed.

## Supabase access findings

- Current table grants for `telegram_users`, `ai_usage`, `chat_messages`, and `projects` were returned only for `service_role`; no `anon` or `authenticated` grants appeared in the queried table-grant view.
- `consume_telegram_credits` and `refund_telegram_credits` EXECUTE grants appeared only for `service_role`.
- Default ACL metadata still grants `anon` and `authenticated` broad privileges on future public objects for the `postgres` and `supabase_admin` creators. Treat this as a future-object exposure risk. Do not blindly revoke: first establish which roles create migrations and test least-privilege defaults in an isolated branch.
- Migration ledger currently contains three versions: `20261207103037`, `20261207175242`, `20261208130326`. Repository migration file count is five. Reconcile file history and live schema before applying or editing migrations.
- Credit refund remains non-idempotent based on the earlier function review. Add operation IDs and duplicate protection in a reviewed migration before release; no live SQL was changed.

## Prioritized next steps

### P0 — before release
1. Provide an isolated Telegram Preview test path without disabling project-wide SSO or changing Production bot configuration.
2. Reproduce history clear in Telegram: clear, reload, close/reopen, switch project, and verify no old messages return.
3. Design credit-operation idempotency and retry/reconciliation; add duplicate/concurrency tests.
4. Reconcile Supabase migration ledger, SQL files, object ownership and default ACLs. Preserve default-deny behavior; do not loosen RLS.
5. Add CI branch protection / required checks after confirming repository administration access.

### P1 — provider and feature work
1. Integrate Tavily Search + Groq synthesis behind a server-only adapter; retain Groq browser search as a controlled fallback.
2. Configure Cloudflare Account ID and API token in the current Preview target only, then implement/test the authenticated image route, storage, MIME validation and credit refund path. Keep image disabled until all checks pass.
3. Keep ElevenLabs and Deepgram; test with non-billable or explicitly approved quota only. The current ElevenLabs HTTP TTS path does not by itself imply a Realtime migration requirement.
4. Add safe PDF/DOCX extraction with size/type limits and private storage.
5. Keep video generation pending until provider quality, price, terms and guardian-approved billing are evaluated.

### P2 — product completion
1. Test UZ/EN/RU across full UI and model responses, light/dark, Telegram safe-area, BackButton, haptics, loading/empty/error and accessibility.
2. Verify BotFather commands, menu button, descriptions, Mini App URL and persistent Start behavior with a real Telegram read-back.
3. Audit announcement/community/feedback channel privacy, branding, pinned posts, cross-links and moderation.
4. Expand IELTS/SAT/Math curriculum and cloud progress sync after core reliability work.

## Release gate

No Production deploy until Preview E2E, auth, history clear, credit idempotency, RLS/default ACL review, provider smoke tests, mobile QA and security tests pass. Production deployment requires a separate explicit user authorization.