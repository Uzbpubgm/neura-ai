# NEURA AI — API and Runtime Security Review

Reviewed: 2026-12-13
Branch: `fix/history-clear-preview`
Review type: static source review and read-only configuration inspection. No secrets were decrypted or displayed.

## Confirmed controls

- Telegram Mini App authentication validates signed `initData` with HMAC-SHA256 and constant-time hash comparison.
- `initData` is limited to 12,000 characters; `auth_date` is rejected when more than 60 seconds in the future or older than 24 hours.
- API routes enforce POST for the inspected operations.
- Chat prompt length is limited to 6,000 characters; voice text is limited to 3,000 characters.
- Transcription validates base64 input, an allowlisted audio MIME type, and decoded audio size from 100 bytes to 3 MiB.
- Project actions consistently scope reads/updates/deletes by the authenticated Telegram user ID. Project IDs are UUID-validated.
- History reads are scoped by Telegram user and project and limited to 100 messages.
- Project list reads are scoped by Telegram user and limited to 50 projects; project creation has a 50-project check.
- Chat provider history is rebuilt from an allowlist of role/content fields, preventing UI-only metadata from being sent to the provider.
- Credit reservation is performed through a database function that atomically decrements balance and records usage. The inspected function is not executable by `anon` or `authenticated`.
- Provider failures in the inspected chat/voice/transcription paths attempt to refund reserved credits.
- Telegram webhook secret comparison uses `timingSafeEqual`; setup is production-only, validates HTTPS origin/path, and reads back the configured webhook.
- Uploaded media is stored in the private `neura-media` bucket, with a server-side 15 MiB storage cap and seven-day signed URLs.

## Gaps requiring work

### High priority — no request rate limiting

The inspected API routes do not implement per-user or per-IP rate limiting. Atomic credits prevent a negative balance, but do not stop rapid repeated requests from exhausting a user's balance or consuming provider quota. Add a server-enforced rate limit with clear 429 responses and `Retry-After`.

A robust distributed limit should use a database-backed atomic operation or an already-approved rate-limit service. Do not add a paid service or apply new DDL until the migration baseline is reconciled. A process-memory counter alone is not sufficient for Vercel serverless deployments.

### High priority — no idempotency key for paid/credit-bearing operations

The chat, voice, and transcription flows do not show a durable request idempotency key. Retries, double taps, or provider/network ambiguity can potentially create duplicate usage or duplicate work. Add request IDs and atomic deduplication before expanding paid/credit-bearing functionality. This likely requires a reviewed database change after migration reconciliation.

### Medium priority — Telegram webhook update deduplication

The webhook authenticates Telegram's secret header but does not persist/deduplicate Telegram update IDs. Telegram retries may cause duplicate bot replies. Add update-idempotent processing with a safe retention policy after the database baseline is reconciled.

### Medium priority — error and timeout hardening

- Provider calls should have explicit bounded timeouts and retry policies appropriate to streaming/non-streaming operations.
- Telegram `sendMessage` should use a bounded timeout; the optional sticker request already has one.
- Logs should remain structured and must not include prompt text, credentials, signed media URLs, or full request bodies.
- Add request correlation IDs to make failed operations traceable without exposing private content.

### Medium priority — media URL lifecycle

Media URLs are signed for seven days. Confirm this matches the product's privacy expectations and provide deletion/expiry behavior for uploaded objects. Avoid storing signed URLs longer than needed.

### Medium priority — credit refund idempotency

The refund function is restricted to server roles, but the current ledger schema does not include a request ID or unique refund marker. A duplicated refund attempt could be difficult to distinguish from a legitimate second refund. Add idempotent reservation/refund records before payments or high-volume usage.

## Environment-variable inventory (names and targets only)

Vercel was inspected with value decryption disabled. No secret values were read or displayed.

- Current Preview branch has branch-scoped `SUPABASE_URL` and `TELEGRAM_MINI_APP_URL`.
- Shared Preview configuration includes the expected server-side Telegram token/webhook secret, Supabase service-role key, Groq key, ElevenLabs key/voice ID, and Deepgram key.
- Production configuration includes the expected Telegram, Supabase, and Groq server-side variable names.
- `TELEGRAM_WEBHOOK_URL` is present for Production; the setup route is explicitly blocked outside Production.
- `OPENAI_API_KEY2` and `FAL_KEY` are present in Vercel configuration but are not referenced by the currently inspected provider source. Do not delete them until a full-repository and branch usage check is complete.
- Several Preview variables are branch-scoped to older branches. Do not assume they apply to `fix/history-clear-preview`.

Presence is not proof of a valid key, correct quota, or successful provider request. Provider smoke tests remain unverified and must stay within an approved budget.

## Release impact

The missing rate limit, request idempotency, webhook deduplication, and real Telegram E2E coverage remain release blockers for a public Production launch. Do not deploy Production until these are addressed and tested.

## Related database review

See [SUPABASE_MIGRATION_SECURITY_AUDIT.md](SUPABASE_MIGRATION_SECURITY_AUDIT.md) for migration drift, RLS/grants, default privileges, and the no-DDL-until-reconciled rule.
