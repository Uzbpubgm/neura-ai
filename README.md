# NEURA AI

NEURA AI is a Telegram Mini App AI workspace built with React, TypeScript, Vite, Tailwind CSS, Vercel Functions, and Supabase.

## Product status

- Active development branch: `fix/history-clear-preview`.
- Production remains unchanged while core reliability, security, and Telegram end-to-end checks are completed.
- The current Preview deployment is a build artifact, not proof that every Telegram/provider flow is verified.
- The canonical execution checklist is [NEURA_AI_MASTER_PLAN.md](NEURA_AI_MASTER_PLAN.md). It records scope decisions, evidence, blockers, phase order, and release gates.
- The older [product roadmap](docs/NEURA_AI_PRODUCT_ROADMAP.md) is a concise product-direction reference; the master plan is authoritative for execution.

## Current implementation inventory

The codebase/docs currently describe these capabilities, but each still requires its own live-flow verification before being called production-ready:

- Telegram Mini App bootstrap and server-side signed `initData` verification with freshness checks.
- Supabase-backed Telegram profiles, credits, chat history, and project workspaces.
- Groq-powered AI chat with streaming and Stop/retry/edit flows.
- Groq browser-search research with citations and source links.
- Uzbek, English, and Russian interface localization.
- Telegram theme adaptation, native BackButton, haptic feedback, and safe-area-aware mobile layout.
- ElevenLabs text-to-speech and Deepgram speech transcription paths; live provider/voice/quota tests remain required.
- TXT, Markdown, and CSV browser-side text analysis. PDF/DOCX server-side extraction is not implemented.
- Coding assistance analyzes submitted code; it does not execute it.
- Project workspace CRUD and organization features.
- Learning Academy starter tracks for IELTS, Digital SAT, and Mathematics, including localized starter lessons and placement diagnostics. This is not yet a complete exam-preparation platform. Current Academy progress is local to the device, not cloud-synced.

## Paused and not-yet-implemented scope

- **AI image generation and AI video generation are paused.** Do not enable or advertise them as active until the owner explicitly reauthorizes the scope.
- PDF/DOCX upload and extraction, full IELTS/SAT/Math curricula, Academy cloud sync, Telegram Stars payments, referral rewards, durable scheduled tasks, and broad connected-app integrations require further design, implementation, and verification.
- The product must not imply a feature is available merely because a UI placeholder or partial code path exists.

## Local development

Run `npm install`, `npm run dev`, `npm run lint`, `npm test`, and `npm run build` from the repository root. Copy the server environment template into a local, untracked environment file only when needed for local API testing.

Never commit real credentials or paste API keys, bot tokens, service-role keys, or webhook secrets into chat.

## Security and release notes

- Telegram authentication must use signed `WebApp.initData`; do not trust `initDataUnsafe` as authentication.
- Provider keys and the Supabase service-role key must remain server-side.
- Keep Row Level Security enabled and verify grants, policies, functions, and storage access.
- Supabase migration history currently needs reconciliation against the live database before any migration is applied. Do not run `db push`, replay migrations, or apply DDL until the reconciliation is complete.
- No paid service, billing change, database schema mutation, or Production release without the required explicit approval.
- Production release requires passing CI, security checks, provider smoke tests within the approved budget, real Telegram Android E2E tests, a READY Preview for the exact release commit, and a rollback plan.

See [NEURA_AI_MASTER_PLAN.md](NEURA_AI_MASTER_PLAN.md) for the full ordered execution plan and acceptance criteria. Read-only findings are recorded in [the Supabase migration/security audit](docs/SUPABASE_MIGRATION_SECURITY_AUDIT.md) and [the API security review](docs/API_SECURITY_REVIEW.md).
