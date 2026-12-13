# NEURA AI — Product Direction

Last reviewed: 2026-12-13
Active development branch: `fix/history-clear-preview`
Canonical execution plan: [NEURA_AI_MASTER_PLAN.md](../NEURA_AI_MASTER_PLAN.md)

## Product direction

Build NEURA AI as a fast, dependable, multilingual AI workspace that feels native inside Telegram. Prioritize clarity, low friction, trustworthy answers, safe defaults, and useful work completed—not a long list of disconnected tools.

Do not copy competitors' branding or layouts. Learn from useful interaction patterns and implement a distinct NEURA design system.

## Current status

The current application code/docs describe Telegram authentication, Groq chat and browser-search research, Supabase profiles/credits/history/projects, multilingual UI, Telegram-native layout behavior, voice provider paths, file text analysis, coding assistance, and starter IELTS/SAT/Math Academy tracks.

These are implementation inventory items, not blanket claims of production readiness. Each feature needs relevant automated tests and real Telegram/provider end-to-end evidence. The current Vercel Preview was checked READY for commit `078658aa976367c2c77fafaba85874c4bbc0fead`; that only confirms deployment completion, not every feature flow. Production remains unchanged.

## Scope decisions

- AI image generation and AI video generation are paused by the owner. Keep them out of active feature claims and do not resume without explicit approval.
- Academy is a starter implementation, not a complete exam-preparation platform. IELTS feedback must never be represented as an official score; SAT/IELTS content must be original.
- Do not apply Supabase schema changes until repository migration history is reconciled with the live migration ledger and schema.
- Do not incur paid provider or infrastructure costs, change billing, or deploy Production without explicit approval.

## Product principles

1. One obvious primary action on each screen.
2. Show progress immediately; stream partial output rather than leaving a blank wait state.
3. Keep answers readable: concise by default, expandable detail when useful.
4. Make sources visible for research and distinguish sourced facts from inference.
5. Give users control over saved context, history, projects, and data deletion.
6. Explain credit cost before paid/expensive operations; show balance and refund failed requests correctly.
7. Keep interface strings and AI responses consistent with the selected language.
8. Respect Telegram theme, device safe areas, accessibility, and reduced-motion settings.
9. Never claim an operation succeeded until the server/provider confirms it.
10. Keep the experience age-appropriate, privacy-preserving, and transparent about AI limitations.

## Priority order

1. Source-of-truth documentation, CI coverage, deployment evidence, and feature inventory.
2. Authentication, API security, Supabase access/migration reconciliation, and credit integrity.
3. Core AI chat reliability, streaming, persistence, cancellation, retries, and error states.
4. Telegram bot commands, Mini App launch/auth, history-clear Start flow, and real Android QA.
5. History, projects, profile, ownership, export, and deletion controls.
6. Web Research, file extraction, coding assistance, and voice provider verification (image/video remain paused).
7. Full Learning Academy curriculum, diagnostics, progress sync, and original reviewed content.
8. UI/UX polish, complete UZ/EN/RU localization, accessibility, and mobile QA.
9. Community feedback, monitoring, operations, and human-approved automation.
10. Advanced tasks, reminders, referrals, payments, and integrations only after core quality.

## Release gates

Before Production, the exact release commit must pass lint, TypeScript build, all native tests, API/security tests, browser E2E, real Telegram Android E2E, UZ/EN/RU and light/dark QA, provider smoke tests within approved budget, credit accounting checks, Supabase security/migration review, and a READY Preview. A rollback plan and post-deploy smoke checklist are mandatory.

The full phase-by-phase checklist, current blockers, acceptance criteria, and owner/assistant action split are maintained in [NEURA_AI_MASTER_PLAN.md](../NEURA_AI_MASTER_PLAN.md).

## Reference documentation

- Telegram Mini Apps: https://core.telegram.org/bots/webapps
- Telegram Bot Features: https://core.telegram.org/bots/features
- Groq browser search: https://console.groq.com/docs/tool-use/built-in-tools/browser-search
- Supabase security: https://supabase.com/docs/guides/database/secure-data
